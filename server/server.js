const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const eventRoutes = require("./routes/eventRoutes");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("🚀 College Event Management API is Running...");
});
app.use("/api/events", eventRoutes);

app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
});