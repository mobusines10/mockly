const { faker } = require('@faker-js/faker');

const TYPES = {
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  number: () => faker.number.int({ min: 1, max: 100 }),
  text: () => faker.lorem.sentence(),
};

const SQL = {
  number: 'INT',
  name: 'VARCHAR(255)',
  email: 'VARCHAR(255)',
  text: 'TEXT',
};

const isSafe = s => typeof s === 'string' && /^\w+$/.test(s);

const cleanBody = body =>
  Object.fromEntries(Object.entries(body || {}).filter(([k]) => isSafe(k) && k !== 'id'));

const buildQuery = (query, cols) => {
  const where = [], params = [];
  for (const [k, v] of Object.entries(query)) {
    if (cols.includes(k)) { where.push(`\`${k}\` = ?`); params.push(v); }
  }
  const sort = cols.includes(query.sort) ? query.sort : 'id';
  const order = query.order === 'desc' ? 'DESC' : 'ASC';
  return {
    clause: (where.length ?  `WHERE ${where.join(' AND ')}` : '') +  `ORDER BY \`${sort}\` ${order}`,
    countClause: where.length ?  `WHERE ${where.join(' AND ')}` : '',
    params,
  };
};

const tbl=(req , name)=>`u${req.userId}_${name}`;
module.exports = { TYPES, SQL, isSafe, cleanBody , buildQuery ,tbl};