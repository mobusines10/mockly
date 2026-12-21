const db = require('../db');
const { TYPES, SQL, isSafe ,tbl } = require('../utils/schema');

exports.create = async (req, res) => {
  const { name, fields, count = 10 } = req.body;
  if (!isSafe(name) || !fields) return res.status(400).json({ error: 'bad name' });
  const table = tbl(req,name);

  const cols = Object.keys(fields);
  if (!cols.every(c => isSafe(c) && SQL[fields[c]]))
    return res.status(400).json({ error: 'bad fields' });

  await db.query(
    `CREATE TABLE \`${table}\` (id INT AUTO_INCREMENT PRIMARY KEY, ${cols
      .map(c => `\`${c}\` ${SQL[fields[c]]}`)
      .join(', ')})`
  );

  const rows = Array.from({ length: count }, () => cols.map(c => TYPES[fields[c]]()));
  await db.query(
    `INSERT INTO \`${table}\` (${cols.map(c => `\`${c}\``).join(',')}) VALUES ?`,
    [rows]
  );
  res.status(201).json({ created: name, rows: count });
};