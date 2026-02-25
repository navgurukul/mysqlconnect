const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000'];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json());

// Read CA certificate
const caCertPath = path.join(__dirname, process.env.CA_CERT || 'ca.pem');
let sslConfig = { rejectUnauthorized: false };

if (fs.existsSync(caCertPath)) {
  sslConfig = {
    ca: fs.readFileSync(caCertPath),
    rejectUnauthorized: false  // Allow self-signed certificates
  };
  console.log('Using CA certificate from:', caCertPath);
} else {
  console.warn('CA certificate not found at:', caCertPath);
  console.warn('Proceeding with SSL but allowing self-signed certificates');
}

// MySQL connection configuration
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: sslConfig
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Test connection endpoint
app.get('/api/test-connection', (req, res) => {
  pool.query('SELECT 1 + 1 AS result', (error, results) => {
    if (error) {
      console.error('Connection error:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to connect to database',
        error: error.message
      });
    }
    
    res.json({
      success: true,
      message: 'Successfully connected to MySQL database!',
      result: results[0]
    });
  });
});

// Get database info
app.get('/api/database-info', (req, res) => {
  pool.query('SELECT DATABASE() as database_name, VERSION() as version', (error, results) => {
    if (error) {
      console.error('Query error:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch database info',
        error: error.message
      });
    }
    
    res.json({
      success: true,
      data: results[0]
    });
  });
});

// Get tables list
app.get('/api/tables', (req, res) => {
  pool.query('SHOW TABLES', (error, results) => {
    if (error) {
      console.error('Query error:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch tables',
        error: error.message
      });
    }
    
    res.json({
      success: true,
      tables: results
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Database Host: ${process.env.DB_HOST}`);
  console.log(`Database Name: ${process.env.DB_NAME}`);
});
