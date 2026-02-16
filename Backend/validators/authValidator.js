import { AppError } from '../utils/errorHandler.js';
import { HTTP_STATUS, ERROR_MESSAGES, VALIDATION_CONFIG } from '../constants/index.js';

const isValidEmail = (email) => {
    return VALIDATION_CONFIG.EMAIL_REGEX.test(email);
};

const isValidPassword = (password) => {
    return password && password.length >= VALIDATION_CONFIG.PASSWORD_MIN_LENGTH;
};

const isValidUsername = (username) => {
    return (
        username &&
        username.length >= VALIDATION_CONFIG.USERNAME_MIN_LENGTH &&
        username.length <= VALIDATION_CONFIG.USERNAME_MAX_LENGTH
    );
};

export const validateRegister = (req, res, next) => {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
        return next(
            new AppError(ERROR_MESSAGES.REQUIRED_FIELDS, HTTP_STATUS.BAD_REQUEST)
        );
    }

    if (!isValidEmail(email)) {
        return next(
            new AppError(ERROR_MESSAGES.INVALID_EMAIL, HTTP_STATUS.BAD_REQUEST)
        );
    }

    if (!isValidPassword(password)) {
        return next(
            new AppError(ERROR_MESSAGES.WEAK_PASSWORD, HTTP_STATUS.BAD_REQUEST)
        );
    }

    if (!isValidUsername(username)) {
        return next(
            new AppError(
                `El nombre de usuario debe tener entre ${VALIDATION_CONFIG.USERNAME_MIN_LENGTH} y ${VALIDATION_CONFIG.USERNAME_MAX_LENGTH} caracteres`,
                HTTP_STATUS.BAD_REQUEST
            )
        );
    }

    next();
};

export const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(
            new AppError(ERROR_MESSAGES.REQUIRED_FIELDS, HTTP_STATUS.BAD_REQUEST)
        );
    }

    if (!isValidEmail(email)) {
        return next(
            new AppError(ERROR_MESSAGES.INVALID_EMAIL, HTTP_STATUS.BAD_REQUEST)
        );
    }

    next();
};
