
const {
    registerUser,
    loginUser
} = require("../service/authServices");

// Register
const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            message: "User registered successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

// Login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const { user, token } = await loginUser(email, password);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login successful",
            user
        });
    } catch (error) {
        next(error);
    }
};

// Logout
const logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.status(200).json({
        message: "Logged out successfully"
    });
};

// Get current logged-in user
const getMe = (req, res) => {
    res.status(200).json({
        user: req.user
    });
};

module.exports = {
    register,
    login,
    logout,
    getMe
};
