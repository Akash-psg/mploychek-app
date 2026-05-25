const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Dummy records data
const allRecords = [
  { id: 1, title: 'Background Verification', status: 'Completed', date: '2026-01-15', assignedTo: 'user01', priority: 'High' },
  { id: 2, title: 'Document Screening', status: 'Pending', date: '2026-02-10', assignedTo: 'user01', priority: 'Medium' },
  { id: 3, title: 'Employment Check', status: 'In Progress', date: '2026-03-05', assignedTo: 'user02', priority: 'High' },
  { id: 4, title: 'Address Verification', status: 'Completed', date: '2026-03-20', assignedTo: 'user02', priority: 'Low' },
  { id: 5, title: 'Criminal Record Check', status: 'Pending', date: '2026-04-01', assignedTo: 'user03', priority: 'High' },
  { id: 6, title: 'Education Verification', status: 'Completed', date: '2026-04-15', assignedTo: 'user03', priority: 'Medium' },
  { id: 7, title: 'Reference Check', status: 'In Progress', date: '2026-05-01', assignedTo: 'user04', priority: 'Low' },
  { id: 8, title: 'Credit History Check', status: 'Pending', date: '2026-05-10', assignedTo: 'user04', priority: 'Medium' },
];

// GET /users/profile
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /users/records?delay=3000
router.get('/records', protect, async (req, res) => {
  try {
    const delay = parseInt(req.query.delay) || 0;

    // Simulate async delay
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    // General User sees only their own records
    // Admin sees all records
    const records = req.user.role === 'Admin'
      ? allRecords
      : allRecords.filter(r => r.assignedTo === req.user.userId);

    res.json({
      role: req.user.role,
      totalRecords: records.length,
      records
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;