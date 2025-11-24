const jobService = require("../services/jobService");

// @desc    Create a new job
// @route   POST /jobs
// @access  Public
const createJob = async (req, res, next) => {
  try {
    const job = await jobService.createJob(req.body);
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all jobs with pagination and filtering
// @route   GET /jobs
// @access  Public
const getAllJobs = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filters = {};
    if (status) {
      filters.status = status;
    }

    const result = await jobService.getAllJobs(filters, page, limit);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single job by ID with all dockets
// @route   GET /jobs/:id
// @access  Public
const getJobById = async (req, res, next) => {
  try {
    const job = await jobService.getJobById(req.params.id);
    res.status(200).json(job);
  } catch (error) {
    next(error);
  }
};

// @desc    Close a job
// @route   PATCH /jobs/:id/close
// @access  Public
const closeJob = async (req, res, next) => {
  try {
    const job = await jobService.closeJob(req.params.id);
    res.status(200).json(job);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  closeJob,
};
