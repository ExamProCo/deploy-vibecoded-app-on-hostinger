const mysql = require('mysql2/promise');

// A shared connection pool, configured entirely from environment variables so
// the same code runs locally and on Hostinger without modification.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'notetaker',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Create the notes table on first run if it does not already exist.
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

module.exports = { pool, initDb };
