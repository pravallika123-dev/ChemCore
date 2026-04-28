const express = require('express');
const Material = require('../models/Material');
const InventoryTransaction = require('../models/InventoryTransaction');
const router = express.Router();

// Get all materials
router.get('/', async (req, res) => {
  try {
    const materials = await Material.find();
    res.json(materials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add material
router.post('/', async (req, res) => {
  try {
    const material = new Material(req.body);
    await material.save();
    res.status(201).json(material);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update stock
router.patch('/:id', async (req, res) => {
  try {
    const { quantity, reason, performedBy } = req.body;
    let stockLevel = 'Normal';
    if (quantity < 10) stockLevel = 'Critical';
    else if (quantity < 50) stockLevel = 'Low';

    const oldMaterial = await Material.findById(req.params.id);
    if (!oldMaterial) return res.status(404).json({ error: 'Material not found' });

    const material = await Material.findByIdAndUpdate(
      req.params.id, 
      { ...req.body, stockLevel, lastUpdated: Date.now() }, 
      { new: true }
    );

    // Create a transaction record if quantity changed
    if (quantity !== undefined && quantity !== oldMaterial.quantity) {
      const diff = quantity - oldMaterial.quantity;
      const type = diff > 0 ? 'STOCK_IN' : 'STOCK_OUT';
      const transaction = new InventoryTransaction({
        materialId: material._id,
        type,
        quantityChange: diff,
        previousQuantity: oldMaterial.quantity,
        newQuantity: quantity,
        reason: reason || 'Manual Update',
        performedBy: performedBy || 'System'
      });
      await transaction.save();
    }

    res.json(material);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get transactions
router.get('/transactions/all', async (req, res) => {
  try {
    const transactions = await InventoryTransaction.find().populate('materialId', 'materialName unit').sort({ date: -1 }).limit(50);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get alerts
router.get('/alerts/low-stock', async (req, res) => {
  try {
    const alerts = await Material.find({ stockLevel: { $in: ['Low', 'Critical'] } }).sort({ quantity: 1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
