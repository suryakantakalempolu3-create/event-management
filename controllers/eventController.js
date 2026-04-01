const Event = require('../models/Event');

// ── GET /api/events ─────────────────────────────────────────
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/events/:id ─────────────────────────────────────
exports.getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/events  (Admin only) ─────────────────────────
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location, capacity } = req.body;

    if (!title || !description || !date || !location || !capacity) {
      return res.status(400).json({ message: 'All event fields are required.' });
    }

    const event = await Event.create({
      title, description, date, location,
      capacity: Number(capacity),
      createdBy: req.user._id
    });

    res.status(201).json({ message: 'Event created!', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/events/:id  (Admin only) ──────────────────────
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    res.json({ message: 'Event updated!', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/events/:id  (Admin only) ───────────────────
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    res.json({ message: 'Event deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
