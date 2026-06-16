const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/admin/login', adminController.loginOrSignup);
router.put('/admin/update', adminController.updateAdmin);
router.post('/admin/send-otp', adminController.sendOtp);
router.post('/admin/verify-otp', adminController.verifyOtp);
router.post('/admin/update-password', adminController.updatePassword);

module.exports = router;
