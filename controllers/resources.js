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
exports.reset = async (req, res) => {
  const { resource } = req.params;
  if (!isSafe(resource)) return res.status(400).json({ error: 'bad name' });
  const table = tbl(req, resource);
  const count = Math.min(+req.query.count || 10, 1000);

  try {
    const [info] = await db.query(`SHOW COLUMNS FROM \`${table}\``);
    const cols = info.filter(c => c.Field !== 'id');
    const gen = c => {
      if (c.Type.startsWith('int')) return TYPES.number();
      if (c.Type.startsWith('text')) return TYPES.text();
      return c.Field.includes('mail') ? TYPES.email() : TYPES.name();
    };

    await db.query(`TRUNCATE TABLE \`${table}\``);
    const rows = Array.from({ length: count }, () => cols.map(gen));
    await db.query(
      `INSERT INTO \`${table}\` (${cols.map(c => `\`${c.Field}\``).join(',')}) VALUES ?`,
      [rows]
    );
    res.json({ reset: resource, rows: count });
  } catch {
    res.status(404).json({ error: 'resource not found' });
  }
};