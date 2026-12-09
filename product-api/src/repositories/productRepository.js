const pool = require('../config/db');

async function getAll() {
  const [rows] = await pool.query('SELECT * FROM products');
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
}

async function create({ name, price, category_id = null }, connection = pool) {
  const [result] = await connection.execute(
    'INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)',
    [name, price, category_id]
  );
  return { id: result.insertId, name, price, category_id };
}

async function update(id, { name, price, category_id = null }) {
  const [result] = await pool.execute(
    'UPDATE products SET name = ?, price = ?, category_id = ? WHERE id = ?',
    [name, price, category_id, id]
  );
  return result.affectedRows ? { id, name, price, category_id } : undefined;
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

async function search({
  name, minPrice, maxPrice, categoryId, limit = 10, offset = 0, sort = 'name',
}) {
  let sql = 'SELECT * FROM products WHERE 1 = 1';
  const params = [];

  if (name) {
    sql += ' AND name LIKE ?';
    params.push(`%${name}%`);
  }
  if (minPrice !== undefined) {
    sql += ' AND price >= ?';
    params.push(minPrice);
  }
  if (maxPrice !== undefined) {
    sql += ' AND price <= ?';
    params.push(maxPrice);
  }
  if (categoryId !== undefined) {
    sql += ' AND category_id = ?';
    params.push(categoryId);
  }

  // La route valide la colonne de tri. Les valeurs restent paramétrées.
  sql += ` ORDER BY ${pool.escapeId(sort)}, id LIMIT ? OFFSET ?`;
  params.push(limit, offset);
  const [rows] = await pool.execute(sql, params);
  return rows;
}

module.exports = { getAll, getById, create, update, remove, search };
