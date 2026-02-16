export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Credenciales inválidas',
  USER_NOT_FOUND: 'Usuario no encontrado',
  EMAIL_ALREADY_EXISTS: 'El correo ya está registrado',
  INVALID_TOKEN: 'Token inválido o expirado',
  UNAUTHORIZED_ACCESS: 'Acceso no autorizado',
  REQUIRED_FIELDS: 'Todos los campos son requeridos',
  INVALID_EMAIL: 'El formato del correo es inválido',
  WEAK_PASSWORD: 'La contraseña debe tener al menos 6 caracteres',
  INTERNAL_ERROR: 'Error interno del servidor',
  ROUTE_NOT_FOUND: 'Ruta no encontrada',
  INVALID_DATA: 'Datos inválidos',
};

export const SUCCESS_MESSAGES = {
  USER_CREATED: 'Usuario creado exitosamente',
  LOGIN_SUCCESS: 'Inicio de sesión exitoso',
  OPERATION_SUCCESS: 'Operación realizada exitosamente',
};

export const TIME_CONFIG = {
  JWT_EXPIRATION: '1h',
  RATE_LIMIT_WINDOW: 15 * 60 * 1000,
  RATE_LIMIT_MAX_REQUESTS: 100,
};

export const VALIDATION_CONFIG = {
  PASSWORD_MIN_LENGTH: 6,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 50,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  MODERATOR: 'moderator',
};
