import express from 'express';
import { RoomController } from '../controllers/roomController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();


router.get('/', authenticateToken, RoomController.getAllRooms);


router.get('/:roomId', authenticateToken, RoomController.getRoomById);


router.post('/', authenticateToken, RoomController.createRoom);


router.post('/check-password', authenticateToken, RoomController.checkRoomPassword);

export default router;