const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: String,
    date: String,
    time: String,
    location: String,
    registrations: [{ name: String, email: String }]
});

const Event = mongoose.model('Event', EventSchema);
module.exports = Event;