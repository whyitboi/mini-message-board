import { pool } from "./pool.js";

export async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}

export async function getMessaagesById(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [
    id,
  ]);
  return rows;
}

export async function insertMessage(username, message) {
  await pool.query(
    "INSERT INTO messages (username, text, added) VALUES ( $1, $2, TIMESTAMPTZ NOW()",
    [username, message],
  );
}

export async function searchUserMessages(username) {
  const { rows } = await pool.query(
    "SELECT text FROM messages WHERE username LIKE $1",
    [username],
  );
  return rows;
}
