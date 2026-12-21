const db = require('../db');
const { isSafe, cleanBody , buildQuery ,tbl} = require('../utils/schema');

exports.list = async (req, res) => {
  const { resource } = req.params;
  if (!isSafe(resource)) return res.status(400).json({ error: 'bad name' });
  const table = tbl(req , resource);
  const page = Math.max(+req.query.page || 1, 1);
  const limit = Math.min(+req.query.limit || 10, 100);

  try {
    const [info] = await db.query(`SHOW COLUMNS FROM \`${table}\``);
    const { clause, countClause, params } = buildQuery(req.query, info.map(c => c.Field));

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM \`${table}\`${countClause}`, params
    );
    const [data] = await db.query(
      `SELECT * FROM \`${table}\`${clause} LIMIT ? OFFSET ?`,
      [...params, limit, (page - 1) * limit]
    );
    res.json({ page, limit, total, data });
  } catch {
    res.status(404).json({ error: 'resource not found' });
  }
};

exports.getOne = async (req, res) => {
  const { resource, id } = req.params;
  if (!isSafe(resource)) return res.status(400).json({ error: 'bad name' });
  const table = tbl(req , resource);
  try {
    const [rows] = await db.query(`SELECT * FROM \`${table}\` WHERE id = ?`, [id]);
    if (!rows.length) return res.status(404).json({ error: 'not found' });
    res.json(rows[0]);
  } catch {
    res.status(404).json({ error: 'resource not found' });
  }
};

exports.add = async (req, res) => {
  const data = cleanBody(req.body);
  const { resource } = req.params;
  if (!isSafe(resource) || !Object.keys(data).length)
    return res.status(400).json({ error: 'bad request' });
  const table = tbl(req , resource);

  try {
    const [r] = await db.query(`INSERT INTO \`${table}\` SET ?`, [data]);
    res.status(201).json({ id: r.insertId, ...data });
  } catch {
    res.status(400).json({ error: 'invalid resource or fields' });
  }
};

exports.update = async (req, res) => {
  const data = cleanBody(req.body);
  const { resource, id } = req.params;
  if (!isSafe(resource) || !Object.keys(data).length)
    return res.status(400).json({ error: 'bad request' });
  const table = tbl(req , resource);

  try {
    const [r] = await db.query(`UPDATE \`${table}\` SET ? WHERE id = ?`, [data, id]);
    if (!r.affectedRows) return res.status(404).json({ error: 'not found' });
    res.json({ id: +id, ...data });
  } catch {
    res.status(400).json({ error: 'invalid resource or fields' });
  }
};

exports.remove = async (req, res) => {
  const { resource, id } = req.params;
  if (!isSafe(resource)) return res.status(400).json({ error: 'bad name' });
  const table = tbl(req , resource);

  try {
    const [r] = await db.query(`DELETE FROM \`${table}\` WHERE id = ?`, [id]);
    if (!r.affectedRows) return res.status(404).json({ error: 'not found' });
    res.json({ deleted: +id });
  } catch {
    res.status(404).json({ error: 'resource not found' });
  }
};