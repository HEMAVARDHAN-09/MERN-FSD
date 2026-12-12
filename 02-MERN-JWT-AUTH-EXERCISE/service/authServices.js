
const User = require("../model/userSchema");
const generateToken = require("../utils/generateToken");

// Register a new user
const registerUser = async (userData) => {
    const { name, email, password, age } = userData;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email already exists");
        error.statusCode = 409;
        throw error;
    }

    const user = await User.create({
        name,
        email,
        password,
        age,
        role: "USER"
    });

    return user;
};

// Login user
const loginUser = async (email, password) => {
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        const error = new Error("User not found with this email");
        error.statusCode = 404;
        throw error;
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        const error = new Error("Incorrect password");
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user._id);

    return { user, token };
};

module.exports = {
    registerUser,
    loginUser
};
