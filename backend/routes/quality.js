const express = require('express');
const QualityCheck = require('../models/QualityCheck');
const Batch = require('../models/Batch');
const router = express.Router();

// Get all quality checks
router.get('/', async (req, res) => {
  try {
    const checks = await QualityCheck.find().populate('batchId');
    res.json(checks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Record quality check
router.post('/', async (req, res) => {
  try {
    const check = new QualityCheck(req.body);
    await check.save();

    // If pass, update batch status to Completed
    if (req.body.status === 'Pass') {
      await Batch.findByIdAndUpdate(req.body.batchId, { status: 'Completed' });
    }

    res.status(201).json(check);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
