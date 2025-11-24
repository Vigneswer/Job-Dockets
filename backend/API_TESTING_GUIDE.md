# API Testing Guide - Job Dockets & Time Tracking API

## Prerequisites
- Server running on `http://localhost:5000`
- Postman installed
- MongoDB connected (check server logs for "MongoDB Connected")

## Quick Start
1. Start server: `npm start`
2. Test health check: GET `http://localhost:5000/`
3. Follow tests in order below

---

## Test 1: Health Check
**Purpose:** Verify server is running

- **Method:** `GET`
- **URL:** `http://localhost:5000/`
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK`
```json
{
  "message": "Job Dockets API is running",
  "version": "1.0.0",
  "endpoints": {
    "jobs": "/jobs",
    "dockets": "/jobs/:jobId/dockets",
    "summary": "/dockets/summary"
  }
}
```

---

## Test 2: Create a Job (Valid)
**Purpose:** Create a new job and get its ID for subsequent tests

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney"
}
```
- **Expected Response:** `201 Created`
```json
{
  "_id": "679f2c301233dde8841fd1a",
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney",
  "status": "open",
  "createdAt": "2025-11-24T12:00:00.000Z",
  "updatedAt": "2025-11-24T12:00:00.000Z"
}
```
**⚠️ IMPORTANT: Copy the `_id` value - you'll need it for tests 4-18!**

---

## Test 3: Create Another Job
**Purpose:** Create a second job for testing multiple jobs

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "jobNumber": "JOB-002",
  "clientName": "XYZ Builders",
  "siteLocation": "456 Park Avenue, Melbourne"
}
```
- **Expected Response:** `201 Created`

---

## Test 4: Create Duplicate Job (Error Test)
**Purpose:** Test duplicate jobNumber validation

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "jobNumber": "JOB-001",
  "clientName": "Another Client",
  "siteLocation": "Another Location"
}
```
- **Expected Response:** `409 Conflict`
```json
{
  "message": "Duplicate value for jobNumber",
  "details": "jobNumber already exists"
}
```

---

## Test 5: Create Job with Missing Fields (Error Test)
**Purpose:** Test required field validation

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "jobNumber": "JOB-003"
}
```
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Validation Error",
  "details": [
    "Client name is required",
    "Site location is required"
  ]
}
```

---

## Test 6: Get All Jobs
**Purpose:** List all jobs with pagination

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs`
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK`
```json
{
  "jobs": [
    {
      "_id": "679f2c301233dde8841fd1a",
      "jobNumber": "JOB-001",
      "clientName": "ABC Construction",
      "siteLocation": "123 Main Street, Sydney",
      "status": "open",
      "createdAt": "2025-11-24T12:00:00.000Z",
      "updatedAt": "2025-11-24T12:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 2,
    "pages": 1
  }
}
```

---

## Test 7: Get Jobs with Status Filter (Open Only)
**Purpose:** Test filtering by job status

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs?status=open`
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK` with only open jobs

---

## Test 8: Get Jobs with Pagination
**Purpose:** Test pagination parameters

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs?page=1&limit=5`
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK` with max 5 jobs per page

---

## Test 9: Get Job by ID
**Purpose:** Get a single job with all its dockets

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a`
  - **⚠️ Replace `679f2c301233dde8841fd1a` with your actual job ID from Test 2**
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK`
```json
{
  "_id": "679f2c301233dde8841fd1a",
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney",
  "status": "open",
  "createdAt": "2025-11-24T12:00:00.000Z",
  "updatedAt": "2025-11-24T12:00:00.000Z",
  "dockets": []
}
```

---

## Test 10: Create a Docket (Valid)
**Purpose:** Create a docket for the job

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace `679f2c301233dde8841fd1a` with your actual job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "24-11-2025",
  "labourItems": [
    {
      "workerName": "Mike Johnson",
      "role": "labourer",
      "hoursWorked": 8
    },
    {
      "workerName": "Sarah Williams",
      "role": "electrician",
      "hoursWorked": 6.5
    },
    {
      "workerName": "Tom Brown",
      "role": "supervisor",
      "hoursWorked": 4
    }
  ],
  "notes": "Completed foundation work"
}
```
- **Expected Response:** `201 Created`
```json
{
  "_id": "679f3a201233dde8841fd1b",
  "jobId": "679f2c301233dde8841fd1a",
  "supervisorName": "John Smith",
  "date": "24-11-2025",
  "labourItems": [
    {
      "workerName": "Mike Johnson",
      "role": "labourer",
      "hoursWorked": 8
    },
    {
      "workerName": "Sarah Williams",
      "role": "electrician",
      "hoursWorked": 6.5
    },
    {
      "workerName": "Tom Brown",
      "role": "supervisor",
      "hoursWorked": 4
    }
  ],
  "notes": "Completed foundation work",
  "createdAt": "2025-11-24T13:00:00.000Z",
  "updatedAt": "2025-11-24T13:00:00.000Z"
}
```

---

## Test 11: Create Another Docket (Different Date)
**Purpose:** Create another docket with different date

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "Jane Doe",
  "date": "25-11-2025",
  "labourItems": [
    {
      "workerName": "Peter Parker",
      "role": "labourer",
      "hoursWorked": 7.5
    },
    {
      "workerName": "Mary Jane",
      "role": "electrician",
      "hoursWorked": 5
    }
  ],
  "notes": "Electrical work progress"
}
```
- **Expected Response:** `201 Created`

---

## Test 12: Invalid Date Format (Error Test)
**Purpose:** Test date validation (wrong format)

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "2025-11-24",
  "labourItems": [
    {
      "workerName": "Mike",
      "role": "labourer",
      "hoursWorked": 8
    }
  ]
}
```
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Validation Error",
  "details": [
    "Date must be in DD-MM-YYYY format and be a valid date"
  ]
}
```

---

## Test 13: Invalid Date Value (Error Test)
**Purpose:** Test date validation (invalid calendar date)

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "31-02-2025",
  "labourItems": [
    {
      "workerName": "Mike",
      "role": "labourer",
      "hoursWorked": 8
    }
  ]
}
```
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Validation Error",
  "details": [
    "Date must be in DD-MM-YYYY format and be a valid date"
  ]
}
```

---

## Test 14: Invalid Hours (Error Test)
**Purpose:** Test hours validation (must be > 0)

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "24-11-2025",
  "labourItems": [
    {
      "workerName": "Mike",
      "role": "labourer",
      "hoursWorked": 0
    }
  ]
}
```
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Validation Error",
  "details": [
    "Hours worked must be greater than 0"
  ]
}
```

---

## Test 15: Empty Labour Items (Error Test)
**Purpose:** Test labour items validation (min 1 required)

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "24-11-2025",
  "labourItems": []
}
```
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Validation Error",
  "details": [
    "At least one labour item is required"
  ]
}
```

---

## Test 16: Get All Dockets for a Job
**Purpose:** List all dockets for a specific job

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID**
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK` with array of dockets

---

## Test 17: Get Dockets with Date Range Filter
**Purpose:** Test date range filtering

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets?from=20-11-2025&to=25-11-2025`
  - **⚠️ Replace with your job ID**
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK` with filtered dockets

---

## Test 18: Get Dockets by Supervisor Name
**Purpose:** Test supervisor name filtering

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets?supervisorName=John`
  - **⚠️ Replace with your job ID**
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK` with dockets by John

---

## Test 19: Get Dockets Summary
**Purpose:** Get aggregated summary of all dockets by role

- **Method:** `GET`
- **URL:** `http://localhost:5000/dockets/summary`
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK`
```json
{
  "totalDockets": 2,
  "totalHoursByRole": {
    "labourer": 15.5,
    "electrician": 11.5,
    "supervisor": 4
  }
}
```

---

## Test 20: Close a Job
**Purpose:** Mark a job as closed

- **Method:** `PATCH`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/close`
  - **⚠️ Replace with your job ID**
- **Headers:** None
- **Body:** None
- **Expected Response:** `200 OK`
```json
{
  "_id": "679f2c301233dde8841fd1a",
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney",
  "status": "closed",
  "createdAt": "2025-11-24T12:00:00.000Z",
  "updatedAt": "2025-11-24T14:00:00.000Z"
}
```

---

## Test 21: Try Creating Docket for Closed Job (Error Test)
**Purpose:** Verify business rule - cannot add dockets to closed jobs

- **Method:** `POST`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/dockets`
  - **⚠️ Replace with your job ID (must be closed first)**
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "supervisorName": "John Smith",
  "date": "26-11-2025",
  "labourItems": [
    {
      "workerName": "Mike",
      "role": "labourer",
      "hoursWorked": 8
    }
  ]
}
```
- **Expected Response:** `409 Conflict`
```json
{
  "message": "Cannot add docket to a closed job"
}
```

---

## Test 22: Try Closing Already Closed Job (Error Test)
**Purpose:** Verify job already closed error

- **Method:** `PATCH`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd1a/close`
  - **⚠️ Replace with your closed job ID**
- **Headers:** None
- **Body:** None
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Job is already closed"
}
```

---

## Test 23: Get Job by Invalid ID (Error Test)
**Purpose:** Test invalid ObjectId format handling

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/invalid-id-123`
- **Headers:** None
- **Body:** None
- **Expected Response:** `400 Bad Request`
```json
{
  "message": "Invalid ID format",
  "details": "Cast to ObjectId failed..."
}
```

---

## Test 24: Get Non-Existent Job (Error Test)
**Purpose:** Test 404 for non-existent job

- **Method:** `GET`
- **URL:** `http://localhost:5000/jobs/679f2c301233dde8841fd999`
- **Headers:** None
- **Body:** None
- **Expected Response:** `404 Not Found`
```json
{
  "message": "Job not found"
}
```

---

## Quick Testing Order (Recommended Flow)

1. **Health Check** (Test 1)
2. **Create Job** (Test 2) → Save job ID
3. **Get All Jobs** (Test 6)
4. **Get Job by ID** (Test 9)
5. **Create Docket** (Test 10)
6. **Create Another Docket** (Test 11)
7. **Get Dockets for Job** (Test 16)
8. **Get Summary** (Test 19)
9. **Close Job** (Test 20)
10. **Try Create Docket on Closed Job** (Test 21) → Should fail with 409

## Error Tests to Run

- Duplicate Job (Test 4)
- Missing Fields (Test 5)
- Invalid Date Format (Test 12)
- Invalid Date Value (Test 13)
- Invalid Hours (Test 14)
- Empty Labour Items (Test 15)
- Closed Job Docket (Test 21)
- Already Closed Job (Test 22)
- Invalid ID (Test 23)

---

## Postman Tips

### Environment Variables
Create a Postman environment with:
- `baseUrl`: `http://localhost:5000`
- `jobId`: (set after Test 2)

### Auto-Save Job ID
In Test 2 (Create Job), add this to the **Tests** tab:
```javascript
const json = pm.response.json();
if (json._id) {
    pm.environment.set("jobId", json._id);
}
```

### Using Variables in URLs
Replace hardcoded IDs with:
- `{{baseUrl}}/jobs/{{jobId}}/dockets`

### Test Scripts
Add to **Tests** tab to verify responses:
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Response has _id", function () {
    const json = pm.response.json();
    pm.expect(json).to.have.property("_id");
});
```

---

## Common Issues & Troubleshooting

### 404 Not Found
- Check server is running: `npm start`
- Verify URL is correct (no typos)
- Check route is properly defined and mounted
- Look at server console logs for the incoming request path

### 400 Validation Error
- Check all required fields are present
- Verify date format is `DD-MM-YYYY`
- Ensure `hoursWorked > 0`
- Check `labourItems` is a non-empty array

### 409 Conflict
- For jobs: jobNumber already exists (use unique jobNumber)
- For dockets: job is closed (use an open job)

### 500 Internal Server Error
- Check server console logs for stack trace
- Verify MongoDB is connected
- Check error handler middleware is working

### Connection Refused
- Ensure server is running on port 5000
- Check firewall/antivirus isn't blocking
- Verify `.env` file has correct PORT setting

---

## Summary of All Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Health check |
| POST | `/jobs` | Create a job |
| GET | `/jobs` | List all jobs (with pagination) |
| GET | `/jobs/:id` | Get job by ID with dockets |
| PATCH | `/jobs/:id/close` | Close a job |
| POST | `/jobs/:jobId/dockets` | Create a docket |
| GET | `/jobs/:jobId/dockets` | Get dockets for a job |
| GET | `/dockets/summary` | Get aggregated summary |

---

**Project:** Job Dockets & Time Tracking Mini-API  
**Tech Stack:** Node.js + Express.js + MongoDB + Mongoose + Joi  
**Documentation:** See README.md for setup and installation
