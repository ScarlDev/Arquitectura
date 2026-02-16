import { AuthService } from '../services/authService.js';
import { catchAsync } from '../utils/errorHandler.js';
import { HTTP_STATUS, SUCCESS_MESSAGES } from '../constants/index.js';

const register = catchAsync(async (req, res) => {
  const { email, password, username } = req.body;

  const result = await AuthService.register({ email, password, username });

  res.status(HTTP_STATUS.CREATED).json({
    ...result,
    message: SUCCESS_MESSAGES.USER_CREATED,
  });
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const result = await AuthService.login({ email, password });

  res.status(HTTP_STATUS.OK).json({
    ...result,
    message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
  });
});

const getProfile = catchAsync(async (req, res) => {
  const userId = req.user.user_id;

  const user = await AuthService.getProfile(userId);

  res.status(HTTP_STATUS.OK).json({
    success: true,
    user,
  });
});

const verifyToken = catchAsync(async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = AuthService.extractTokenFromHeader(authHeader);

  const result = await AuthService.verifyToken(token);

  res.status(HTTP_STATUS.OK).json(result);
});

export const AuthController = {
  register,
  login,
  getProfile,
  verifyToken,
};

