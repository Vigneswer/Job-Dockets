const Joi = require("joi");

// Helper function to validate date format DD-MM-YYYY
const isValidDate = (dateString) => {
  const regex = /^\d{2}-\d{2}-\d{4}$/;
  if (!regex.test(dateString)) return false;

  const [day, month, year] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

// Custom Joi validator for date
const dateValidator = (value, helpers) => {
  if (!isValidDate(value)) {
    return helpers.error("any.invalid");
  }
  return value;
};

// Job validation schemas
const createJobSchema = Joi.object({
  jobNumber: Joi.string().required().trim().messages({
    "string.empty": "Job number is required",
    "any.required": "Job number is required",
  }),
  clientName: Joi.string().required().trim().messages({
    "string.empty": "Client name is required",
    "any.required": "Client name is required",
  }),
  siteLocation: Joi.string().required().trim().messages({
    "string.empty": "Site location is required",
    "any.required": "Site location is required",
  }),
});

// Docket validation schemas
const createDocketSchema = Joi.object({
  supervisorName: Joi.string().required().trim().messages({
    "string.empty": "Supervisor name is required",
    "any.required": "Supervisor name is required",
  }),
  date: Joi.string()
    .required()
    .custom(dateValidator, "date validation")
    .messages({
      "string.empty": "Date is required",
      "any.required": "Date is required",
      "any.invalid": "Date must be in DD-MM-YYYY format and be a valid date",
    }),
  labourItems: Joi.array()
    .items(
      Joi.object({
        workerName: Joi.string().required().trim().messages({
          "string.empty": "Worker name is required",
          "any.required": "Worker name is required",
        }),
        role: Joi.string().required().trim().messages({
          "string.empty": "Role is required",
          "any.required": "Role is required",
        }),
        hoursWorked: Joi.number().greater(0).required().messages({
          "number.base": "Hours worked must be a number",
          "number.greater": "Hours worked must be greater than 0",
          "any.required": "Hours worked is required",
        }),
      })
    )
    .min(1)
    .required()
    .messages({
      "array.min": "At least one labour item is required",
      "any.required": "Labour items are required",
    }),
  notes: Joi.string().allow("").optional(),
});

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      error.isJoi = true;
      return next(error);
    }
    next();
  };
};

module.exports = {
  validate,
  createJobSchema,
  createDocketSchema,
};
