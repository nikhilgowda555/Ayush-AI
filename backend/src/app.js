const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const chatRoutes = require('./routes/chatRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/chat', chatRoutes);
app.use('/api/doctor', doctorRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
