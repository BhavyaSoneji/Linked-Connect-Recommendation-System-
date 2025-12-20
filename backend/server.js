import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import process from 'process';

// Import routes
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import recommendRoutes from './routes/recommendRoutes.js';

// Load environment variables
dotenv.config();

// Debug: Check if MONGO_URI is loaded
if (!process.env.MONGO_URI) {
  console.error('❌ ERROR: MONGO_URI not found in environment variables!');
  console.error('Please check your .env file exists and contains MONGO_URI');
  process.exit(1);
}

// Connect to database
connectDB();

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - CORS configuration
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'https://bhavyasoneji.github.io',
      'https://bhavyasoneji.github.io/Linked-Connect-Recommendation-System',
      'http://localhost:5173',
      'http://localhost:5000'
    ];
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['Content-Length', 'X-Request-Id'],
  maxAge: 86400, // 24 hours
  preflightContinue: false,
  optionsSuccessStatus: 204
}));

// Handle preflight requests explicitly
app.options('*', cors());

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/recommend', recommendRoutes);

// Root route
app.get('/', (req, res) => {
  res.send({
  "message": "API is running",
  "database": "Successfully connected with database",
  "status": "ok"
});
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});