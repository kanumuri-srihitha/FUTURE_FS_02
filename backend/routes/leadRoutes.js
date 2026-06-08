const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');

// 1. Get all leads (Ordered newest first)
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.findAll({ order: [['createdAt', 'DESC']] });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Create a new lead
router.post('/', async (req, res) => {
  const { name, email, source, status, notes } = req.body;
  try {
    const newLead = await Lead.create({ name, email, source, status, notes });
    res.status(201).json(newLead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. Update a lead's status or notes
router.put('/:id', async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    await lead.update(req.body);
    res.json(lead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. Delete a lead
router.delete('/:id', async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    await lead.destroy();
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;