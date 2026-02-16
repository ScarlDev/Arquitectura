import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();


const { Pool } = pkg;
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


export async function fetchAllItems() {
  try {
    const client = await pool.connect();
    const result = await client.query("SELECT * FROM users");
    client.release();

    return result.rows;
  } catch (error) {
    throw new Error(`Error al obtener los datos: ${error.message}`);
  }
}
