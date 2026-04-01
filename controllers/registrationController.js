const Registration = require('../models/Registration');
const Event = require('../models/Event');

// ── POST /api/registrations/:eventId ───────────────────────
exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found.' });

    // Check capacity
    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ message: 'Sorry, this event is fully booked.' });
    }

    // Check duplicate registration
    const existing = await Registration.findOne({
      user: req.user._id,
      event: event._id
    });
    if (existing) {
      return res.status(400).json({ message: 'You are already registered for this event.' });
    }

    // Create registration
    const registration = await Registration.create({
      user: req.user._id,
      event: event._id
    });

    // Increment registered count
    await Event.findByIdAndUpdate(event._id, { $inc: { registeredCount: 1 } });

    res.status(201).json({ message: 'Successfully registered for the event!', registration });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/registrations/my ───────────────────────────────
exports.getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id })
      .populate('event', 'title date location description capacity registeredCount');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/registrations/:id ──────────────────────────
exports.cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found.' });
    }

    // Decrement registered count
    await Event.findByIdAndUpdate(registration.event, { $inc: { registeredCount: -1 } });

    res.json({ message: 'Registration cancelled successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
