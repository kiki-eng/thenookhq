const mongoose = require('mongoose');
const { APPLICATION_STATUSES } = require('../config/programs');

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  programId: {
    type: String,
    required: true,
    trim: true,
  },
  programName: {
    type: String,
    required: true,
    trim: true,
  },
  secondProgramId: {
    type: String,
    trim: true,
  },
  secondProgramName: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: APPLICATION_STATUSES,
    default: 'Registered',
  },
  interviewDate: {
    type: Date,
  },
  interviewNotes: {
    type: String,
    trim: true,
  },
  adminNotes: {
    type: String,
    trim: true,
  },
  paymentInstructionsSent: {
    type: Boolean,
    default: false,
  },
  paymentConfirmedAt: {
    type: Date,
  },
  confirmationEmailSent: {
    type: Boolean,
    default: false,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

applicationSchema.pre('save', function updateTimestamp(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Application', applicationSchema);
