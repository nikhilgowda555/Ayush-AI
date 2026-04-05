const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  queryId: { type: mongoose.Schema.Types.ObjectId, ref: 'ChatQuery' },
  fileUrl: { type: String, required: true },
  reportType: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
