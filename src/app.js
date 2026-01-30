const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const authRoutes = require("./routes/auth.routes");
app.use(authRoutes);

const profileRoutes = require("./routes/profile.routes");
app.use(profileRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Server works!" });
});

module.exports = app;
