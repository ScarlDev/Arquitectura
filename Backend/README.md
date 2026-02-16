# Backend - API de Salas de Videollamadas

API REST desarrollada con Node.js y Express para gestionar salas de videollamadas, autenticación de usuarios, archivos compartidos y videollamadas en tiempo real.

## 🚀 Tecnologías

- **Node.js** v18+
- **Express** v5
- **PostgreSQL** - Base de datos
- **JWT** - Autenticación
- **Socket.IO** - Comunicación en tiempo real
- **Agora** - Videollamadas
- **Google Cloud Storage** - Almacenamiento de archivos
- **bcrypt** - Encriptación de contraseñas

## 📁 Estructura del Proyecto

```
Backend/
├── constants/          # Constantes globales (códigos HTTP, mensajes)
├── controllers/        # Controladores de rutas
├── middleware/         # Middlewares (autenticación, etc.)
├── models/            # Modelos de datos
├── routes/            # Definición de rutas
├── services/          # Lógica de negocio
├── sockets/           # Configuración de Socket.IO
├── utils/             # Utilidades (logger, errorHandler)
├── validators/        # Validadores de datos
├── index.js           # Punto de entrada
├── .env               # Variables de entorno (no incluido en git)
└── .env.example       # Plantilla de variables de entorno
```

## ⚙️ Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env` y configura tus variables:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales reales.

### 3. Ejecutar el servidor

```bash
# Desarrollo
node index.js

# Con nodemon (recomendado para desarrollo)
npm install -g nodemon
nodemon index.js
```

El servidor se iniciará en el puerto configurado (por defecto 4000).

## 📚 Endpoints Principales

### Autenticación

- `POST /api/auth/signup` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/profile` - Obtener perfil (requiere autenticación)
- `POST /api/auth/verify` - Verificar token JWT

### Salas

- `GET /api/rooms` - Listar salas
- `POST /api/rooms` - Crear sala
- `POST /api/rooms/check-password` - Verificar contraseña de sala

### Archivos

- `POST /api/files/upload` - Subir archivo
- `GET /api/files/room/:roomId` - Archivos de una sala
- `DELETE /api/files/:fileId` - Eliminar archivo
- `GET /api/files/summarize/:fileId` - Resumir PDF con IA

### Videollamadas

- `POST /api/video-calls/start` - Iniciar videollamada
- `POST /api/video-calls/end` - Finalizar videollamada
- `GET /api/video-calls/status/:roomId` - Estado de videollamada

## 🔐 Seguridad

- **Helmet**: Protección de headers HTTP
- **CORS**: Control de orígenes permitidos
- **Rate Limiting**: Limitación de peticiones por IP
- **JWT**: Autenticación basada en tokens
- **bcrypt**: Hash seguro de contraseñas

## 🛠️ Mejores Prácticas Implementadas

✅ Manejo de errores centralizado con middleware  
✅ Validación de datos con validadores dedicados  
✅ Logging estructurado con diferentes niveles  
✅ Separación de responsabilidades (MVC)  
✅ Constantes centralizadas  
✅ Documentación JSDoc en funciones importantes  
✅ Configuración por variables de entorno  

## 📝 Notas de Desarrollo

- Todas las rutas de API están bajo el prefijo `/api`
- Los errores se manejan de forma consistente con códigos HTTP estándar
- Los tokens JWT expiran en 1 hora por defecto
- El rate limiting permite 100 peticiones cada 15 minutos por IP

## 🐛 Debugging

El sistema de logging proporciona diferentes niveles:

- `logger.info()` - Información general
- `logger.warn()` - Advertencias
- `logger.error()` - Errores
- `logger.debug()` - Solo en desarrollo

## 📄 Licencia

Proyecto privado - Todos los derechos reservados
