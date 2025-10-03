const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoute'); // Import student routes
const router = express.Router();
const Student = require('./models/Students');  // Import the Student model

dotenv.config(); // Load environment variables from .env file
const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies

// Connect to MongoDB
connectDB();    
// Define routes
app.use('/students', studentRoutes); // Use student routes for /api/students endpoint
//default route(home route)
app.get('/', (req, res) => {
    res.send('API is running...')
    });

    // Start the server
const PORT = process.env.PORT || 5000;  
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`); 
});


