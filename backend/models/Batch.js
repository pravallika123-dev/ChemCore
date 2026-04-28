const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  batchNumber: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  productionDate: { type: Date, default: Date.now },
  rawMaterialsUsed: [{
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: 'Material' },
    quantity: Number
  }],
  status: { 
    type: String, 
    enum: ['Planning', 'In Progress', 'Completed', 'QA Pending'], 
    default: 'Planning' 
  },
  schedule: {
    startDate: Date,
    endDate: Date
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Batch', batchSchema);
