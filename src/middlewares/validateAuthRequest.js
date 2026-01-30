const pool = require("../config/postgres");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = (mode) => async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "email and password are required" }
      });
    }


    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "invalid email format" }
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "password must be at least 8 characters" }
      });
    }

    if (mode === "register") {
      const existing = await pool.query("SELECT 1 FROM users WHERE email=$1", [email.toLowerCase()]);
      if (existing.rowCount > 0) {
        return res.status(409).json({
          success: false,
          error: { code: "DUPLICATE_USER", message: "user already exists" }
        });
      }
    }

    req.body.email = email.toLowerCase().trim();
    next();
  } catch (err) {
    next(err);
  }
};
