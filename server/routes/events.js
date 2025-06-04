const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.post('/events/register', async (req, res) => {
    const { eventId, name, email } = req.body;

    try {
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        event.registrations.push({ name, email }); // This pushes data into the registrations array
        await event.save();

        res.status(200).json({ message: 'Successfully registered!' });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Server error', error });
    }
});

module.exports = router;

