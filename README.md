# Assignment Workflow & Submission Tracking System

## 📌 Overview
This project is a backend API system to manage assignments, submissions, and deadlines. It demonstrates CRUD operations, workflow management, and validation logic.

## 🛠 Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## ⚙️ Setup Instructions

1. Clone the repository
2. Install dependencies:
   npm install
3. Create `.env` file:
   MONGO_URI=mongodb://127.0.0.1:27017/assignmentDB
4. Run server:
   npm run dev

## 🔗 API Endpoints

### Assignments
- POST /api/assignments → Create assignment
- GET /api/assignments → Get all assignments
- GET /api/assignments/:id → Get single assignment
- PUT /api/assignments/:id → Update assignment
- DELETE /api/assignments/:id → Delete assignment

### Submissions
- POST /api/assignments/:id/submissions → Submit assignment
- GET /api/assignments/:id/submissions → Get submissions

## ✅ Features
- Assignment lifecycle (active → closed)
- Deadline validation
- Submission tracking
- Request logging middleware
- MongoDB integration

## 📸 Testing
Tested using Postman with:
- Assignment creation
- Submission before deadline
- Rejection after deadline