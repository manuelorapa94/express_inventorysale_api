const pool = require('../config/db');

exports.getAllCategories = async () => {
  const result = await pool.query('SELECT * FROM categories ORDER BY id ASC');
  return result.rows;
};

exports.createCategory = async (category) => {
  const { name } = category;
  const result = await pool.query(
    'INSERT INTO categories (name) VALUES ($1) RETURNING *',
    [name]
  );
  return result.rows[0];
};

exports.updateCategory = async (id, category) => {
  const { name } = category;
  const result = await pool.query(
    'UPDATE categories SET name=$1 WHERE id=$2 RETURNING *',
    [name, id]
  );
  return result.rows[0];
};

exports.deleteCategory = async (id) => {
  await pool.query('DELETE FROM categories WHERE id=$1', [id]);
  return { message: 'Category deleted' };
};
