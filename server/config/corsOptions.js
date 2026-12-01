const allowedOrigins = [
    process.env.CLIENT_URL
]
    .filter(Boolean)
    .map((url) => url.trim().replace(/\/+$/, ""));

if (process.env.NODE_ENV !== "production") {
    allowedOrigins.push(
        "http://localhost:5173",
        "http://localhost:4173"
    );
}

// Debug production CORS configuration
console.log("CORS Allowed Origins:", allowedOrigins);

const corsOptions = {

    origin: (origin, callback) => {

        console.log("Incoming Origin:", origin);

        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.warn("Blocked CORS Origin:", origin);

        const error = new Error("Origin not allowed by CORS");
        error.code = "CORS_NOT_ALLOWED";

        return callback(error);
    },

    methods: [
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ],

    optionsSuccessStatus: 204

};

module.exports = corsOptions;