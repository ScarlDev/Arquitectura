import bcrypt from 'bcryptjs';
import RoomModel from '../models/roomModel.js';

class RoomService {
  async getAllRooms() {
    return await RoomModel.getAllRooms();
  }

  async getRoomById(roomId) {
    return await RoomModel.getRoomById(roomId);
  }


  async createRoom({ name, isPrivate, password, creatorId }) {
    let hashedPassword = null;
    if (isPrivate && password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    return await RoomModel.createRoom({
      name,
      isPrivate,
      password: hashedPassword,
      creatorId
    });
  }

  async checkRoomPassword(roomId, password) {
    const room = await RoomModel.getRoomById(roomId);
    if (!room) {
      return { success: false, message: 'Sala no encontrada' };
    }
    if (!room.is_private) {
      return { success: true, isPrivate: false };
    }

    const isMatch = await bcrypt.compare(password, room.password);
    if (isMatch) {
      return { success: true, isPrivate: true };
    } else {
      return { success: false, message: 'Contraseña incorrecta', isPrivate: true };
    }
  }
}

export default new RoomService();