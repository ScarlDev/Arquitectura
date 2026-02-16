export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://socketes.pp.ua/api';

export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    PUBLIC_ROOMS: '/public',
    ROOM_DETAIL: (roomId) => `/rooms/${roomId}`,
};

export const VALIDATION_LIMITS = {
    PASSWORD_MIN_LENGTH: 6,
    USERNAME_MIN_LENGTH: 3,
    USERNAME_MAX_LENGTH: 50,
    ROOM_NAME_MAX_LENGTH: 100,
    MESSAGE_MAX_LENGTH: 500,
    FILE_MAX_SIZE: 10 * 1024 * 1024,
};

export const USER_MESSAGES = {
    LOGIN_ERROR: 'Error al iniciar sesión. Verifica tus credenciales.',
    SIGNUP_ERROR: 'Error al crear la cuenta. Intenta nuevamente.',
    NETWORK_ERROR: 'Error de conexión. Verifica tu internet.',
    SESSION_EXPIRED: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
    LOGIN_SUCCESS: '¡Bienvenido de vuelta!',
    SIGNUP_SUCCESS: '¡Cuenta creada exitosamente!',
    ROOM_CREATED: 'Sala creada correctamente',
    REQUIRED_FIELDS: 'Todos los campos son obligatorios',
    INVALID_EMAIL: 'El correo electrónico no es válido',
    PASSWORD_TOO_SHORT: `La contraseña debe tener al menos ${VALIDATION_LIMITS.PASSWORD_MIN_LENGTH} caracteres`,
};

export const LOADING_STATES = {
    IDLE: 'idle',
    LOADING: 'loading',
    SUCCESS: 'success',
    ERROR: 'error',
};

export const ALLOWED_FILE_TYPES = {
    DOCUMENTS: ['pdf', 'doc', 'docx', 'txt'],
    IMAGES: ['jpg', 'jpeg', 'png', 'gif'],
    ALL: ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'gif'],
};

export const SOCKET_CONFIG = {
    URL: import.meta.env.VITE_SOCKET_URL || 'https://socketes.pp.ua',
    OPTIONS: {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
    },
};

export const AGORA_CONFIG = {
    APP_ID: import.meta.env.VITE_AGORA_APP_ID,
};
