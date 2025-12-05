const pool = require('../config/db');

exports.getPriceByProduct = async (productId) => {
  const result = await pool.query(
    'SELECT * FROM prices WHERE product_id=$1 ORDER BY branch_id',
    [productId]
  );
  return result.rows;
};

exports.createPrice = async (price) => {
  const { productId, branchId, amount } = price;
  const result = await pool.query(
    'INSERT INTO prices (product_id, branch_id, amount) VALUES ($1, $2, $3) RETURNING *',
    [productId, branchId, amount]
  );
  return result.rows[0];
};

exports.updatePrice = async (id, price) => {
  const { amount } = price;
  const result = await pool.query(
    'UPDATE prices SET amount=$1 WHERE id=$2 RETURNING *',
    [amount, id]
  );
  return result.rows[0];
};

exports.deletePrice = async (id) => {
  await pool.query('DELETE FROM prices WHERE id=$1', [id]);
  return { message: 'Price entry deleted' };
};
