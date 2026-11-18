import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import messageRoutes from './routes/messageRoutes.js';
import { checkDbHealth } from './controllers/messageController.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Root Status Endpoint (matches original ASP.NET API specification)
app.get('/', (req, res) => {
  res.status(200).json({
    application: 'ChatApp API',
    status: 'Running',
    stack: 'MERN',
    endpoints: {
      messages: '/api/messages',
      dbHealth: '/health/database',
    },
  });
});

// Database Health Check (both /health/database and /api/health/database supported)
app.get('/health/database', checkDbHealth);
app.get('/api/health/database', checkDbHealth);

// General Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Healthy', uptime: process.uptime() });
});

// API Routes
app.use('/api', messageRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;

