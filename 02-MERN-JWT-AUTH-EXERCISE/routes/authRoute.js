
const express = require("express");

const {
    register,
    login,
    logout,
    getMe
} = require("../controller/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Logout
router.post("/logout", protect, logout);

// Current logged-in user
router.get("/me", protect, getMe);

module.exports = router;
