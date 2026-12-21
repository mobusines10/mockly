const crypto = require('crypto');
const db = require('../db');

exports.register = async (req, res) => {
  const apiKey = crypto.randomBytes(24).toString('hex');
  await db.query('INSERT INTO api_keys (api_key) VALUES (?)', [apiKey]);
  res.status(201).json({ apiKey });
};