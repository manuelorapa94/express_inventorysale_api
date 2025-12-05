const pool = require('../config/db');

// Get all branches
exports.getAllBranches = async () => {
  const result = await pool.query('SELECT * FROM branches ORDER BY id ASC');
  return result.rows;
};

// Get branch by ID
exports.getBranchById = async (id) => {
  const result = await pool.query('SELECT * FROM branches WHERE id = $1', [id]);
  return result.rows[0];
};

// Create branch
exports.createBranch = async (branch) => {
  const { name, location } = branch;
  const result = await pool.query(
    'INSERT INTO branches (name, location) VALUES ($1, $2) RETURNING *',
    [name, location]
  );
  return result.rows[0];
};

// Update branch
exports.updateBranch = async (id, branch) => {
  const { name, location } = branch;
  const result = await pool.query(
    'UPDATE branches SET name=$1, location=$2 WHERE id=$3 RETURNING *',
    [name, location, id]
  );
  return result.rows[0];
};

// Delete branch
exports.deleteBranch = async (id) => {
  await pool.query('DELETE FROM branches WHERE id=$1', [id]);
  return { message: 'Branch deleted' };
};