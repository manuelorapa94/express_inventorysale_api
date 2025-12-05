const pool = require('../config/db');

// Get all stock across branches
exports.getAllStock = async () => {
  const result = await pool.query(`
    SELECT p.id, p.name, p.category, p.price, p.stock, b.name AS branch_name
    FROM products p
    JOIN branches b ON p.branch_id = b.id
    ORDER BY b.id, p.id
  `);
  return result.rows;
};

// Get stock for a specific branch
exports.getStockByBranch = async (branchId) => {
  const result = await pool.query(`
    SELECT p.id, p.name, p.category, p.price, p.stock
    FROM products p
    WHERE p.branch_id = $1
    ORDER BY p.id
  `, [branchId]);
  return result.rows;
};

// Adjust stock (add/remove)
exports.adjustStock = async (productId, branchId, quantity) => {
  const result = await pool.query(`
    UPDATE products
    SET stock = stock + $1
    WHERE id = $2 AND branch_id = $3
    RETURNING *
  `, [quantity, productId, branchId]);
  return result.rows[0];
};

// Transfer stock between branches
exports.transferStock = async (productId, fromBranchId, toBranchId, quantity) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Deduct from source branch
    const deduct = await client.query(`
      UPDATE products
      SET stock = stock - $1
      WHERE id = $2 AND branch_id = $3 AND stock >= $1
      RETURNING *
    `, [quantity, productId, fromBranchId]);

    if (deduct.rowCount === 0) {
      throw new Error('Insufficient stock in source branch');
    }

    // Add to destination branch
    const add = await client.query(`
      UPDATE products
      SET stock = stock + $1
      WHERE name = (SELECT name FROM products WHERE id = $2)
      AND branch_id = $3
      RETURNING *
    `, [quantity, productId, toBranchId]);

    await client.query('COMMIT');
    return { from: deduct.rows[0], to: add.rows[0] };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};