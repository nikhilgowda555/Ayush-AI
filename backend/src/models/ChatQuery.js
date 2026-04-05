const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  action: String,
  userId: mongoose.Schema.Types.ObjectId,
  timestamp: { type: Date, default: Date.now },
  notes: String
});

const chatQuerySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  type: {
    type: String,
    enum: ['medical', 'nutrition'],
    required: true
  },
  prompt: {
    type: String,
    required: true
  },
  isEmergency: {
    type: Boolean,
    default: false
  },
  aiDraft: {
    diagnosis: { type: Object, default: {} },
    explanation: { type: String },
    confidenceScore: { type: Number },
    nextSteps: [String]
  },
  status: {
    type: String,
    enum: ['queued', 'processing', 'pending_verification', 'verified', 'rejected'],
    default: 'queued'
  },
  doctorNote: {
    type: String
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  auditLogs: [auditLogSchema]
}, { timestamps: true });

module.exports = mongoose.model('ChatQuery', chatQuerySchema);
