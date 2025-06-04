import React from 'react';
import { useNavigate } from 'react-router-dom';

const LogoutPage = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await fetch('/api/auth/logout', { method: 'POST' });
            if (!response.ok) {
                throw new Error('Logout failed');
            }
            const data = await response.json();
            alert("Logged out from EventHive");
            navigate('/signin');
        } catch (error) {
            alert("Logout failed. Please try again.");
            console.error(error);
        }
    };

    return <button onClick={handleLogout}>Logout</button>;
};

export default LogoutPage;
