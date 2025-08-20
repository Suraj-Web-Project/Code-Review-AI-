const express = require("express");
const aiRoutes = require("./routes/ai.routes.js");
const cors = require("cors");
const app = express();

app.use(cors());                     // Enable CORS

app.use(express.json());           // Middleware to parse JSON bodies

app.get("/", (req, res) => {
  res.send("hello world");
});

app.use("/ai", aiRoutes);

module.exports = app;
