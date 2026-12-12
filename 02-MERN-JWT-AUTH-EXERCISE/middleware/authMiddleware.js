
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

// Protect routes
const protect = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Not authorized, please login"
            });
        }

        let decoded;

        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    message: "Token expired, please login again"
                });
            }

            return res.status(401).json({
                message: "Invalid token"
            });
        }

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "User no longer exists"
            });
        }

        req.user = user;
        next();

    } catch (error) {
        next(error);
    }
};

// Check user role
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied: ADMIN role required"
            });
        }

        next();
    };
};

module.exports = {
    protect,
    authorize
};
