const router = require("express").Router();
const authGuard = require("../middlewares/authGuard");
const Profile = require("../models/profile.model");
const pool = require("../config/postgres");

router.get("/profile", authGuard, async (req, res, next) => {
  try {
    const { userId } = req.user;

    const pg = await pool.query("SELECT id, email, created_at FROM users WHERE id=$1", [userId]);
    if (pg.rowCount === 0) {
      return res.status(404).json({
        success: false,
        error: { code: "NOT_FOUND", message: "user not found" }
      });
    }

    const profile = await Profile.findOne({ userId }).lean();

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: pg.rows[0].id,
          email: pg.rows[0].email,
          createdAt: pg.rows[0].created_at
        },
        profile
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
