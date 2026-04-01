const express = require('express');
const router = express.Router();
const {
  getAllEvents, getEvent,
  createEvent, updateEvent, deleteEvent
} = require('../controllers/eventController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/',     getAllEvents);               // Public
router.get('/:id',  getEvent);                   // Public
router.post('/',    protect, adminOnly, createEvent);  // Admin
router.put('/:id',  protect, adminOnly, updateEvent);  // Admin
router.delete('/:id', protect, adminOnly, deleteEvent); // Admin

module.exports = router;
