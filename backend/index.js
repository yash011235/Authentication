const express = require('express');
const cors = require('cors');
const corsOptions = require('./config/corsOptions');
require('dotenv').config();
const connectDB = require('./models/db');
const AuthRouter = require('./Routes/AuthRouter'); // your auth routes

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(cors(corsOptions));

// Routes
app.use('/auth', AuthRouter);

// Test route
app.get('/ping', (req, res) => res.send("PONG"));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
