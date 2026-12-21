const db = require('../db');

module.exports = async (req, res, next) => {
  const key = req.get('x-api-key');
  const [rows] = await db.query('SELECT id FROM api_keys WHERE api_key = ?', [key || '']);
  if (!rows.length) return res.status(401).json({ error: 'invalid api key' });
  req.userId = rows[0].id;
  next();
};