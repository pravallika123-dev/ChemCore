const express = require('express');
const Batch = require('../models/Batch');
const Material = require('../models/Material');
const router = express.Router();

// Get all batches
router.get('/', async (req, res) => {
  try {
    const batches = await Batch.find().populate('rawMaterialsUsed.materialId');
    res.json(batches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create batch (Check stock logic)
router.post('/', async (req, res) => {
  try {
    const { batchNumber, productName, rawMaterialsUsed } = req.body;

    // Check stock availability
    for (const item of rawMaterialsUsed) {
      const material = await Material.findById(item.materialId);
      if (!material || material.quantity < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${material ? material.materialName : 'unknown material'}` });
      }
    }

    const batch = new Batch(req.body);
    await batch.save();

    // Deduct stock
    for (const item of rawMaterialsUsed) {
      await Material.findByIdAndUpdate(item.materialId, { $inc: { quantity: -item.quantity }, lastUpdated: Date.now() });
    }

    res.status(201).json(batch);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update batch status
router.patch('/:id/status', async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(batch);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
