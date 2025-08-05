const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Generate OTP
const generateOtp = () => crypto.randomInt(100000, 999999).toString();

// Configure Nodemailer
require('dotenv').config();

// Disable TLS certificate validation globally (for testing only)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const transporter = nodemailer.createTransport({
    service: 'gmail',
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
});

const sendOtpEmail = async (email, otp) => {
    try {
        await transporter.sendMail({
        from: process.env.EMAIL_USER,
            to: email,
            subject: 'Your OTP Code',
            text: `Your OTP is ${otp}. It expires in 5 minutes.`
        });
    } catch (error) {
        console.error('Error sending OTP email:', error.message, error.stack);
        throw error;
    }
};

// Signup Route
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashedPassword });
        await user.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Send OTP
router.post('/sendOtp', async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            console.error('User not found for email:', email);
            return res.status(404).json({ message: "User not found" });
        }

        const otp = generateOtp();
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        user.otp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();

        console.log('Updated user with OTP:', user);

        try {
            await sendOtpEmail(email, otp);
            res.json({ message: "OTP sent to your email." });
        } catch (emailError) {
            console.error('Error sending OTP email:', emailError.message, emailError.stack);
            res.status(500).json({ message: "Failed to send OTP email.", error: emailError.message, stack: emailError.stack });
        }
    } catch (error) {
        console.error('Error in /sendOtp route:', error.message, error.stack);
        res.status(500).json({ message: "Something went wrong, please try again.", error: error.message, stack: error.stack });
    }
});

// Signin with OTP
router.post('/signin', async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        if (!otp || user.otp !== otp || user.otpExpiry < new Date()) {
            return res.status(401).json({ message: "Invalid or expired OTP" });
        }

        await User.updateOne({ email }, { $unset: { otp: 1, otpExpiry: 1 } });

        res.json({ message: "Signed in successfully" });
    } catch (error) {
        console.error('Error in /signin route:', error);
        res.status(500).json({ message: "Something went wrong, please try again.", error: error.message });
    }
});

// Verify OTP
router.post('/verifyOtp', async (req, res) => {
    console.log('verifyOtp route called with body:', req.body);
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    console.log('User found:', user);
    if (!user) {
        console.log('No user found with email:', email);
    } else {
        console.log('Stored OTP:', user.otp);
        console.log('Stored OTP expiry:', user.otpExpiry);
        console.log('Current time:', new Date());
    }

    if (!user || user.otp !== otp || user.otpExpiry < new Date()) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    await User.updateOne({ email }, { $unset: { otp: 1, otpExpiry: 1 } });
    res.json({ message: 'OTP verified. Signed in!' });
});

// Logout (JWT-based logout)
router.post('/logout', async (req, res) => {
    res.json({ message: 'Logged out successfully' });
});

router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: 'Logout failed' });
        }
        res.json({ message: 'Logged out successfully' });
    });
});

router.get('/debug-otp/:email', async (req, res) => {
    const email = req.params.email;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ otp: user.otp, otpExpiry: user.otpExpiry });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/debug-user/:email', async (req, res) => {
    const email = req.params.email;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
