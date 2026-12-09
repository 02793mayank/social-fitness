
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();
const path = require("path");

const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/auth.routes");
const friendRoutes = require("./src/routes/friend.routes");
const exerciseRoutes = require("./src/routes/exercise.routes");
const templateRoutes = require("./src/routes/template.routes");

const app = express();

// Middlewares
app.use(helmet({
    crossOriginResourcePolicy: {
        policy: "cross-origin"
    }
})
);

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());
const PORT = process.env.PORT || 5000;

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Social Fitness API is running"
    });
});

// Auth routes
app.use("/api/auth", authRoutes);

// friend routes
app.use("/api/friends", friendRoutes);

// static video
app.use("/exercise-videos", express.static(path.join(__dirname, "data/exercises/videos")));
// exercise routes
app.use("/api/exercises", exerciseRoutes);
// template routes
app.use("/api/templates", templateRoutes);
// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
