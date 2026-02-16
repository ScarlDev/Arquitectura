import API from './api';

// Obtener todas las salas
const getRooms = async () => {
  // Devuelve { success: true, rooms: [...] }
  return await API.get('/rooms');
};

// Obtener una sala por ID
const getRoomById = async (roomId) => {
  return await API.get(`/rooms/${roomId}`);
};

// Crear una nueva sala
const createRoom = async ({ name, isPrivate, password }) => {
  return await API.post('/rooms', { name, isPrivate, password });
};

// Verificar contraseña de una sala privada
const checkRoomPassword = async (roomId, password) => {
  return await API.post('/rooms/check-password', { roomId, password });
};

const roomService = {
  getRooms,
  getRoomById,
  createRoom,
  checkRoomPassword,
};

export default roomService;