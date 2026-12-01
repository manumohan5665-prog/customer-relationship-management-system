// Handle undefined API routes
const notFound = (req, res, next) => {
    return res.status(404).json({
        success: false,
        message: "Route not found"
    });
};


const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    console.error("Server Error:", err.message);

    let statusCode = 500;
    let message = "Internal server error";

    if (err.code === "CORS_NOT_ALLOWED") {

        statusCode = 403;
        message = "Origin not allowed by CORS";
    }

    // Invalid JSON request body
    if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    // Mongoose validation error
    else if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation failed";
    }

    // Invalid MongoDB ID
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // Duplicate database entry
    else if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate record already exists";
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = { notFound, errorHandler };