import express from 'express';
import cors from 'cors';
import { env, corsOptions } from './config';
import routes from './routes';
import { errorMiddleware, notFoundMiddleware } from './middlewares';

// Create Express app
const app = express();

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'Takreeb Backend API',
        version: '1.0.0',
        description: 'Backend API for Takreeb Arabic Learning App',
        endpoints: {
            health: '/api/health',
            auth: '/api/auth',
            admin: '/api/admin',
            learning: '/api/learning',
        },
    });
});

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// Start server
const PORT = env.PORT;

app.listen(PORT, () => {
    console.log('');
    console.log('╔══════════════════════════════════════════╗');
    console.log('║     🚀 TAKREEB BACKEND SERVER            ║');
    console.log('╠══════════════════════════════════════════╣');
    console.log(`║  Environment: ${env.NODE_ENV.padEnd(25)}║`);
    console.log(`║  Port: ${String(PORT).padEnd(32)}║`);
    console.log(`║  URL: http://localhost:${PORT}             ║`);
    console.log('╠══════════════════════════════════════════╣');
    console.log('║  API Endpoints:                          ║');
    console.log('║  • GET  /api/health                      ║');
    console.log('║  • POST /api/auth/login                  ║');
    console.log('║  • POST /api/auth/register               ║');
    console.log('║  • GET  /api/admin/materials             ║');
    console.log('║  • GET  /api/admin/users                 ║');
    console.log('║  • GET  /api/admin/stats                 ║');
    console.log('║  • GET  /api/learning/materials          ║');
    console.log('╚══════════════════════════════════════════╝');
    console.log('');
});

export default app;
