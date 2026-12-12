
const User = require("../model/userSchema");
const bcrypt = require("bcryptjs");

const validatePassword = (password) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
};

// Add User
const addUser = async (data) => {

    if (!data.name || !data.email || !data.password || data.age === undefined) {
        const error = new Error("All required fields must be provided");
        error.statusCode = 400;
        throw error;
    }

    if (!validatePassword(data.password)) {
        const error = new Error("Password must contain 8 characters, uppercase, lowercase and special character");
        error.statusCode = 400;
        throw error;
    }

    if (data.age < 18) {
        const error = new Error("Age must be 18 or above");
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        ...data,
        email: data.email.toLowerCase(),
        password: hashedPassword
    });

    return user;
};

// Get All Users
const getAllUsers = async () => {
    return await User.find().select("-password");
};

// Get Single User
const getAUser = async (id) => {
    return await User.findById(id).select("-password");
};

// Update User
const updateUser = async (id, data) => {

    if (Object.keys(data).length === 0) {
        const error = new Error("Request body cannot be empty");
        error.statusCode = 400;
        throw error;
    }

    if (data.password) {
        if (!validatePassword(data.password)) {
            const error = new Error("Invalid password");
            error.statusCode = 400;
            throw error;
        }

        data.password = await bcrypt.hash(data.password, 10);
    }

    const user = await User.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    }).select("-password");

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Delete User
const deleteUser = async (id) => {
    const user = await User.findByIdAndDelete(id);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
};
