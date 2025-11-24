const Job = require("../models/Job");
const Docket = require("../models/Docket");

class JobService {
  // Create a new job
  async createJob(jobData) {
    try {
      const job = await Job.create(jobData);
      return job;
    } catch (error) {
      throw error;
    }
  }

  // Get all jobs with pagination and filtering
  async getAllJobs(filters = {}, page = 1, limit = 10) {
    try {
      const query = {};

      // Filter by status if provided
      if (filters.status) {
        query.status = filters.status;
      }

      const skip = (page - 1) * limit;

      const jobs = await Job.find(query)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await Job.countDocuments(query);

      return {
        jobs,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      throw error;
    }
  }

  // Get a single job by ID with all its dockets
  async getJobById(jobId) {
    try {
      const job = await Job.findById(jobId);

      if (!job) {
        const error = new Error("Job not found");
        error.statusCode = 404;
        throw error;
      }

      // Fetch all dockets for this job
      const dockets = await Docket.find({ jobId }).sort({ date: -1 });

      return {
        ...job.toObject(),
        dockets,
      };
    } catch (error) {
      throw error;
    }
  }

  // Close a job
  async closeJob(jobId) {
    try {
      const job = await Job.findById(jobId);

      if (!job) {
        const error = new Error("Job not found");
        error.statusCode = 404;
        throw error;
      }

      if (job.status === "closed") {
        const error = new Error("Job is already closed");
        error.statusCode = 400;
        throw error;
      }

      job.status = "closed";
      await job.save();

      return job;
    } catch (error) {
      throw error;
    }
  }

  // Check if job exists and is open
  async validateJobForDocket(jobId) {
    const job = await Job.findById(jobId);

    if (!job) {
      const error = new Error("Job not found");
      error.statusCode = 404;
      throw error;
    }

    if (job.status === "closed") {
      const error = new Error("Cannot add docket to a closed job");
      error.statusCode = 409;
      throw error;
    }

    return job;
  }
}

module.exports = new JobService();
