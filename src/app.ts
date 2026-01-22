// import express from 'express';
// import cors from 'cors';
// import authRoutes from './routes/auth.routes';
// import taskRoutes from './routes/task.routes';
// import { errorHandler } from './middleware/error.middleware';

// const app = express();

// // CORS Configuration - MUST be first
// const corsOptions = {
//   origin: ['http://localhost:3000',
//   'https://task-management-system-frontend-ecru-xi.vercel.app'
//   ],
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
//   exposedHeaders: ['Content-Type', 'Authorization'],
//   optionsSuccessStatus: 200
// };

// app.use(cors(corsOptions));


// // Body parsing middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Add request logging for debugging
// app.use((req, _res, next) => {
//   console.log(`${req.method} ${req.path}`);
//   next();
// });


// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/tasks', taskRoutes);

// // Health check
// app.get('/api/health', (_req, res) => {
//   res.json({ status: 'OK', timestamp: new Date().toISOString() });
// });

// // 404 handler
// app.use((_req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// // Error handling middleware (must be last)
// app.use(errorHandler);

// export default app;



import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser'; // ✅ ADD THIS
import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';
import { errorHandler } from './middleware/error.middleware';

const app = express();

// ✅ CORS — MUST stay first
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'https://task-management-system-frontend-ecru-xi.vercel.app'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// ✅ ADD THIS RIGHT HERE
app.use(cookieParser());

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler (LAST)
app.use(errorHandler);

export default app;
