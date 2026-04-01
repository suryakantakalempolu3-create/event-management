const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration
} = require('../controllers/registrationController');
const { protect } = require('../middleware/auth');

router.get('/my',      protect, getMyRegistrations);   // Get my registrations
router.post('/:eventId', protect, registerForEvent);   // Register for event
router.delete('/:id',  protect, cancelRegistration);   // Cancel registration

module.exports = router;
