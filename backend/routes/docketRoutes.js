const express = require("express");
const router = express.Router();
const {
  createDocket,
  getDocketsByJobId,
  getDocketsSummary,
} = require("../controllers/docketController");
const {
  validate,
  createDocketSchema,
} = require("../middlewares/validateRequest");

// GET /dockets/summary - Get summary of all dockets (must be before /:jobId routes)
router.get("/summary", getDocketsSummary);

// POST /jobs/:jobId/dockets - Create a new docket for a job
router.post("/:jobId", validate(createDocketSchema), createDocket);

// GET /jobs/:jobId/dockets - Get all dockets for a job with filters
router.get("/:jobId", getDocketsByJobId);

module.exports = router;
