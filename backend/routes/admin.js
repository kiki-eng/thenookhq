const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const { APPLICATION_STATUSES, STATUS_TRANSITIONS } = require('../config/programs');
const { authenticate, requireAdmin } = require('../middleware/auth');
const {
  sendInterviewScheduledEmail,
  sendDecisionEmail,
  sendPaymentInstructionsEmail,
  sendEnrollmentConfirmationEmail,
} = require('../services/emailService');

router.use(authenticate, requireAdmin);

router.get('/applications', async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('user', 'name email phone')
      .sort({ submittedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const byStatus = {};

    await Promise.all(
      APPLICATION_STATUSES.map(async (status) => {
        byStatus[status] = await Application.countDocuments({ status });
      })
    );

    res.json({ total, byStatus });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/applications/:id/interview', async (req, res) => {
  try {
    const { interviewDate, interviewNotes } = req.body;
    const application = await Application.findById(req.params.id).populate('user', 'name email phone');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!['Registered', 'Interview Scheduled'].includes(application.status)) {
      return res.status(400).json({ message: 'Interview can only be scheduled for registered applications' });
    }

    application.status = 'Interview Scheduled';
    application.interviewDate = interviewDate ? new Date(interviewDate) : undefined;
    application.interviewNotes = interviewNotes || '';
    await application.save();

    await sendInterviewScheduledEmail(application.user, application);

    res.json({
      message: 'Interview scheduled successfully',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch('/applications/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('user', 'name email phone');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!APPLICATION_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const allowed = STATUS_TRANSITIONS[application.status] || [];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        message: `Cannot change status from "${application.status}" to "${status}"`,
      });
    }

    application.status = status;

    if (status === 'Accepted') {
      application.status = 'Payment Pending';
      application.paymentInstructionsSent = false;
    }

    await application.save();

    await sendDecisionEmail(application.user, application);

    if (application.status === 'Payment Pending' && !application.paymentInstructionsSent) {
      await sendPaymentInstructionsEmail(application.user, application);
      application.paymentInstructionsSent = true;
      await application.save();
    }

    res.json({
      message: 'Application status updated',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/applications/:id/confirm-payment', async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('user', 'name email phone');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.status !== 'Payment Pending') {
      return res.status(400).json({ message: 'Payment can only be confirmed for pending payments' });
    }

    application.status = 'Payment Confirmed';
    application.paymentConfirmedAt = new Date();
    await application.save();

    res.json({
      message: 'Payment confirmed successfully',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/applications/:id/send-confirmation-email', async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('user', 'name email phone');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!['Payment Confirmed', 'Enrolled'].includes(application.status)) {
      return res.status(400).json({ message: 'Confirmation email requires payment to be confirmed first' });
    }

    await sendEnrollmentConfirmationEmail(application.user, application);
    application.confirmationEmailSent = true;
    application.status = 'Enrolled';
    await application.save();

    res.json({
      message: 'Confirmation email sent and student enrolled',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
