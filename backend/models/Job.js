const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobNumber: {
      type: String,
      required: [true, "Job number is required"],
      unique: true,
      trim: true,
    },
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
    },
    siteLocation: {
      type: String,
      required: [true, "Site location is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
// Note: jobNumber already has unique: true which creates an index
jobSchema.index({ status: 1 });

module.exports = mongoose.model("Job", jobSchema);
