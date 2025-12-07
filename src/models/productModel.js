const { all, get, run } = require('../config/db');

async function getAll({ page = 1, limit = 10, search, category_id, min_price, max_price, sort_by, sort_dir } = {}) {
  const offset = (page - 1) * limit;
  const clauses = [];
  const params = [];

  if (search) {
    clauses.push('LOWER(name) LIKE ?');
    params.push(`%${search.toLowerCase()}%`);
  }
  if (category_id) {
    clauses.push('category_id = ?');
    params.push(category_id);
  }
  if (min_price !== undefined) {
    clauses.push('price >= ?');
    params.push(min_price);
  }
  if (max_price !== undefined) {
    clauses.push('price <= ?');
    params.push(max_price);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';

  const allowedSort = ['id', 'name', 'price', 'stock'];
  const sortColumn = allowedSort.includes(sort_by) ? sort_by : 'id';
  const sortDir = sort_dir && sort_dir.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

  const sql = `SELECT * FROM products ${where} ORDER BY ${sortColumn} ${sortDir} LIMIT ? OFFSET ?`;
  return all(sql, [...params, limit, offset]);
}

async function getById(id) {
  return get('SELECT * FROM products WHERE id = ?', [id]);
}

async function create(data = {}) {
  const { name, description, price, stock, category_id } = data;
  if (!name || price === undefined || stock === undefined) {
    const err = new Error('Invalid product payload: name, price and stock are required');
    err.status = 400;
    throw err;
  }
  const result = await run(
    `INSERT INTO products (name, description, price, stock, category_id)
     VALUES (?,?,?,?,?)`,
    [name, description || null, price, stock, category_id || null]
  );
  return getById(result.lastID);
}

async function update(id, data = {}) {
  const { name, description, price, stock, category_id } = data;
  if (!name || price === undefined || stock === undefined) {
    const err = new Error('Invalid product payload: name, price and stock are required');
    err.status = 400;
    throw err;
  }
  await run(
    `UPDATE products
     SET name = ?, description = ?, price = ?, stock = ?, category_id = ?
     WHERE id = ?`,
    [name, description || null, price, stock, category_id || null, id]
  );
  return getById(id);
}

async function remove(id) {
  await run('DELETE FROM products WHERE id = ?', [id]);
}

module.exports = { getAll, getById, create, update, remove };
