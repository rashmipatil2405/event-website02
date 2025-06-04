import React, { useState } from 'react';
import axios from 'axios';

function EventForm() {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        time: '',
        location: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/events', formData);
            alert('Event created successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to create event.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="title" placeholder="Title" onChange={handleChange} required />
            <input type="date" name="date" onChange={handleChange} required />
            <input type="text" name="time" placeholder="Time" onChange={handleChange} required />
            <input type="text" name="location" placeholder="Location" onChange={handleChange} required />
            <button type="submit"> Create Event </button>
        </form>
    );
}

export default EventForm;