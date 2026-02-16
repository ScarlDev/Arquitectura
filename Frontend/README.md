# Frontend - Aplicación de Salas de Videollamadas

Aplicación web desarrollada con React y Vite para gestionar salas de videollamadas en tiempo real, compartir archivos y colaborar en equipo.

## 🚀 Tecnologías

- **React** v19
- **Vite** - Build tool ultra-rápido
- **React Router** v7 - Enrutamiento
- **Bootstrap** v5 - Estilos
- **Socket.IO Client** - Comunicación en tiempo real
- **Axios** - Peticiones HTTP
- **Agora RTC SDK** - Videollamadas

## 📁 Estructura del Proyecto

```
Frontend/src/
├── config/            # Configuración y constantes
│   ├── constants.js   # Constantes globales
│   └── api.js         # Configuración de Axios
├── hooks/             # Custom hooks
│   ├── useAuth.js     # Hook de autenticación
│   └── useModal.js    # Hook para modales
├── utils/             # Utilidades
│   └── validators.js  # Validadores de formularios
├── components/        # Componentes reutilizables
├── pages/             # Páginas principales
├── services/          # Servicios de API
│   ├── authService.jsx
│   ├── api.jsx
│   └── ...
├── styles/            # Archivos CSS
├── App.jsx            # Componente raíz
└── main.jsx           # Punto de entrada
```

## ⚙️ Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

**IMPORTANTE:** No modifiques las URLs de la API sin coordinar con el equipo backend.

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### 4. Build para producción

```bash
npm run build
```

Los archivos se generarán en la carpeta `dist/`

## 🎨 Características

- ✅ Autenticación de usuarios (registro/login)
- ✅ Listado y creación de salas
- ✅ Videollamadas en tiempo real con Agora
- ✅ Chat en tiempo real con Socket.IO
- ✅ Compartir y gestionar archivos PDF
- ✅ Resumir PDFs con IA
- ✅ Sistema de encuestas en vivo
- ✅ Modo claro/oscuro
- ✅ Diseño responsive

## 📦 Componentes Principales

### Páginas

- `WelcomePage` - Página de inicio
- `LoginPage` - Inicio de sesión
- `SignUpPage` - Registro
- `RoomsPage` - Listado de salas públicas
- `HallPage` - Sala de videollamada

### Componentes Reutilizables

- `Navbar` - Barra de navegación
- `RoomList` - Lista de salas
- `CreateRoomModal` - Modal para crear sala
- `ChatComponent` - Chat en tiempo real
- `CameraComponent` - Video en tiempo real
- `PdfViewerComponent` - Visor de PDFs
- `ProtectedRoute` - Ruta protegida por autenticación

## 🔐 Autenticación

El sistema utiliza JWT (JSON Web Tokens) almacenados en `localStorage`:

```javascript
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  // ...
}
```

## 🛠️ Mejores Prácticas Implementadas

✅ Hooks personalizados para lógica reutilizable  
✅ Constantes centralizadas evitando hardcodeo  
✅ Validación de formularios  
✅ Interceptores de Axios para manejo de errores  
✅ Configuración centralizada de API  
✅ Organización clara de carpetas  
✅ Código documentado con JSDoc  

## 📱 Diseño Visual

El diseño ha sido cuidadosamente desarrollado para mantener una apariencia profesional y moderna:

- Sistema de diseño consistente
- Paleta de colores armoniosa
- Animaciones suaves
- Accesibilidad mejorada
- Responsive design

**NOTA:** No se deben modificar los estilos CSS sin revisar que no afecten el diseño general de la aplicación.

## 🌐 Servicios de API

Todos los servicios de API están centralizados en las carpetas `config/` y `services/`:

```javascript
import { getRooms, createRoom } from './services/api';

// Obtener salas
const rooms = await getRooms();

// Crear sala
const newRoom = await createRoom({
  name: 'Mi Sala',
  password: 'opcional'
});
```

## 🔧 Utilidades

### Validadores

```javascript
import { validateLoginForm, validateRegisterForm } from './utils/validators';

const { isValid, errors } = validateLoginForm({
  email: 'usuario@ejemplo.com',
  password: 'mipassword'
});
```

### Hooks

```javascript
// useModal
import { useModal } from './hooks/useModal';

const { isOpen, open, close } = useModal();

// useAuth
import { useAuth } from './hooks/useAuth';

const { user, isAuthenticated, updateUser, logout } = useAuth();
```

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview del build
npm run preview

# Lint
npm run lint
```

## 🐛 Debugging  

- Usa las herramientas de desarrollo de React en el navegador
- Revisa la consola del navegador para errores
- Los errores de API se muestran automáticamente

## 📄 Licencia

Proyecto privado - Todos los derechos reservados
