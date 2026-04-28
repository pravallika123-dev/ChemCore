const express = require('express');
const Compliance = require('../models/Compliance');
const router = express.Router();

// Get all compliance records
router.get('/', async (req, res) => {
  try {
    const records = await Compliance.find().populate('batchId');
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add compliance/safety record
router.post('/', async (req, res) => {
  try {
    const record = new Compliance(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
