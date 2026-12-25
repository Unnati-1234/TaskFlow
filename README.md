# TaskFlow – MERN Task Management Application

A full-stack task management application built using the MERN stack to help users organize, track, and manage their daily tasks efficiently.

TaskFlow provides a clean dashboard, secure authentication, task organization, and productivity tracking through an intuitive user interface.

## 🚀 Features

### 🔐 Authentication & Security
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected task management routes.
- Forgot password and reset password functionality.
- Password visibility toggle.

### 📋 Task Management
- Create, view, edit, and delete tasks.
- Assign task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Set due dates for tasks.
- Add task descriptions.
- User-specific task ownership.

### 📊 Dashboard & Productivity
- Dashboard with task statistics.
- Track task completion progress.
- Search tasks by title and description.
- Filter tasks based on status and priority.
- Sort tasks for easier organization.
- Identify overdue tasks.
- Persistent task data using MongoDB.

### 🎨 User Interface
- Clean and responsive dashboard.
- Consistent authentication pages.
- Organized task cards and dashboard sections.
- Interactive controls and user-friendly navigation.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Communication | Axios |
| Validation | Zod |
| Icons | Lucide React |
| Development Tools | Git, GitHub, VS Code |

## 🏗️ Project Architecture

TaskFlow follows a client-server architecture.

```text
TaskFlow/
│
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── server.js
│   └── .env.example
│
└── README.md
```

**Application flow:**

1. React frontend handles user interactions.
2. Axios sends HTTP requests to the Express backend.
3. JWT middleware protects authenticated routes.
4. Express controllers process application requests.
5. Mongoose communicates with MongoDB.
6. API responses update the frontend dashboard.

## ⚙️ Getting Started

Follow these instructions to run TaskFlow locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Unnati-1234/TaskFlow.git

cd TaskFlow
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

CLIENT_URL=http://localhost:5173

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=TaskFlow <your_email@gmail.com>
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

### 4. Open the Application

Visit `http://localhost:5173` in your browser.

Register a new account and start managing your tasks.

## 🔗 API Overview

Base URL: `http://localhost:5000/api`

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/forgot-password` | Request a password reset |
| POST | `/auth/reset-password/:token` | Reset account password |

### Task Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve authenticated user's tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

Task routes require JWT authentication.

## 🔒 Security & Validation

- Passwords are hashed before being stored.
- JWT authentication is used for protected API endpoints.
- Task operations are scoped to the authenticated user.
- Zod validates incoming task data.
- Mongoose schemas enforce data constraints.
- Environment variables are used for sensitive configuration.
- Password reset tokens are securely hashed and time-limited.

## 🧪 Testing & Verification

The application has been manually tested for the following workflows:

- User registration and login.
- Task creation and editing.
- Task deletion.
- Task status and priority updates.
- Search, filtering, and sorting.
- Data persistence after page refresh.
- User-specific task access.
- Backend and MongoDB connectivity.

## 📸 Screenshots

### Login Page
![Login Page](client/public/screenshots/Login.png)

### Registration Page
![Register Page](client/public/screenshots/Register.png)

### Forgot Password Page
![Forgot Password Page](client/public/screenshots/Forgot_Password.png)

### Dashboard
![Dashboard](client/public/screenshots/Dashboard.png)

### Dashboard - Additional View
![Dashboard Additional View](client/public/screenshots/Dashboard2.png)

## 🌐 Live Application

[Open TaskFlow](https://task-flow-five-jet.vercel.app)


## 💡 Key Learning Outcomes

Building TaskFlow helped strengthen my understanding of:

- Developing full-stack applications using the MERN stack.
- Designing RESTful APIs.
- Implementing JWT authentication and authorization.
- Working with MongoDB and Mongoose.
- Managing application state in React.
- Validating API requests and handling errors.
- Connecting frontend and backend services.
- Using Git and GitHub for version control.

## 🔮 Future Improvements

Potential enhancements include:

- Task reminders and notifications.
- Pagination for larger task collections.
- Advanced analytics and productivity reports.
- Automated backend and frontend testing.
- Deployment with production environment configuration.

## 👩‍💻 Developer

**Unnati Anil Bondre**

B.Tech – Electronics and Telecommunication Engineering

SGGS Institute of Engineering and Technology, Nanded

GitHub: [Unnati-1234](https://github.com/Unnati-1234)

Project Repository: [TaskFlow](https://github.com/Unnati-1234/TaskFlow)

---

*TaskFlow – Plan Better. Stay Organized. Get Things Done.*

## 🤖 AI Development Experience (Code0)

Code0 was used as an AI development assistant to understand, review, and analyze the TaskFlow MERN application. All suggestions were reviewed against the existing code. No files were modified by Code0 during these review activities.

### Development Activities

**1. Project Architecture Analysis**
- Analyzed the client-server architecture and folder structure.
- Reviewed React and Express integration using Axios and REST APIs.
- Examined MongoDB, Mongoose models, JWT authentication, and protected routes.
- Outcome: Understood and documented the application's architecture and data flow.

**2. Backend Security and API Review**
- Reviewed authentication, authorization, request validation, and error handling.
- Identified improvement areas including password validation, authentication rate limiting, raw error exposure, and JWT revocation.
- Verified positive practices such as bcrypt password hashing and user-specific task ownership.
- Outcome: Documented security strengths and potential improvements.

**3. Testing and Workflow Review**
- Analyzed registration, login, task CRUD, protected routes, task ownership, search, filtering, sorting, and password recovery.
- Generated practical test scenarios and expected results.
- Identified limitations involving expired JWT handling, malformed task IDs, deployment CORS configuration, and missing automated tests.
- Outcome: Prepared a testing checklist and documented areas requiring further testing.

### Independent Verification

Code0 findings were reviewed against the existing project structure, routes, controllers, middleware, models, and frontend API integration. No AI-generated changes were accepted without review.

## ⚠️ Known Limitations

- Automated test coverage is not currently implemented.
- Authentication endpoints need rate limiting.
- Password validation can be strengthened.
- Existing JWTs are not automatically revoked after password reset.
- Email-based password recovery depends on valid SMTP configuration.
- Server-side pagination and filtering are not implemented.
- Additional testing is recommended for deployment preview domains and expired sessions.