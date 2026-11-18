import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

const server = app.listen(PORT, () => {
  console.log(`[ChatApp API] Server listening on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`[ChatApp API] Health Check: http://localhost:${PORT}/health/database`);
  console.log(`[ChatApp API] Messages Endpoint: http://localhost:${PORT}/api/messages`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n[ChatApp API ERROR] Port ${PORT} is already in use!`);
    console.error(`Possible solutions:`);
    console.error(`  1. Kill the process occupying port ${PORT}:`);
    console.error(`     Stop-Process -Id (Get-NetTCPConnection -LocalPort ${PORT}).OwningProcess -Force`);
    console.error(`  2. Or change PORT in backend/.env (e.g. PORT=5000)`);
    process.exit(1);
  } else {
    console.error('[ChatApp API ERROR]', err);
    process.exit(1);
  }
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('[ChatApp API] SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('[ChatApp API] Process terminated.');
  });
});

