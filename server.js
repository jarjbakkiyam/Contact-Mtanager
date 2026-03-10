import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Routes import cheyyunnu
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contactRoutes.js';

// Configuration
dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("ConnectHub Backend is Running Successfully!");
});

// Port settings
const PORT = process.env.PORT || 5000;

// Database Connection & Server Start
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("Database Connection Error: ", err);
    });