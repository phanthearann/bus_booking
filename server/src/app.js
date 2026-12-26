const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors(), express.json());

app.get("/api/health", async (req, res) => {
  await mongoose.connection.db.admin().ping();
  res.json({ ok: true });
});
app.use("/api/auth", authRoutes);

module.exports = app;
