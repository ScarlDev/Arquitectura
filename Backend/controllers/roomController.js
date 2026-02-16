import RoomService from '../services/roomService.js';

const getAllRooms = async (req, res) => {
  try {
    const rooms = await RoomService.getAllRooms();
    res.json({ success: true, rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRoomById = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await RoomService.getRoomById(roomId);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Sala no encontrada' });
    }
    res.json({ success: true, room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createRoom = async (req, res) => {
  try {
    const { name, isPrivate, password } = req.body;



    const creatorId = req.user && req.user.id;


    if (!creatorId) {
      return res.status(401).json({ success: false, message: 'No autenticado: ID de usuario no encontrado.' });
    }

    const room = await RoomService.createRoom({
      name,
      isPrivate,
      password,
      creatorId
    });
    res.status(201).json({ success: true, room });
  } catch (error) {
    console.error('Error in RoomController.createRoom:', error);
    res.status(500).json({ success: false, message: error.message || 'Error interno del servidor.' });
  }
};

const checkRoomPassword = async (req, res) => {
  try {
    const { roomId, password } = req.body;
    const result = await RoomService.checkRoomPassword(roomId, password);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const RoomController = {
  getAllRooms,
  getRoomById,
  createRoom,
  checkRoomPassword,
};