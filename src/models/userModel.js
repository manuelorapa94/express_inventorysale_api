const pool = require('../config/db');

// Get all users
exports.getAllUsers = async () => {
  const result = await pool.query(`
    SELECT u.id, u.username, u.role, b.name AS branch_name, u.created_at
    FROM users u
    LEFT JOIN branches b ON u.branch_id = b.id
    ORDER BY u.id ASC
  `);
  return result.rows;
};

// Get user by ID
exports.getUserById = async (id) => {
  const result = await pool.query('SELECT * FROM users WHERE id=$1', [id]);
  return result.rows[0];
};

// Create user
exports.createUser = async (user) => {
  const { username, passwordHash, role, branchId } = user;
  const result = await pool.query(
    'INSERT INTO users (username, password_hash, role, branch_id) VALUES ($1, $2, $3, $4) RETURNING *',
    [username, passwordHash, role, branchId]
  );
  return result.rows[0];
};

// Update user
exports.updateUser = async (id, user) => {
  const { role, branchId } = user;
  const result = await pool.query(
    'UPDATE users SET role=$1, branch_id=$2 WHERE id=$3 RETURNING *',
    [role, branchId, id]
  );
  return result.rows[0];
};

// Delete user
exports.deleteUser = async (id) => {
  await pool.query('DELETE FROM users WHERE id=$1', [id]);
  return { message: 'User deleted' };
};
