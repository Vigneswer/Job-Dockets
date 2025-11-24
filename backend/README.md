# Job Dockets & Time Tracking Mini-API

A backend API for managing Jobs and Dockets (daily timesheets) for field-services companies. Built with Node.js, Express.js, and MongoDB.

## 📋 Features

- ✅ Create and manage Job records
- ✅ Create and manage Docket (daily timesheet) records
- ✅ Prevent adding dockets to closed jobs
- ✅ Aggregate hours by worker role
- ✅ Clean architecture with proper validation and error handling
- ✅ Pagination support
- ✅ Date range filtering
- ✅ Comprehensive validation using Joi

## 🛠 Tech Stack

- **Runtime:** Node.js (LTS)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Validation:** Joi
- **Style:** CommonJS modules, async/await

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── Job.js                # Job schema
│   └── Docket.js             # Docket schema
├── controllers/
│   ├── jobController.js      # Job request handlers
│   └── docketController.js   # Docket request handlers
├── services/
│   ├── jobService.js         # Job business logic
│   └── docketService.js      # Docket business logic
├── routes/
│   ├── jobRoutes.js          # Job endpoints
│   └── docketRoutes.js       # Docket endpoints
├── middlewares/
│   ├── errorHandler.js       # Central error handling
│   └── validateRequest.js    # Request validation
├── .env.example              # Environment variables template
├── index.js                  # Application entry point
├── package.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/dockets
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   
   Make sure MongoDB is running on your system:
   ```bash
   # Windows (if MongoDB is installed as a service)
   net start MongoDB
   
   # Or run mongod manually
   mongod
   ```

5. **Run the application:**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000
```

### Job Endpoints

#### 1. Create a Job
```http
POST /jobs
Content-Type: application/json

{
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney",
  "status": "open",
  "createdAt": "2025-11-24T10:30:00.000Z",
  "updatedAt": "2025-11-24T10:30:00.000Z"
}
```

#### 2. Get All Jobs
```http
GET /jobs?status=open&page=1&limit=10
```

**Query Parameters:**
- `status` (optional): Filter by status (`open` or `closed`)
- `page` (optional, default: 1): Page number
- `limit` (optional, default: 10): Items per page

**Response (200):**
```json
{
  "jobs": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

#### 3. Get Job by ID
```http
GET /jobs/:id
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "jobNumber": "JOB-001",
  "clientName": "ABC Construction",
  "siteLocation": "123 Main Street, Sydney",
  "status": "open",
  "createdAt": "2025-11-24T10:30:00.000Z",
  "dockets": [...]
}
```

#### 4. Close a Job
```http
PATCH /jobs/:id/close
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "jobNumber": "JOB-001",
  "status": "closed",
  ...
}
```

### Docket Endpoints

#### 1. Create a Docket
```http
POST /jobs/:jobId/dockets
Content-Type: application/json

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
    }
  ],
  "notes": "Completed foundation work"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "jobId": "507f1f77bcf86cd799439011",
  "supervisorName": "John Smith",
  "date": "24-11-2025",
  "labourItems": [...],
  "notes": "Completed foundation work",
  "createdAt": "2025-11-24T14:30:00.000Z"
}
```

#### 2. Get Dockets for a Job
```http
GET /jobs/:jobId/dockets?from=20-11-2025&to=24-11-2025&supervisorName=John
```

**Query Parameters:**
- `from` (optional): Start date (DD-MM-YYYY)
- `to` (optional): End date (DD-MM-YYYY)
- `supervisorName` (optional): Filter by supervisor name

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "jobId": "507f1f77bcf86cd799439011",
    "supervisorName": "John Smith",
    "date": "24-11-2025",
    "labourItems": [...],
    "createdAt": "2025-11-24T14:30:00.000Z"
  }
]
```

#### 3. Get Dockets Summary
```http
GET /dockets/summary
```

**Response (200):**
```json
{
  "totalDockets": 15,
  "totalHoursByRole": {
    "labourer": 120,
    "electrician": 40,
    "supervisor": 30
  }
}
```

## ⚠️ Error Responses

### 400 - Bad Request
```json
{
  "message": "Validation Error",
  "details": ["Job number is required"]
}
```

### 404 - Not Found
```json
{
  "message": "Job not found"
}
```

### 409 - Conflict
```json
{
  "message": "Cannot add docket to a closed job"
}
```

### 500 - Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

## 🧪 Testing the API

You can test the API using:

### Using cURL

**Create a Job:**
```bash
curl -X POST http://localhost:5000/jobs ^
  -H "Content-Type: application/json" ^
  -d "{\"jobNumber\":\"JOB-001\",\"clientName\":\"ABC Construction\",\"siteLocation\":\"123 Main St\"}"
```

**Get All Jobs:**
```bash
curl http://localhost:5000/jobs
```

**Create a Docket:**
```bash
curl -X POST http://localhost:5000/jobs/{jobId}/dockets ^
  -H "Content-Type: application/json" ^
  -d "{\"supervisorName\":\"John Smith\",\"date\":\"24-11-2025\",\"labourItems\":[{\"workerName\":\"Mike\",\"role\":\"labourer\",\"hoursWorked\":8}]}"
```

### Using Postman

1. Import the following requests into Postman
2. Set the base URL to `http://localhost:5000`
3. Use the endpoint documentation above

## 🔧 Validation Rules

### Job Validation
- `jobNumber`: Required, must be unique
- `clientName`: Required
- `siteLocation`: Required
- `status`: Enum (`open`, `closed`), defaults to `open`

### Docket Validation
- `supervisorName`: Required
- `date`: Required, must be in DD-MM-YYYY format and valid
- `labourItems`: Required, must have at least one item
  - `workerName`: Required
  - `role`: Required
  - `hoursWorked`: Required, must be greater than 0
- `notes`: Optional

### Business Rules
- Cannot create a docket for a non-existent job
- Cannot create a docket for a closed job
- Job number must be unique across all jobs

## 📝 Assumptions

- No authentication/authorization required
- Dates are stored as DD-MM-YYYY strings
- No soft delete functionality
- Workers are not stored in a separate collection
- Moderate load expected (field-service company scale)

## 🔮 Future Enhancements

- Authentication and authorization
- User roles and permissions
- Soft delete functionality
- Worker management system
- Unit and integration tests (Jest)
- API rate limiting
- Swagger/OpenAPI documentation
- Docker containerization

## 📄 License

This project is part of a coding assessment/demo and is provided as-is.

## 👤 Author

Built according to PRD specifications for a Job Dockets & Time Tracking system.

---

**Need Help?**
- Check that MongoDB is running
- Verify your `.env` configuration
- Ensure all dependencies are installed with `npm install`
- Check the console logs for error messages
