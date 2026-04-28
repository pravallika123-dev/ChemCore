const mongoose = require('mongoose');

const qualityCheckSchema = new mongoose.Schema({
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  inspectorName: { type: String, required: true },
  testResults: {
    temperature: String,
    composition: String,
    purity: String,
    other: String
  },
  status: { 
    type: String, 
    enum: ['Pass', 'Fail', 'Pending'], 
    default: 'Pending' 
  },
  inspectionDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('QualityCheck', qualityCheckSchema);
