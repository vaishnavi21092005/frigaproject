const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Test API
app.get("/", (req, res) => {
    res.json({
        message: "JobTrack API is running successfully"
    });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.use(
    "/api/applications",
    require("./routes/applicationRoutes")
);

// Error handling
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});