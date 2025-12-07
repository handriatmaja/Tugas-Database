const { all, get, run } = require('../config/db');

async function getAll() {
  return all('SELECT * FROM categories ORDER BY id');
}

async function getById(id) {
  return get('SELECT * FROM categories WHERE id = ?', [id]);
}

async function create(data) {
  const { name, description } = data;
  const result = await run('INSERT INTO categories (name, description) VALUES (?, ?)', [name, description]);
  return getById(result.lastID);
}

async function update(id, data) {
  const { name, description } = data;
  await run('UPDATE categories SET name = ?, description = ? WHERE id = ?', [name, description, id]);
  return getById(id);
}

async function remove(id) {
  await run('DELETE FROM categories WHERE id = ?', [id]);
}

module.exports = { getAll, getById, create, update, remove };
