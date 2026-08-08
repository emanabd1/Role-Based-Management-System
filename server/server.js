const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows our server to accept JSON data from requests

// Test route to make sure server works
app.get('/', (req, res) => {
    res.json({ message: "Management System API is running..." });
});

// Define port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});