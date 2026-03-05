const express = require("express");
const app = express();

// Middleware
function addUser(req, res, next) {
  req.user = "Guest";
  next();
}

// Root route
app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1>");
});

// Welcome route
app.get("/welcome", addUser, (req, res) => {
  res.send(`<h1>Welcome hai, ${req.user}!</h1>`);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});