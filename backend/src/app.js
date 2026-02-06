// src/app.js
require('dotenv').config();  // <— must be first
const express = require('express');
const cors = require('cors');
const { createConnection } = require('./db/mysql'); // <— import your DB helper

const app = express();
app.use(cors());

// (optional) verify env loaded
console.log('DB env in app:', {
  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS ? '<set>' : '<empty>',
  DB_NAME: process.env.DB_NAME,
  DB_PORT: process.env.DB_PORT || '3306 (default)',
});

// DB test route
app.get('/db-test', async (req, res) => {
  try {
    const conn = await createConnection();
    await conn.query('SELECT 1');
    await conn.end();
    res.send('DB OK');
  } catch (e) {
    console.error('DB test failed:', e);
    res.status(500).send(`DB FAIL: ${e.code || ''} ${e.sqlMessage || e.message}`);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));