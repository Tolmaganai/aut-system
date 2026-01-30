const router = require("express").Router();
const authGuard = require("../middlewares/authGuard");
const profileController = require("../controllers/profile.controller");

router.get("/profile", authGuard, profileController.getMyProfile);

module.exports = router;
