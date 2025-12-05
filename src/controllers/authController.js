const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

// Register new user
exports.register = async (req, res) => {
  try {
    const { username, password, role, branchId } = req.body;

    // Check if user exists
    const existing = await pool.query('SELECT * FROM users WHERE username=$1', [username]);
    if (existing.rowCount > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    const result = await pool.query(
      'INSERT INTO users (username, password_hash, role, branch_id) VALUES ($1, $2, $3, $4) RETURNING id, username, role, branch_id',
      [username, passwordHash, role || 'staff', branchId || null]
    );

    res.status(201).json({ message: 'User registered successfully', user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const userResult = await pool.query('SELECT * FROM users WHERE username=$1', [username]);
    if (userResult.rowCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = userResult.rows[0];

    // Verify password
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role, branchId: user.branch_id },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn }
    );

    // Optionally store token in active sessions table
    await pool.query(
      'INSERT INTO active_tokens (user_id, token, expires_at) VALUES ($1, $2, NOW() + interval \'1 hour\')',
      [user.id, token]
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        branchId: user.branch_id
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Logout user (client-side token removal)
exports.logout = async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(400).json({ message: 'No token provided' });

    // Decode token to get user ID
    const decoded = jwt.verify(token, jwtConfig.secret);

    // Store token in blacklist (simple example using DB)
    await pool.query(
      'INSERT INTO token_blacklist (token, user_id, expires_at) VALUES ($1, $2, NOW() + interval \'1 hour\')',
      [token, decoded.id]
    );

    res.json({ message: 'Logout successful. Token invalidated.' });
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};