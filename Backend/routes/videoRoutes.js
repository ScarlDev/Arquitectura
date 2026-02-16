import express from 'express';
import { startCall, endCall, getCallStatus } from '../controllers/videoCallController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/start', authenticateToken, startCall);
router.post('/end', authenticateToken, endCall);
router.get('/status/:roomId', authenticateToken, getCallStatus);

export default router;