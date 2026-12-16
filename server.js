/*

  Chika Menus — Authentic Nigerian Food
  Node.js Web Server for Render / Heroku / localhost

  Serves the static HTML site and handles contact form submissions.

*/

const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve all static files from the project root
app.use(express.static(path.join(__dirname)));

// ---------- CONTACT FORM ----------
// Sends the submitted message via email using the SMTP settings from
// environment variables (set these in Render dashboard -> Environment).
// If SMTP is not configured, we log the message and still return success.
app.post('/send-message', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: process.env.CONTACT_EMAIL || 'khaitawng2014@gmail.com',
    subject: subject || `New message from ${name} (Chika Menus website)`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    replyTo: email
  };

  // If SMTP credentials are provided, actually send the email.
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
      await transporter.sendMail(mailOptions);
      return res.json({ success: true });
    } catch (err) {
      console.error('Email send failed:', err.message);
      return res.status(500).json({ success: false, error: 'Could not send email. Please try again later.' });
    }
  }

  // Fallback: log the message to the console (no SMTP configured).
  console.log('📧 CONTACT MESSAGE (SMTP not configured):', mailOptions);
  return res.json({ success: true });
});

// ---------- START ----------
app.listen(PORT, () => {
  console.log(`✅ Chika Menus server running on http://localhost:${PORT}`);
});

