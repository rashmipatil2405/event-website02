const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');  // Added nodemailer import
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Configure Nodemailer transporter
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('Warning: EMAIL_USER or EMAIL_PASS environment variables are not set.');
}

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); // Add authentication routes

// Add this line to log all requests for debugging
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

const eventRoutes = require('./routes/eventRoutes');
app.use('/api/events', eventRoutes); // Add event routes

const eventsRoutes = require('./routes/events');
app.use('/api', eventsRoutes);

app.post('/api/send-otp', async (req, res) => {
    const { email } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Assuming OTP is a model, but it is not imported, so commenting out for now
    // await OTP.create({ email, otp });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP is: ${otp}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("Error Sending Email:", error); // ✅ Prints error in console
            if (error.response && error.response.includes('535')) {
                console.error('Authentication failed. Check EMAIL_USER and EMAIL_PASS environment variables.');
            }
            return res.status(500).json({ success: false, message: "Error sending OTP", error: error.toString() });
        }
        res.json({ success: true, message: "OTP sent successfully!" });
    });
});

// ✅ Health Check Route (Added)
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Start Server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
