
const errorMiddleware = (err, req, res, next) => {

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(
            (item) => item.message
        );

        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }

    // Duplicate email errors
    if (err.code === 11000) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error"
            : err.message
    });
};

module.exports = errorMiddleware;
