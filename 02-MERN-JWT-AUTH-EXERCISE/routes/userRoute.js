
const express = require("express");

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controller/userController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all users - ADMIN only
router.get("/", protect, authorize("ADMIN"), getAllUsers);

// Get user by ID - USER (own profile) or ADMIN
router.get("/:id", protect, getUserById);

// Update user - USER (own profile) or ADMIN
router.patch("/:id", protect, updateUser);

// Delete user - ADMIN only
router.delete("/:id", protect, authorize("ADMIN"), deleteUser);

module.exports = router;
