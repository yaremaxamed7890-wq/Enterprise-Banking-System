/**
 * Enterprise Banking REST API Server
 */
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const dotenv = require('dotenv');
const db = require('./config/database');

// Load configurations
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Setup Middlewares
app.use(cors({
  origin: true, // Allow all origins for development testing
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Session Management for token or audit track fallbacks
app.use(session({
  secret: process.env.SESSION_SECRET || 'banking_session_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 8 * 60 * 60 * 1000 } // 8 hours matching JWT
}));

// Initialize Oracle Connection Pool and Start Server
async function startServer() {
  try {
    await db.initialize();
    
    // Import Routes
    const authRoutes = require('./routes/authRoutes');
    const customerRoutes = require('./routes/customerRoutes');
    const accountRoutes = require('./routes/accountRoutes');
    const transactionRoutes = require('./routes/transactionRoutes');
    const loanRoutes = require('./routes/loanRoutes');
    const reportRoutes = require('./routes/reportRoutes');

    // Mount Routes
    app.get('/api/status', (req, res) => {
      res.json({ success: true, message: 'Banking Server is up and connected to Oracle Database.' });
    });

    app.use('/api/auth', authRoutes);
    app.use('/api/customers', customerRoutes);
    app.use('/api/accounts', accountRoutes);
    
    // Mount transaction operations on /api/accounts (deposit, withdraw, transfer)
    app.use('/api/accounts', transactionRoutes);
    
    // Mount transaction history lookups on /api
    app.use('/api', transactionRoutes);
    
    // Mount loan requests on /api/loans
    app.use('/api/loans', loanRoutes);
    
    // Mount payment operations on /api/payments (pay)
    app.use('/api/payments', loanRoutes);
    
    // Mount reports compilation on /api/reports
    app.use('/api/reports', reportRoutes);



    // Global 404 Route
    app.use((req, res, next) => {
      res.status(404).json({ success: false, message: `API Endpoint not found: ${req.method} ${req.url}` });
    });

    // Global Error Handler
    app.use((err, req, res, next) => {
      console.error('Unhandled Server Error:', err.message, err.stack);
      res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Database/Server Error.'
      });
    });

    app.listen(PORT, () => {
      console.log(`Enterprise Banking REST API Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Database connection failed. Exiting Server...', err.message);
    process.exit(1);
  }
}

// Graceful shutdown hooks
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received. Closing database pool...');
  await db.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT signal received. Closing database pool...');
  await db.close();
  process.exit(0);
});

startServer();
