import { VALIDATION_LIMITS } from '../config/constants';

export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const isValidPassword = (password) => {
    return password && password.length >= VALIDATION_LIMITS.PASSWORD_MIN_LENGTH;
};

export const isValidUsername = (username) => {
    return (
        username &&
        username.length >= VALIDATION_LIMITS.USERNAME_MIN_LENGTH &&
        username.length <= VALIDATION_LIMITS.USERNAME_MAX_LENGTH
    );
};

export const isRequired = (value) => {
    return value !== null && value !== undefined && value.trim() !== '';
};

export const validateRegisterForm = (formData) => {
    const errors = {};

    if (!isRequired(formData.username)) {
        errors.username = 'El nombre de usuario es requerido';
    } else if (!isValidUsername(formData.username)) {
        errors.username = `El nombre debe tener entre ${VALIDATION_LIMITS.USERNAME_MIN_LENGTH} y ${VALIDATION_LIMITS.USERNAME_MAX_LENGTH} caracteres`;
    }

    if (!isRequired(formData.email)) {
        errors.email = 'El correo electrónico es requerido';
    } else if (!isValidEmail(formData.email)) {
        errors.email = 'El formato del correo no es válido';
    }

    if (!isRequired(formData.password)) {
        errors.password = 'La contraseña es requerida';
    } else if (!isValidPassword(formData.password)) {
        errors.password = `La contraseña debe tener al menos ${VALIDATION_LIMITS.PASSWORD_MIN_LENGTH} caracteres`;
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

export const validateLoginForm = (formData) => {
    const errors = {};

    if (!isRequired(formData.email)) {
        errors.email = 'El correo electrónico es requerido';
    } else if (!isValidEmail(formData.email)) {
        errors.email = 'El formato del correo no es válido';
    }

    if (!isRequired(formData.password)) {
        errors.password = 'La contraseña es requerida';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
