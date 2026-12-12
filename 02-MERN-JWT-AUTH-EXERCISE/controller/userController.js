
const User = require("../model/userSchema");

// Get all users (ADMIN only)
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find();

        res.status(200).json({
            message: "Users fetched successfully",
            users
        });
    } catch (error) {
        next(error);
    }
};

// Get user by ID
const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        if (req.user.role !== "ADMIN" && req.user._id.toString() !== id) {
            return res.status(403).json({
                message: "Access denied: you can only access your own profile"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};

// Update user
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        if (req.user.role !== "ADMIN" && req.user._id.toString() !== id) {
            return res.status(403).json({
                message: "Access denied: you can only access your own profile"
            });
        }

        const allowedFields = ["name", "email", "age", "password"];
        const updates = {};

        if (req.user.role !== "ADMIN" && Object.hasOwn(req.body, "role")) {
            return res.status(403).json({
                message: "Only ADMIN can change a role"
            });
        }

        if (req.user.role === "ADMIN" && Object.hasOwn(req.body, "role")) {
            updates.role = req.body.role;
        }

        for (const field of allowedFields) {
            if (Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No fields provided to update"
            });
        }

        const user = await User.findById(id).select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        Object.assign(user, updates);
        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

// Delete user (ADMIN only)
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
