import 'dotenv/config';

export const port = process.env.PORT || 4444;
export const mongoDbUrl = process.env.MONGO_DB_URL;
export const corsOptions = {
    // origin should have frontend's port number
    origin: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : [],
    methods: process.env.CORS_METHODS,
    allowedHeaders: process.env.CORS_ALLOWED_HEADERS ? process.env.CORS_ALLOWED_HEADERS.split(',') : []
};
