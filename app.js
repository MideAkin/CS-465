const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve everything inside /public
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Quick test route
app.get("/test", (req, res) => {
  res.send("OK - server is responding");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});