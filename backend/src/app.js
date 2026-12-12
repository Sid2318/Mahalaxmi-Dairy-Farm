const path = require("path");
const express = require("express");
const cors = require("cors");
const quotationRoutes = require("./routes/quotationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api", quotationRoutes);

// Serve the React frontend (no build step; React via CDN)
const clientDir = path.join(__dirname, "..", "..", "frontend", "public");
app.use(express.static(clientDir));
app.get("*", (req, res) => res.sendFile(path.join(clientDir, "index.html")));

module.exports = app;
