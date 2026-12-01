const allowedOrigins = [
    process.env.CLIENT_URL
];

if (process.env.NODE_ENV !== "production") {
    allowedOrigins.push(
        "http://localhost:5173",
        "http://localhost:4173"
    );
}

const corsOptions = {

    origin: (origin, callback) => {

        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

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