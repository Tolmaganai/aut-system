require("dotenv").config();
const app = require("./app");

const pool = require("./config/postgres");
const connectMongo = require("./config/mongo");

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await pool.query("SELECT 1");
    console.log("PostgreSQL connected");

    await connectMongo();

    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  } catch (err) {
    console.log("Startup error:", err.message);
  }
}

start();
