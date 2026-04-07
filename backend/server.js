const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// connect database
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api", employeeRoutes);

// test
app.get("/", (req, res) => {
  res.send("Employee backend is running");
});

// start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});