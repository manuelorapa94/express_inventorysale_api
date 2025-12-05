require('dotenv').config();

module.exports = {
  secret: process.env.JWT_SECRET || 'supersecretkey',
  expiresIn: '1h' 
};