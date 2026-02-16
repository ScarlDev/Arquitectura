// middleware/auth.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Middleware para verificar token JWT
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next function
 */
export const authenticateToken = (req, res, next) => {
  try {

    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        error: 'Token de acceso requerido',
        message: 'No se proporcionó token de autenticación'
      });
    }

    // Verificar token
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) {
        console.error('Error verificando token:', err);

        if (err.name === 'TokenExpiredError') {
          return res.status(403).json({
            error: 'Token expirado',
            message: 'El token de acceso ha expirado'
          });
        }

        if (err.name === 'JsonWebTokenError') {
          return res.status(403).json({
            error: 'Token inválido',
            message: 'El token proporcionado no es válido'
          });
        }

        return res.status(403).json({
          error: 'Token inválido',
          message: 'Error al verificar el token'
        });
      }


      req.user = user;
      next();
    });

  } catch (error) {
    console.error('Error en authenticateToken:', error);
    res.status(500).json({
      error: 'Error interno del servidor',
      message: 'Error al procesar la autenticación'
    });
  }
};


export const optionalAuth = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {

      req.user = null;
      return next();
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) {

        req.user = null;
      } else {

        req.user = user;
      }
      next();
    });

  } catch (error) {
    console.error('Error en optionalAuth:', error);
    req.user = null;
    next();
  }
};


export const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Usuario no autenticado',
        message: 'Se requiere autenticación para acceder a este recurso'
      });
    }


    const userRole = req.user.role;
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

    if (!roles.includes(userRole)) {
      return res.status(403).json({
        error: 'Permisos insuficientes',
        message: `Se requiere uno de los siguientes roles: ${roles.join(', ')}`
      });
    }

    next();
  };
};


export const requireOwnership = (paramName = 'userId') => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Usuario no autenticado'
      });
    }

    const resourceUserId = parseInt(req.params[paramName]);

    const currentUserId = req.user.id;


    console.log(`Checking ownership: Resource ID param (${paramName}): ${resourceUserId}, Current User ID (from token): ${currentUserId}`);


    if (resourceUserId !== currentUserId) {
      return res.status(403).json({
        error: 'No tienes permisos para acceder a este recurso'
      });
    }

    next();
  };
};