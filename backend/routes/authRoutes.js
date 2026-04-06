import express from 'express';
import {
    register,
    verifyEmail,
    login,
    verifyAdminOTP,
    forgotPassword,
    resetPassword,
    updateProfile,
    changePassword,
    getMe
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/verify-admin-otp', verifyAdminOTP);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.put('/update-profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);
router.get('/me', protect, getMe);

export default router;
