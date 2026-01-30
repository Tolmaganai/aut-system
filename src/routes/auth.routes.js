const router = require("express").Router();
const { register, login } = require("../controllers/auth.controller");
const validateAuthRequest = require("../middlewares/validateAuthRequest");

router.post("/register", validateAuthRequest("register"), register);
router.post("/login", validateAuthRequest("login"), login);

module.exports = router;
