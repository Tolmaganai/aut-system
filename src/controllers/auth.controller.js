const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/postgres");
const Profile = require("../models/profile.model");

async function register(req, res, next) {
  try {
    const { email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      "INSERT INTO users(email, password_hash) VALUES($1,$2) RETURNING id, email, created_at",
      [email, passwordHash]
    );

    const user = result.rows[0];

    await Profile.create({
      userId: user.id,
      fullName: "",
      bio: `Welcome, ${user.email}!`
    });

    return res.status(201).json({
      success: true,
      data: { user: { id: user.id, email: user.email, createdAt: user.created_at } }
    });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        success: false,
        error: { code: "DUPLICATE_USER", message: "user already exists" }
      });
    }
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const result = await pool.query("SELECT id, email, password_hash FROM users WHERE email=$1", [email]);

    if (result.rowCount === 0) {
      return res.status(401).json({
        success: false,
        error: { code: "AUTH_FAILED", message: "invalid credentials" }
      });
    }

    const user = result.rows[0];

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({
        success: false,
        error: { code: "AUTH_FAILED", message: "invalid credentials" }
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      success: true,
      data: { token }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
