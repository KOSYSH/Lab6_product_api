const pool = require('../config/db');

async function getAll() {
  const [rows] = await pool.query('SELECT * FROM categories');
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute('SELECT * FROM categories WHERE id = ?', [id]);
  return rows[0];
}

async function create({ name }) {
  const [result] = await pool.execute('INSERT INTO categories (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
}

async function update(id, { name }) {
  const [result] = await pool.execute('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
  return result.affectedRows ? { id, name } : undefined;
}

async function remove(id) {
  const [result] = await pool.execute(
    `DELETE FROM categories
     WHERE id = ? AND NOT EXISTS (SELECT 1 FROM products WHERE category_id = ?)`,
    [id, id]
  );
  return result.affectedRows > 0;
}

async function findOrCreateId(name, connection) {
  const [result] = await connection.execute(
    'INSERT INTO categories (name) VALUES (?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)',
    [name]
  );
  return result.insertId;
}

module.exports = { getAll, getById, create, update, remove, findOrCreateId };
