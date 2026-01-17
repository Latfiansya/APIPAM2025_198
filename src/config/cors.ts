import cors from 'cors';

export const corsOptions: cors.CorsOptions = {
    origin: '*', // Allow all origins in development. Restrict in production.
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};
