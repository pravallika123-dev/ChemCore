const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  materialName: { type: String, required: true },
  quantity: { type: Number, required: true, default: 0 },
  unit: { type: String, required: true }, // e.g., kg, L, ton
  supplier: { type: String },
  stockLevel: { 
    type: String, 
    enum: ['Normal', 'Low', 'Critical'], 
    default: 'Normal' 
  },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Material', materialSchema);
