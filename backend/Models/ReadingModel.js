// Models/ReadingModel.js
const pool = require("../config/db");

// camelCase aliases so the API matches the request body
const COLUMNS = `id, reading_date AS "readingDate", slot, value,
                 created_at AS "createdAt"`;

const SLOT_ORDER = `CASE slot WHEN 'morning' THEN 1 WHEN 'after_breakfast' THEN 2
                    WHEN 'after_lunch' THEN 3 ELSE 4 END`;

// readings on a date, ignoring one reading id (used when editing)
const countByDate = async (userId, date, excludeId = null) => {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS count FROM readings
     WHERE user_id = $1 AND reading_date = $2
     AND ($3::int IS NULL OR id <> $3)`,
    [userId, date, excludeId]
  );
  return rows[0].count;
};

const findBySlot = async (userId, date, slot, excludeId = null) => {
  const { rows } = await pool.query(
    `SELECT id FROM readings
     WHERE user_id = $1 AND reading_date = $2 AND slot = $3
     AND ($4::int IS NULL OR id <> $4)`,
    [userId, date, slot, excludeId]
  );
  return rows[0];
};

const create = async ({ userId, readingDate, slot, value }) => {
  const { rows } = await pool.query(
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4)
     RETURNING ${COLUMNS}`,
    [userId, readingDate, slot, value]
  );
  return rows[0];
};

const findAll = async (userId, limit, offset) => {
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM readings
     WHERE user_id = $1
     ORDER BY reading_date DESC, ${SLOT_ORDER}
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return rows;
};

const countAll = async (userId) => {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM readings WHERE user_id = $1",
    [userId]
  );
  return rows[0].count;
};

// scoped by user_id so nobody can touch another user's reading
const update = async (id, userId, { readingDate, slot, value }) => {
  const { rows } = await pool.query(
    `UPDATE readings
     SET reading_date = $1, slot = $2, value = $3, updated_at = NOW()
     WHERE id = $4 AND user_id = $5
     RETURNING ${COLUMNS}`,
    [readingDate, slot, value, id, userId]
  );
  return rows[0];
};

const remove = async (id, userId) => {
  const { rowCount } = await pool.query(
    "DELETE FROM readings WHERE id = $1 AND user_id = $2",
    [id, userId]
  );
  return rowCount > 0;
};

// highest, lowest, average (1 decimal) and count for a date range

module.exports = {
  countByDate,
  findBySlot,
  create,
  findAll,
  countAll,
  update,
  remove,
};