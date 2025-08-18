const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  whatsapp: {
    type: String,
    required: true,
    trim: true
  },
  course: {
    type: String,
    default: 'Software Developer Bootcamp',
    required: true
  },
  paymentPlan: {
    type: String,
    enum: ['early-bird', 'full', 'installment'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  paystackReference: {
    type: String,
    trim: true
  },
  amount: {
    type: Number,
    required: true
  },
  enrolledAt: {
    type: Date,
    default: Date.now
  },
  emailSent: {
    type: Boolean,
    default: false
  }
});

// Get amount based on payment plan
enrollmentSchema.methods.getAmount = function() {
  const amounts = {
    'early-bird': 25000,
    'full': 35000,
    'installment': 18000
  };
  return amounts[this.paymentPlan] || 35000;
};

module.exports = mongoose.model('Enrollment', enrollmentSchema);

