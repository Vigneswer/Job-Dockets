const express = require("express");
const router = express.Router();
const {
  createJob,
  getAllJobs,
  getJobById,
  closeJob,
} = require("../controllers/jobController");
const {
  validate,
  createJobSchema,
} = require("../middlewares/validateRequest");

// POST /jobs - Create a new job
router.post("/", validate(createJobSchema), createJob);

// GET /jobs - Get all jobs with pagination and filtering
router.get("/", getAllJobs);

// GET /jobs/:id - Get a single job by ID with dockets
router.get("/:id", getJobById);

// PATCH /jobs/:id/close - Close a job
router.patch("/:id/close", closeJob);

module.exports = router;
