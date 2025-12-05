const pool = require('../config/db');

exports.salesReport = async (req, res) => {
  try {
    const { branchId, startDate, endDate } = req.query;
    const result = await pool.query(
      `SELECT b.name AS branch, SUM(s.total) AS total_sales
       FROM sales s
       JOIN branches b ON s.branch_id = b.id
       WHERE ($1::int IS NULL OR s.branch_id=$1)
       AND s.sale_date BETWEEN $2::date AND $3::date
       GROUP BY b.name`,
      [branchId || null, startDate || '2000-01-01', endDate || '2100-01-01']
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.inventoryReport = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.name AS branch, p.name AS product, p.stock
       FROM products p
       JOIN branches b ON p.branch_id = b.id
       ORDER BY b.name, p.name`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.profitabilityReport = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.name AS branch, SUM(s.total) - SUM(p.price * s.quantity) AS profit
       FROM sales s
       JOIN products p ON s.product_id = p.id
       JOIN branches b ON s.branch_id = b.id
       GROUP BY b.name`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
