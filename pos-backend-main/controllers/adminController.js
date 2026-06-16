const Admin = require('../models/Admin');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
require('dotenv').config();
const CryptoJS = require("crypto-js");

// Admin Login or First-Time Signup
exports.loginOrSignup = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingAdmins = await Admin.find();

    if (existingAdmins.length === 0) {
      // First-time signup
      const hashedPassword = await bcrypt.hash(password, 10);
      const admin = new Admin({ email, password: hashedPassword });
      await admin.save();
      return res.status(201).json({ message: 'Admin created successfully', email });
    } else {
      // Login
      const admin = existingAdmins[0];
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch || admin.email !== email) {
        return res.status(400).json({ error: 'Invalid email or password' });
      }
      return res.status(200).json({ message: 'Login successful', email });
    }
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Update admin credentials
exports.updateAdmin = async (req, res) => {
  const { currentEmail, currentPassword, newEmail, newPassword } = req.body;

  try {
    const admin = await Admin.findOne({ email: currentEmail });
    if (!admin) return res.status(400).json({ error: 'Admin not found' });

    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) return res.status(400).json({ error: 'Incorrect password' });

    admin.email = newEmail;
    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();
    res.status(200).json({ message: 'Admin profile updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Send OTP to email

exports.sendOtp = async (req, res) => {
  const { email } = req.body;

  const user = await Admin.findOne({ email });
  if (!user) return res.status(404).json({ error: 'Email not found' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiry = new Date(Date.now() + 10 * 60000); // 10 minutes

  // Hash the OTP using SHA-256
  const hashedOtp = CryptoJS.SHA256(otp).toString();

  user.otp = hashedOtp;
  user.otpExpires = expiry;
  await user.save();

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_FROM,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP is ${otp}. It expires in 10 minutes.`,
  });

  res.status(200).json({ message: 'OTP sent to email' });
};


// Verify OTP
exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await Admin.findOne({ email });
  if (!user) return res.status(404).json({ error: 'Email not found' });

  // Hash the entered OTP
  const hashedOtp = CryptoJS.SHA256(otp).toString();

  if (user.otp !== hashedOtp || user.otpExpires < Date.now()) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }

  res.status(200).json({ message: 'OTP verified' });
};


// Update password after OTP
exports.updatePassword = async (req, res) => {
  const { email, password } = req.body;

  const user = await Admin.findOne({ email });
  if (!user) return res.status(404).json({ error: 'User not found' });

  user.password = await bcrypt.hash(password, 10);
  user.otp = undefined;
  user.otpExpires = undefined;

  await user.save();
  res.status(200).json({ message: 'Password updated successfully' });
};
