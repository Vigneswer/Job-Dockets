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

// Summary endpoint - will be mounted at /dockets/summary
router.get("/summary", getDocketsSummary);

// Job-specific docket routes - will be mounted at /jobs/:jobId/dockets
router.post("/:jobId/dockets", validate(createDocketSchema), createDocket);
router.get("/:jobId/dockets", getDocketsByJobId);

module.exports = router;
