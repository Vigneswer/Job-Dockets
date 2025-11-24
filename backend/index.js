require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");
const jobRoutes = require("./routes/jobRoutes");
const docketRoutes = require("./routes/docketRoutes");

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/jobs", jobRoutes);
app.use("/jobs", docketRoutes); // Docket routes under /jobs/:jobId/dockets
app.use("/dockets", docketRoutes); // Summary route under /dockets/summary

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "Job Dockets API is running",
    version: "1.0.0",
    endpoints: {
      jobs: "/jobs",
      dockets: "/jobs/:jobId/dockets",
      summary: "/dockets/summary",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.path,
  });
});

// Error handler middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});

module.exports = app;
