import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/authModel.js';
import { AppError } from '../utils/errorHandler.js';
import {
  HTTP_STATUS,
  ERROR_MESSAGES,
  TIME_CONFIG
} from '../constants/index.js';

const generateToken = (user) => {
  return jwt.sign(
    { id: user.user_id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: TIME_CONFIG.JWT_EXPIRATION }
  );
};

const registerUser = async ({ username, email, password }) => {
  const existingUser = await UserModel.findOneByEmail(email);

  if (existingUser) {
    throw new AppError(
      ERROR_MESSAGES.EMAIL_ALREADY_EXISTS,
      HTTP_STATUS.BAD_REQUEST
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    username,
    email,
    password: hashedPassword
  });

  const token = generateToken(user);

  return {
    success: true,
    token,
    user: {
      id: user.user_id,
      email: user.email,
      username: user.username,
    },
  };
};

const loginUser = async ({ email, password }) => {
  const user = await UserModel.findOneByEmail(email);

  if (!user) {
    throw new AppError(
      ERROR_MESSAGES.USER_NOT_FOUND,
      HTTP_STATUS.NOT_FOUND
    );
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new AppError(
      ERROR_MESSAGES.INVALID_CREDENTIALS,
      HTTP_STATUS.UNAUTHORIZED
    );
  }

  const token = generateToken(user);

  return {
    success: true,
    token,
    user: {
      id: user.user_id,
      email: user.email,
      username: user.username,
    },
  };
};

const getProfile = async (userId) => {
  const user = await UserModel.getUserById(userId);

  if (!user) {
    throw new AppError(
      ERROR_MESSAGES.USER_NOT_FOUND,
      HTTP_STATUS.NOT_FOUND
    );
  }

  return user;
};

const verifyToken = async (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return { success: true, decoded };
  } catch (error) {
    throw new AppError(
      ERROR_MESSAGES.INVALID_TOKEN,
      HTTP_STATUS.UNAUTHORIZED
    );
  }
};

const extractTokenFromHeader = (authHeader) => {
  if (!authHeader) return null;

  const parts = authHeader.split(' ');

  if (parts.length === 2 && parts[0] === 'Bearer') {
    return parts[1];
  }

  return null;
};

export const AuthService = {
  register: registerUser,
  login: loginUser,
  getProfile,
  verifyToken,
  extractTokenFromHeader,
};