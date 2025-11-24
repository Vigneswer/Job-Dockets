const docketService = require("../services/docketService");

// @desc    Create a new docket for a job
// @route   POST /jobs/:jobId/dockets
// @access  Public
const createDocket = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const docket = await docketService.createDocket(jobId, req.body);
    res.status(201).json(docket);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all dockets for a job with optional filters
// @route   GET /jobs/:jobId/dockets
// @access  Public
const getDocketsByJobId = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { from, to, supervisorName } = req.query;

    const filters = {};
    if (from) filters.from = from;
    if (to) filters.to = to;
    if (supervisorName) filters.supervisorName = supervisorName;

    const dockets = await docketService.getDocketsByJobId(jobId, filters);
    res.status(200).json(dockets);
  } catch (error) {
    next(error);
  }
};

// @desc    Get summary of all dockets
// @route   GET /dockets/summary
// @access  Public
const getDocketsSummary = async (req, res, next) => {
  try {
    const summary = await docketService.getDocketsSummary();
    res.status(200).json(summary);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDocket,
  getDocketsByJobId,
  getDocketsSummary,
};
