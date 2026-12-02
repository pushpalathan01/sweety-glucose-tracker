// config/db.js
const { Pool, types } = require("pg");
const dotenv = require("dotenv");

dotenv.config();

// return DATE columns as "YYYY-MM-DD" strings, not JS Date objects
types.setTypeParser(1082, (value) => value);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;