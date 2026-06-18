const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const { PROGRAMS } = require('../config/programs');
const { authenticate } = require('../middleware/auth');
const { sendApplicationReceivedEmail } = require('../services/emailService');
const { getPaymentInstructions, getContactEmail } = require('../config/payment');
const { formatInterviewDate } = require('../utils/interview');

function findProgram(programId) {
  return PROGRAMS.find((item) => item.id === programId);
}

router.post('/', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can submit applications' });
    }

    const { programId } = req.body;
    const program = findProgram(programId);

    if (!program) {
      return res.status(400).json({ message: 'Invalid program selected' });
    }

    const existingApplication = await Application.findOne({ user: req.user._id });
    if (existingApplication) {
      return res.status(409).json({
        message: 'Your first program choice is already saved and cannot be changed.',
        application: existingApplication,
      });
    }

    const application = await Application.create({
      user: req.user._id,
      programId: program.id,
      programName: program.name,
      status: 'Registered',
    });

    await sendApplicationReceivedEmail(req.user, application);

    res.status(201).json({
      message: 'First program choice saved successfully.',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch('/me/second', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can update applications' });
    }

    const { programId } = req.body;
    const program = findProgram(programId);

    if (!program) {
      return res.status(400).json({ message: 'Invalid program selected' });
    }

    const application = await Application.findOne({ user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'Save your first program choice before selecting a second one.' });
    }

    if (application.status !== 'Registered') {
      return res.status(400).json({
        message: 'Your second program can only be changed while your application status is Registered',
      });
    }

    if (program.id === application.programId) {
      return res.status(400).json({ message: 'Your second program must be different from your first choice.' });
    }

    application.secondProgramId = program.id;
    application.secondProgramName = program.name;
    await application.save();

    res.json({
      message: 'Second program choice saved successfully.',
      application,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/me', authenticate, async (req, res) => {
  try {
    const application = await Application.findOne({ user: req.user._id });
    res.json({ application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/me/interview', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can view interview details' });
    }

    const application = await Application.findOne({ user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'No application found' });
    }

    if (application.status !== 'Interview Scheduled') {
      return res.status(400).json({ message: 'Interview details are not available at this stage.' });
    }

    res.json({
      studentName: req.user.name,
      programName: application.programName,
      secondProgramName: application.secondProgramName,
      status: application.status,
      interviewDate: application.interviewDate,
      dateText: formatInterviewDate(application.interviewDate),
      interviewNotes: application.interviewNotes || '',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/me/payment', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can view payment details' });
    }

    const application = await Application.findOne({ user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'No application found' });
    }

    if (application.status !== 'Payment Pending') {
      return res.status(400).json({ message: 'Payment is not required at this stage.' });
    }

    const instructions = getPaymentInstructions();

    res.json({
      studentName: req.user.name,
      application: {
        programName: application.programName,
        secondProgramName: application.secondProgramName,
        status: application.status,
      },
      instructions,
      contactEmail: getContactEmail(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
