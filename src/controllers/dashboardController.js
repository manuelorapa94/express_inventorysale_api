const pool = require('../config/db');

exports.getDashboardMetrics = async (req, res) => {
  try {
    const { branchId } = req.params;

    const productsResult = await pool.query(
      'SELECT COUNT(*) AS total_products FROM products WHERE branch_id=$1',
      [branchId]
    );

    const salesResult = await pool.query(
      'SELECT COALESCE(SUM(total),0) AS total_sales FROM sales WHERE branch_id=$1',
      [branchId]
    );

    const usersResult = await pool.query(
      'SELECT COUNT(*) AS total_users FROM users WHERE branch_id=$1',
      [branchId]
    );

    res.json({
      branchId,
      totalProducts: parseInt(productsResult.rows[0].total_products, 10),
      totalSales: parseFloat(salesResult.rows[0].total_sales),
      totalUsers: parseInt(usersResult.rows[0].total_users, 10),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSalesTrend = async (req, res) => {
  try {
    const { branchId } = req.params;
    const { startDate, endDate } = req.query;

    const result = await pool.query(
      `SELECT sale_date::date AS date, SUM(total) AS daily_sales
       FROM sales
       WHERE branch_id=$1
       AND sale_date BETWEEN $2::date AND $3::date
       GROUP BY sale_date::date
       ORDER BY date ASC`,
      [branchId, startDate || '2000-01-01', endDate || '2100-01-01']
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTopProducts = async (req, res) => {
  try {
    const { branchId } = req.params;
    const limit = req.query.limit || 5;

    const result = await pool.query(
      `SELECT p.name AS product, SUM(s.quantity) AS total_sold
       FROM sales s
       JOIN products p ON s.product_id = p.id
       WHERE s.branch_id=$1
       GROUP BY p.name
       ORDER BY total_sold DESC
       LIMIT $2`,
      [branchId, limit]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProfitabilityTrend = async (req, res) => {
  try {
    const { branchId } = req.params;
    const { startDate, endDate } = req.query;

    const result = await pool.query(
      `SELECT s.sale_date::date AS date,
              SUM(s.total) - SUM(p.price * s.quantity) AS profit
       FROM sales s
       JOIN products p ON s.product_id = p.id
       WHERE s.branch_id=$1
       AND s.sale_date BETWEEN $2::date AND $3::date
       GROUP BY s.sale_date::date
       ORDER BY date ASC`,
      [branchId, startDate || '2000-01-01', endDate || '2100-01-01']
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
