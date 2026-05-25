const express = require('express');
const User = require('../models/User');
const { protect, isAdmin } = require('../middleware/auth');

const router = express.Router();

// GET /admin/users - Get all users
router.get('/users', protect, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /admin/users - Add new user
router.post('/users', protect, isAdmin, async (req, res) => {
  try {
    const { userId, password, role, name, email, department } = req.body;

    const existingUser = await User.findOne({ userId });
    if (existingUser) {
      return res.status(400).json({ message: 'User ID already exists' });
    }

    const user = await User.create({ userId, password, role, name, email, department });
    res.status(201).json({ message: 'User created', userId: user.userId });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /admin/users/:id - Update user
router.put('/users/:id', protect, isAdmin, async (req, res) => {
  try {
    const { name, email, department, role, isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, department, role, isActive },
      { new: true }
    ).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User updated', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /admin/users/:id - Delete user
router.delete('/users/:id', protect, isAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;