const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS so the static frontend on port 8000 can communicate with the backend on port 5000
app.use(cors());
app.use(express.json());

// Transporter using Gmail SMTP server
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Your Gmail (srinivasan.r2024aiml@sece.ac.in)
        pass: process.env.EMAIL_PASS  // Your Google App Password (16 characters)
    }
});

// Verify SMTP connection configuration upon server start
transporter.verify((error, success) => {
    if (error) {
        console.error('SMTP Setup Error (Check credentials and App Password):', error);
    } else {
        console.log('SMTP Connection Successful! Ready to deliver messages.');
    }
});

// API Endpoint to handle contact form requests
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    // Validate inputs
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ success: false, error: 'Please fill out all required fields.' });
    }

    const mailOptions = {
        from: `"${name}" <${process.env.EMAIL_USER}>`, // Must be auth user email
        replyTo: email, // Clicking "Reply" in your inbox will reply directly to the sender
        to: 'srinivasan.r2024aiml@sece.ac.in, srinivasanrj2006@gmail.com', // Sends copy to both email IDs
        subject: `[Portfolio message] ${subject}`,
        text: `You have received a new contact message from your Portfolio website:\n\n` +
              `Sender's Name: ${name}\n` +
              `Sender's Email: ${email}\n` +
              `Subject: ${subject}\n\n` +
              `Message Details:\n${message}\n`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Nodemailer Send Error:', error);
            return res.status(500).json({ success: false, error: 'Internal server error while sending email.' });
        }
        console.log('Email dispatched successfully:', info.response);
        return res.status(200).json({ success: true, message: 'Your message has been sent successfully!' });
    });
});

app.listen(PORT, () => {
    console.log(`Portfolio backend server running on http://localhost:${PORT}`);
});
