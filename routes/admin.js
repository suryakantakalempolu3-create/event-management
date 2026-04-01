const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const User = require('../models/User');
const Registration = require('../models/Registration');
const Event = require('../models/Event');

// GET all users (admin)
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET all registrations (admin)
router.get('/registrations', protect, adminOnly, async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('user', 'name email')
      .populate('event', 'title date location');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET dashboard stats (admin)
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalUsers  = await User.countDocuments({ role: 'user' });
    const totalEvents = await Event.countDocuments();
    const totalRegs   = await Registration.countDocuments();
    res.json({ totalUsers, totalEvents, totalRegs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
