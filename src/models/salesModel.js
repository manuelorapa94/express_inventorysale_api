const pool = require('../config/db');

// Get all sales (optionally filter by branch/date)
exports.getAllSales = async () => {
  const result = await pool.query(`
    SELECT s.id, s.product_id, p.name AS product_name, s.branch_id, b.name AS branch_name,
           s.quantity, s.total, s.sale_date
    FROM sales s
    JOIN products p ON s.product_id = p.id
    JOIN branches b ON s.branch_id = b.id
    ORDER BY s.sale_date DESC
  `);
  return result.rows;
};

// Get sale by ID
exports.getSaleById = async (id) => {
  const result = await pool.query(`
    SELECT s.id, s.product_id, p.name AS product_name, s.branch_id, b.name AS branch_name,
           s.quantity, s.total, s.sale_date
    FROM sales s
    JOIN products p ON s.product_id = p.id
    JOIN branches b ON s.branch_id = b.id
    WHERE s.id = $1
  `, [id]);
  return result.rows[0];
};

// Create new sale
exports.createSale = async (sale) => {
  const { productId, branchId, quantity } = sale;

  // Get product price
  const product = await pool.query(
    'SELECT price FROM products WHERE id=$1 AND branch_id=$2',
    [productId, branchId]
  );
  if (product.rowCount === 0) throw new Error('Product not found in branch');

  const price = product.rows[0].price;
  const total = price * quantity;

  // Insert sale
  const result = await pool.query(
    'INSERT INTO sales (product_id, branch_id, quantity, total) VALUES ($1, $2, $3, $4) RETURNING *',
    [productId, branchId, quantity, total]
  );

  // Deduct stock
  await pool.query(
    'UPDATE products SET stock = stock - $1 WHERE id=$2 AND branch_id=$3',
    [quantity, productId, branchId]
  );

  return result.rows[0];
};

// Update sale (correction)
exports.updateSale = async (id, sale) => {
  const { quantity } = sale;
  const result = await pool.query(
    'UPDATE sales SET quantity=$1, total=total/$2*$1 WHERE id=$3 RETURNING *',
    [quantity, quantity, id]
  );
  return result.rows[0];
};

// Delete sale (cancel)
exports.deleteSale = async (id) => {
  await pool.query('DELETE FROM sales WHERE id=$1', [id]);
  return { message: 'Sale cancelled' };
};
