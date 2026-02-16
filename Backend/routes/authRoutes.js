import express from 'express';
import { AuthController } from '../controllers/authController.js';
import { validateRegister, validateLogin } from '../validators/authValidator.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/signup', validateRegister, AuthController.register);
router.post('/login', validateLogin, AuthController.login);
router.get('/profile', authMiddleware, AuthController.getProfile);
router.post('/verify', AuthController.verifyToken);

export default router;

