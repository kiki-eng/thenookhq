const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const { sendWelcomeEmail } = require('../services/emailService');

// GET all enrollments (admin only)
router.get('/', async (req, res) => {
  try {
    const enrollments = await Enrollment.find().sort({ enrolledAt: -1 });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new enrollment
router.post('/', async (req, res) => {
  try {
    const { name, email, whatsapp, course, paymentPlan } = req.body;
    
    // Calculate amount based on payment plan
    const amount = new Enrollment({ paymentPlan }).getAmount();
    
    const enrollment = new Enrollment({
      name,
      email,
      whatsapp,
      course,
      paymentPlan,
      amount
    });
    
    const savedEnrollment = await enrollment.save();
    
    res.status(201).json({
      message: 'Enrollment created successfully',
      enrollment: savedEnrollment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Paystack webhook for payment confirmation
router.post('/webhook', async (req, res) => {
  try {
    const { event, data } = req.body;
    
    if (event === 'charge.success') {
      const { reference, amount, customer } = data;
      
      // Find enrollment by email (customer email)
      const enrollment = await Enrollment.findOne({ 
        email: customer.email,
        paymentStatus: 'pending'
      });
      
      if (enrollment) {
        // Update payment status
        enrollment.paymentStatus = 'paid';
        enrollment.paystackReference = reference;
        await enrollment.save();
        
        // Send welcome email
        if (!enrollment.emailSent) {
          await sendWelcomeEmail(enrollment);
          enrollment.emailSent = true;
          await enrollment.save();
        }
        
        console.log(`Payment confirmed for ${enrollment.name}`);
      }
    }
    
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ message: 'Webhook processing failed' });
  }
});

// GET enrollment statistics
router.get('/stats', async (req, res) => {
  try {
    const total = await Enrollment.countDocuments();
    const paid = await Enrollment.countDocuments({ paymentStatus: 'paid' });
    const pending = await Enrollment.countDocuments({ paymentStatus: 'pending' });
    
    res.json({
      total,
      paid,
      pending,
      conversionRate: total > 0 ? ((paid / total) * 100).toFixed(1) : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

