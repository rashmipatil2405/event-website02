import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './EventList.css'; // Assuming you create this CSS file for styles

function EventList() {
    const [events, setEvents] = useState([]);
    const [editEvent, setEditEvent] = useState(null);
    const [updatedData, setUpdatedData] = useState({ title: '', date: '', time: '', location: '' });
    const [registeringEvent, setRegisteringEvent] = useState(null);
    const [registrationData, setRegistrationData] = useState({ name: '', email: '' });
    

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/events');
                setEvents(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchEvents();
    }, []);

    

    const handleEditClick = (event) => {
    setEditEvent(event);
    setUpdatedData({ 
        title: event.title, 
        date: event.date, 
        time: event.time, 
        location: event.location 
    });
};

const handleDelete = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/api/events/${id}`);
        setEvents(events.filter(event => event._id !== id));
    } catch (error) {
        console.error('Error deleting event:', error);
    }
};

const handleUpdate = async () => {
    try {
        await axios.put(`http://localhost:5000/api/events/${editEvent._id}`, updatedData);
        setEvents(events.map(event => event._id === editEvent._id ? { ...event, ...updatedData } : event));
        setEditEvent(null);
    } catch (error) {
        console.error('Error updating event:', error);
    }
};

const handleRegisterSubmit = async () => {
    if (!registrationData.name || !registrationData.email) return;

    try {
        const response = await axios.post('http://localhost:5000/api/events/register', { 
            eventId: registeringEvent._id, 
            ...registrationData 
        });
        console.log('Server Response:', response.data); // Debug
        alert(response.data.message);
        setRegisteringEvent(null);
    } catch (error) {
        console.error('Registration error:', error.response?.data || error.message); // Show error details
        alert('Registration failed');
    }
};

const handleRegisterClick = (event) => {
        setRegisteringEvent(event);
        setRegistrationData({ name: '', email: '' });
    };



return (
    <div className="event-list-container">
        <h2>Event List</h2>
        <div className="card-grid">
            {registeringEvent && (
    <div className="registration-form">
        <h3>Register for {registeringEvent.title}</h3>
        <input 
            type="text" 
            placeholder="Name" 
            value={registrationData.name} 
            onChange={(e) => setRegistrationData({ ...registrationData, name: e.target.value })}
        />
        <input 
            type="email" 
            placeholder="Email" 
            value={registrationData.email} 
            onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
        />
        <button onClick={handleRegisterSubmit}>Submit</button>
        <button onClick={() => setRegisteringEvent(null)}>Cancel</button>
    </div>
)}
            {events.map((event) => (
                <div key={event._id} className="event-card">
                    <h3>{event.title}</h3>
                    <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                    <p><strong>Time:</strong> {event.time}</p>
                    <p><strong>Location:</strong> {event.location}</p>
                    <button onClick={() => handleDelete(event._id)}>Delete</button>
                    <button onClick={() => handleEditClick(event)}>Edit</button>
                    <button onClick={() => handleRegisterClick(event)}>Register</button>
                </div>
            ))}
        </div>

        
        {editEvent && (
            <div className="edit-form">
                <h3>Update Event</h3>
                <input type="text" value={updatedData.title} onChange={(e) => setUpdatedData({...updatedData, title: e.target.value})} />
                <input type="date" value={updatedData.date} onChange={(e) => setUpdatedData({...updatedData, date: e.target.value})} />
                <input type="time" value={updatedData.time} onChange={(e) => setUpdatedData({...updatedData, time: e.target.value})} />
                <input type="text" value={updatedData.location} onChange={(e) => setUpdatedData({...updatedData, location: e.target.value})} />
                <button onClick={handleUpdate}>Update</button>
                <button onClick={() => setEditEvent(null)}>Cancel</button>
            </div>
        )}
    </div>
);

}

export default EventList;

