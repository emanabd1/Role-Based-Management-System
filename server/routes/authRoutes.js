const express = require("express");

const {
  signup,
  login,
  logout
} = require("../controllers/authController");

const {
  validateSignup,
  validateLogin
} = require("../middleware/validationMiddleware");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", validateSignup, signup);

router.post("/login", validateLogin, login);

router.post("/logout", protect, logout);

module.exports = router;