import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { createReport, getAllReports } from '../controllers/reportController.js';

const router = express.Router();

router.post('/', authenticateToken, createReport);
router.get('/', authenticateToken, getAllReports);

export default router;
