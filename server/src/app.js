const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors(), express.json());
app.get("/api/health", async (req, res) => {
  await mongoose.connection.db.admin().ping();
  res.json({ ok: true });
});
app.use("/api/auth", require("./routes/authRoutes"));
for (const name of ["bus", "schedule", "booking", "staff"]) {
  app.use("/api", require(`./routes/${name}Routes`));
}
app.use((err, req, res, next) => {
  if (err.code === 11000)
    return res.status(409).json({ message: "Already exists or seat taken" });
  if (["ValidationError", "CastError"].includes(err.name))
    return res.status(400).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Server error" });
});
module.exports = app;
