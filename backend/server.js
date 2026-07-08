const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.set('bufferCommands', false);
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
  serverSelectionTimeoutMS: 3000,
})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB unavailable. File storage fallback is active:', err.message));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/about', require('./routes/about'));
app.use('/api/experience', require('./routes/experience'));
app.use('/api/portfolio', require('./routes/portfolio'));
app.use('/api/home', require('./routes/home'));
app.use('/api/contact', require('./routes/contact'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Backend API is running!' });
});

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
