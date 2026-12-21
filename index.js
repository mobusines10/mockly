require('dotenv').config();
const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

db.query(
  'CREATE TABLE IF NOT EXISTS api_keys (id INT AUTO_INCREMENT PRIMARY KEY, api_key VARCHAR(64) UNIQUE)'
);
app.post('/register', require('./controllers/auth').register);

app.get('/health', async (req, res) => {
  const [rows] = await db.query('SELECT 1 AS ok');
  res.json({ status: 'up', db: rows[0].ok === 1 });
});

app.use(require('./routes/resources'));

app.listen(process.env.PORT, () =>
  console.log(`Running on ${process.env.PORT}`)
);