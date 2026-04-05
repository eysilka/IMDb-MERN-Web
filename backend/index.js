const bodyParser = require('body-parser');
const cors = require("cors");
const ejs = require('ejs');
const express = require('express');
const path = require("path");

require(path.resolve(__dirname, "config/db")); // Ensure DB connection is established
const userRoutes = require("./routes/userRouter");
const showRoutes = require("./routes/showRouter");

const app = express();

const port = 5101; // Default port for backend API

if (!port) {
  throw new Error("Missing required environment variable: PORT");
}

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:4173"], // Allow common dev ports
  credentials: true
}));

app.set("view engine", ejs);
app.use(express.json());
app.use(bodyParser.json());

app.use("/api/users", userRoutes);
app.use("/api/shows", showRoutes);

// Basic route for testing
app.use("/", (req, res, next) => {
  res.send("Welcome Home!");
});


app.listen(port, () => {
  console.log(`🚀 Server started on port ${port}`);
});