require("dotenv").config();
const bcrypt = require("bcrypt");
const pool = require("../config/db");

const slots = ["morning", "after_breakfast", "after_lunch", "after_dinner"];

const seed = async () => {
  try {
    // clear old demo data so the script can be run again safely
    await pool.query("DELETE FROM users WHERE email = $1", ["demo@sweety.com"]);

    const hash = await bcrypt.hash("Demo@1234", 10);
    const { rows } = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id",
      ["Demo User", "demo@sweety.com", hash]
    );
    const userId = rows[0].id;

    // readings for the last 45 days, so both the monthly and month-to-date reports have data
    for (let d = 1; d <= 45; d++) {
      const date = new Date();
      date.setDate(date.getDate() - d);
      const dateStr = date.toISOString().split("T")[0];

      for (const slot of slots) {
        const value = 80 + Math.floor(Math.random() * 120); // 80 to 199
        await pool.query(
          "INSERT INTO readings (user_id, reading_date, slot, value) VALUES ($1, $2, $3, $4)",
          [userId, dateStr, slot, value]
        );
      }
    }
    console.log("Seed complete. Login: demo@sweety.com / Demo@1234");
  } catch (err) {
    console.error("Seed failed:", err);
  } finally {
    await pool.end();
  }
};

seed();