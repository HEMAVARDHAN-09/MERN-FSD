# MERN User Management API

A REST API for managing user records, built with Node.js, Express, and MongoDB using Mongoose.

## Features

- Create, list, retrieve, update, and delete users
- Validate user fields, email addresses, and minimum age
- Hash passwords with bcrypt before storing them; passwords are not included in API responses
- Centralized error handling and a health-check endpoint

## Requirements

- Node.js and npm
- A MongoDB instance and its connection URI

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/mern-user-management
   PORT=5000
   ```

   Replace `MONGO_URI` with your MongoDB connection string. Do not commit credentials or other secrets.

3. Start the server:

   ```bash
   npm start
   ```

The API will be available at `http://localhost:5000`.

## API

All user endpoints are under `/api/users`. Requests with a JSON body should use `Content-Type: application/json`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Check whether the server is running |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id` | Retrieve one user |
| `PATCH` | `/api/users/:id` | Update a user |
| `DELETE` | `/api/users/:id` | Delete a user |

### Create a user

`POST /api/users`

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "ProjectPass#2026",
  "age": 21,
  "role": "USER"
}
```

Required fields are `name`, `email`, `password`, and `age`. Passwords must be at least 8 characters and contain an uppercase letter, a lowercase letter, and a special character. The minimum age is 18. Email addresses must be valid and unique. `role` is optional and defaults to `USER`; supported values are `USER` and `ADMIN`.

### Update a user

`PATCH /api/users/:id` accepts a JSON object containing one or more fields to update. An empty object is rejected. If updating the password, it must meet the same password requirements.

### Responses and errors

Successful responses use JSON and include a `success` field. Listing users also includes `count`. Errors include `success: false` and a message; common status codes include `400` for invalid input or IDs, `404` when a user is not found, and `409` when an email is already in use.

## Project structure

```text
config/       MongoDB connection
controller/   HTTP request handlers
middleware/   Error handling
model/        Mongoose user schema
routes/       User API routes
service/      User operations and validation
index.js      Express app and server startup
```
