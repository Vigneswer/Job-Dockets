const mongoose = require("mongoose");

const labourItemSchema = new mongoose.Schema(
  {
    workerName: {
      type: String,
      required: [true, "Worker name is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Worker role is required"],
      trim: true,
    },
    hoursWorked: {
      type: Number,
      required: [true, "Hours worked is required"],
      min: [0.01, "Hours worked must be greater than 0"],
    },
  },
  { _id: false }
);

const docketSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job ID is required"],
    },
    supervisorName: {
      type: String,
      required: [true, "Supervisor name is required"],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "Date is required"],
      validate: {
        validator: function (v) {
          // Validate DD-MM-YYYY format
          return /^\d{2}-\d{2}-\d{4}$/.test(v);
        },
        message: "Date must be in DD-MM-YYYY format",
      },
    },
    labourItems: {
      type: [labourItemSchema],
      required: [true, "Labour items are required"],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length > 0;
        },
        message: "At least one labour item is required",
      },
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
docketSchema.index({ jobId: 1 });
docketSchema.index({ date: 1 });
docketSchema.index({ supervisorName: 1 });

module.exports = mongoose.model("Docket", docketSchema);
