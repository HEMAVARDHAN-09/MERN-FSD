
const express = require("express");
const router = express.Router();

const userController = require("../controller/userController");

// Create User
router.post("/", userController.addUser);

// Get All Users
router.get("/", userController.getAllUsers);

// Get Single User
router.get("/:id", userController.getAUser);

// Update User
router.patch("/:id", userController.updateUser);

// Delete User
router.delete("/:id", userController.deleteUser);

module.exports = router;
