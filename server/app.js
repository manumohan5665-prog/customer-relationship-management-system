const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");

dotenv.config();

const connectDB = require("./config/db");
const corsOptions = require("./config/corsOptions");

const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");

const {
    notFound,
    errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

// Trust the reverse proxy in production
if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors(corsOptions));

// Parse JSON request bodies
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);

// Health check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CRM API is running!"
    });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 5000;

const startServer = async () => {

    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });

};

startServer();