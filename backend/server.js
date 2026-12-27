import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Welcome API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to VentureLens API"
    });
});

// Health Check API
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        service: "VentureLens",
        message: "Server is healthy"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});