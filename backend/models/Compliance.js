const mongoose = require('mongoose');

const complianceSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['Regulatory', 'Safety', 'Audit'], 
    required: true 
  },
  title: { type: String, required: true },
  details: { type: String },
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
  status: { type: String, enum: ['Compliant', 'Non-Compliant', 'Resolved'], default: 'Compliant' },
  reportedBy: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Compliance', complianceSchema);
