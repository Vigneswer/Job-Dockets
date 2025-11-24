const Docket = require("../models/Docket");
const jobService = require("./jobService");

class DocketService {
  // Create a new docket
  async createDocket(jobId, docketData) {
    try {
      // Validate job exists and is open
      await jobService.validateJobForDocket(jobId);

      // Create docket
      const docket = await Docket.create({
        jobId,
        ...docketData,
      });

      return docket;
    } catch (error) {
      throw error;
    }
  }

  // Get all dockets for a job with optional filters
  async getDocketsByJobId(jobId, filters = {}) {
    try {
      const query = { jobId };

      // Filter by supervisor name
      if (filters.supervisorName) {
        query.supervisorName = new RegExp(filters.supervisorName, "i");
      }

      // Filter by date range
      if (filters.from || filters.to) {
        // Convert DD-MM-YYYY to comparable format
        if (filters.from && filters.to) {
          // For string comparison, we need to be careful with date ranges
          // Since dates are stored as DD-MM-YYYY strings, we'll use a range query
          const dockets = await Docket.find(query).sort({ date: -1 });
          
          // Filter dates in memory for accurate DD-MM-YYYY comparison
          const filtered = dockets.filter((docket) => {
            const docketDate = this.parseDate(docket.date);
            const fromDate = this.parseDate(filters.from);
            const toDate = this.parseDate(filters.to);
            
            return docketDate >= fromDate && docketDate <= toDate;
          });
          
          return filtered;
        } else if (filters.from) {
          const dockets = await Docket.find(query).sort({ date: -1 });
          const filtered = dockets.filter((docket) => {
            const docketDate = this.parseDate(docket.date);
            const fromDate = this.parseDate(filters.from);
            return docketDate >= fromDate;
          });
          return filtered;
        } else if (filters.to) {
          const dockets = await Docket.find(query).sort({ date: -1 });
          const filtered = dockets.filter((docket) => {
            const docketDate = this.parseDate(docket.date);
            const toDate = this.parseDate(filters.to);
            return docketDate <= toDate;
          });
          return filtered;
        }
      }

      const dockets = await Docket.find(query).sort({ date: -1 });
      return dockets;
    } catch (error) {
      throw error;
    }
  }

  // Get summary of all dockets
  async getDocketsSummary() {
    try {
      const totalDockets = await Docket.countDocuments();

      // Aggregate hours by role
      const aggregation = await Docket.aggregate([
        { $unwind: "$labourItems" },
        {
          $group: {
            _id: "$labourItems.role",
            totalHours: { $sum: "$labourItems.hoursWorked" },
          },
        },
      ]);

      // Convert aggregation result to object format
      const totalHoursByRole = {};
      aggregation.forEach((item) => {
        totalHoursByRole[item._id] = item.totalHours;
      });

      return {
        totalDockets,
        totalHoursByRole,
      };
    } catch (error) {
      throw error;
    }
  }

  // Helper function to parse DD-MM-YYYY to Date object
  parseDate(dateString) {
    const [day, month, year] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
}

module.exports = new DocketService();
