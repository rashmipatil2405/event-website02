import React, { useState } from 'react';
import { sendOtp, verifyOtp } from '../services/authService';

console.log("OtpVerificationPage loaded, sendOtp function:", sendOtp);

const OtpVerificationPage = () => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');

    const handleSendOtp = async () => {
        try {
            console.log("Calling sendOtp with email:", email);
            const response = await sendOtp(email);
            alert(response.data.message);
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    const handleVerifyOtp = async () => {
        try {
            const response = await verifyOtp(email, otp);
            alert(response.data.message);
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    return (
        <div>
            <input type="email" placeholder="Enter Email" onChange={(e) => setEmail(e.target.value)} />
            <button onClick={handleSendOtp}>Send OTP</button>

            <input type="text" placeholder="Enter OTP" onChange={(e) => setOtp(e.target.value)} />
            <button onClick={handleVerifyOtp}>Verify OTP</button>
        </div>
    );
};

export default OtpVerificationPage;