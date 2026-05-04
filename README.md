# Server Side JavaScript — REST API

A REST API built with Node.js and Express serving student and club data.

## Tech Stack
- Node.js
- Express
- Mongoose / MongoDB Atlas
- Nodemon (dev)
- CORS
- dotenv

## How to run
npm install
cp .env.example .env  # add your MongoDB URI
npm run dev

## Student Endpoints
- GET /students — get all students
- GET /students/:id — get single student
- POST /students — create student
- PUT /students/:id — update student
- DELETE /students/:id — delete student

## Club Endpoints (auth required)
All club routes require an `authorization` header.
- GET /api/clubs — get all clubs
- GET /api/clubs/:id — get single club
- POST /api/clubs — create club
- PUT /api/clubs/:id — update club
- DELETE /api/clubs/:id — delete club

## Authentication
Add this header to all club requests:
authorization: mysecrettoken