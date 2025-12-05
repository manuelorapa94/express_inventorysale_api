const pool = require('../config/db');

// Get all products
exports.getAllProducts = async () => {
  const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
  return result.rows;
};

// Get product by ID
exports.getProductById = async (id) => {
  const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows[0];
};

// Create product
exports.createProduct = async (product) => {
  const { name, category, price, branchId, stock, categoryId } = product;
  const result = await pool.query(
    'INSERT INTO products (name, category, price, branch_id, stock, category_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [name, category, price, branchId, stock, categoryId]
  );
  return result.rows[0];
};

// Update product
exports.updateProduct = async (id, product) => {
  const { name, category, price, branchId, stock, categoryId } = product;
  const result = await pool.query(
    'UPDATE products SET name=$1, category=$2, price=$3, branch_id=$4, stock=$5, category_id=$6 WHERE id=$7 RETURNING *',
    [name, category, price, branchId, stock, categoryId, id]
  );
  return result.rows[0];
};

// Delete product
exports.deleteProduct = async (id) => {
  await pool.query('DELETE FROM products WHERE id=$1', [id]);
  return { message: 'Product deleted' };
};