import { pool } from '../Config/dataService.js';

export const addMemberToRoom = async (roomId, userId) => {
  try {
    const checkQuery = 'SELECT * FROM room_members WHERE room_id = $1 AND user_id = $2';
    const existingMemberResult = await pool.query(checkQuery, [roomId, userId]);

    if (existingMemberResult.rows.length > 0) {
      return { success: true, message: 'Member already in room', member: existingMemberResult.rows[0] };
    }

    const insertQuery = 'INSERT INTO room_members (room_id, user_id) VALUES ($1, $2) RETURNING *';
    const insertResult = await pool.query(insertQuery, [roomId, userId]);
    return { success: true, message: 'Member added', member: insertResult.rows[0] };

  } catch (error) {
    throw error;
  }
};

export const getRoomMembers = async (roomId) => {
  const query = 'SELECT * FROM room_members WHERE room_id = $1';
  const { rows } = await pool.query(query, [roomId]);
  return rows;
};