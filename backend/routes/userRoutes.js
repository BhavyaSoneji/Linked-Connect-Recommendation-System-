import express from 'express';
import { getUserProfile, connectUser, ignoreUser, getAllUsers, getConnections, disconnectUser } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.get('/profile', protect, getUserProfile);
router.get('/connections', protect, getConnections);
router.post('/connect/:id', protect, connectUser);
router.post('/ignore/:id', protect, ignoreUser);
router.delete('/disconnect/:id', protect, disconnectUser);
router.get('/all', protect, getAllUsers);

export default router;