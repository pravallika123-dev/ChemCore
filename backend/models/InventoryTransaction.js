const mongoose = require('mongoose');

const inventoryTransactionSchema = new mongoose.Schema({
  materialId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Material',
    required: true
  },
  type: { 
    type: String, 
    enum: ['STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT'], 
    required: true 
  },
  quantityChange: { 
    type: Number, 
    required: true 
  },
  previousQuantity: {
    type: Number,
    required: true
  },
  newQuantity: {
    type: Number,
    required: true
  },
  reason: { 
    type: String 
  },
  performedBy: {
    type: String
  },
  date: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('InventoryTransaction', inventoryTransactionSchema);
