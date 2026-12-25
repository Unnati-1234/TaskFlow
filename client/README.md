# TaskFlow – MERN Task Management System

TaskFlow is a task management web application built using the MERN stack. It allows users to manage their daily tasks through a simple and user-friendly dashboard.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Create, view, edit and delete tasks
- Set task priority: Low, Medium, High
- Track task status: Pending, In Progress, Completed
- Add task descriptions and due dates
- Search and filter tasks
- Dashboard statistics
- User-specific task management

## Technology Stack

**Frontend:** React.js, Vite, Axios, React Router, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, bcryptjs

## Project Structure

```text
taskflow-mern/
├── client/
│   └── src/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd taskflow-mern
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get user's tasks |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Security

- Passwords are hashed before storage.
- JWT protects task routes.
- Users can access only their own tasks.
- Environment variables are kept outside source control.

## Testing

The application has been manually tested for registration, login, task creation, editing, deletion, status updates and user data isolation.

## Code0 Development Documentation

This section will be updated with actual Code0 activities, prompts, generated outputs and independent verification performed during development.

## Limitations

- The application currently runs locally.
- A valid MongoDB connection is required.
- Production deployment and additional automated testing may be added later.