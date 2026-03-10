const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API routes
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

// 404
app.use((req, res) => res.status(404).json({ success: false, message: 'Not Found' }));

// error handler (centralized)
app.use(errorHandler);

module.exports = app;
