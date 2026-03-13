const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');

dotenv.config();

const app = express();

// Connect database once at startup
connectDB();

// Register Bills model
const Bill = require('./models/Bill');
const Expense = require('./models/Expense');
const { db } = require('./config/db');
db.Bills = Bill;
db.Expenses = Expense;

// CORS (must be before routes)
app.use(cors({
    origin: [
        'http://localhost:4200',
        'https://warm-pasca-78bc86.netlify.app',
        process.env.NETLIFY_FRONTEND_URL,
        process.env.VERCEL_FRONTEND_URL,
        /\.vercel\.app$/ // Allow all Vercel subdomains
    ].filter(Boolean),
    credentials: true
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Normalize bodies for serverless environments where payload may arrive as a string
app.use((req, res, next) => {
    if (typeof req.body === 'string') {
        try {
            req.body = JSON.parse(req.body);
        } catch (err) {
            // Leave body as-is if it is not valid JSON
        }
    } else if (req.body && typeof req.body.body === 'string') {
        try {
            req.body = JSON.parse(req.body.body);
        } catch (err) {
            // Leave body as-is if nested body is not valid JSON
        }
    }
    next();
});

// Simple request logging
app.use((req, res, next) => {
    console.log('-------- REQUEST --------');
    console.log('Method:', req.method);
    console.log('URL:', req.originalUrl);
    console.log('Body:', req.body);
    console.log('-------------------------');
    next();
});

// API routes
const apiPrefix = '/api';

app.get(`${apiPrefix}/ping`, (req, res) => {
    res.json({
        status: 'API is running',
        environment: process.env.NODE_ENV
    });
});

app.use(`${apiPrefix}/auth`, require('./routes/auth'));
app.use(`${apiPrefix}/rooms`, require('./routes/rooms'));
app.use(`${apiPrefix}/payments`, require('./routes/payments'));
app.use(`${apiPrefix}/food`, require('./routes/food'));
app.use(`${apiPrefix}/notices`, require('./routes/notices'));
app.use(`${apiPrefix}/alerts`, require('./routes/alerts'));
app.use(`${apiPrefix}/inquiries`, require('./routes/inquiries'));
app.use(`${apiPrefix}/complaints`, require('./routes/complaints'));
app.use(`${apiPrefix}/upload`, require('./routes/uploads'));
app.use(`${apiPrefix}/qr`, require('./routes/qr'));
app.use(`${apiPrefix}/bills`, require('./routes/bills'));
app.use(`${apiPrefix}/expenses`, require('./routes/expenses'));
app.use(`${apiPrefix}/birthdays`, require('./routes/birthdays'));
app.use(`${apiPrefix}/public`, require('./routes/public'));

// Serve uploads statically
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
