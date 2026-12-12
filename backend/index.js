const path = require("path");
const express = require("express");
const cors = require("cors");
const { company, categories } = require("./data");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// --- API ---
app.get("/api/quotation", (req, res) => {
  res.json({ company, categories, updatedAt: new Date().toISOString() });
});
app.get("/api/health", (req, res) => res.json({ ok: true }));

// --- Serve the React frontend (no build step; React via CDN) ---
const clientDir = path.join(__dirname, "..", "frontend", "public");
app.use(express.static(clientDir));
app.get("*", (req, res) => res.sendFile(path.join(clientDir, "index.html")));

app.listen(PORT, () => {
  console.log(`Mahalaxmi quotation site running on http://localhost:${PORT}`);
});
