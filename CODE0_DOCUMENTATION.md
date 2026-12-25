# Code0 Development Documentation

## Activity 1: Backend Authentication and Security Review

**Tool:** GitHub Copilot Chat in VS Code

**Project:** TaskFlow – MERN Task Management System

### Objective
To review the backend authentication and authorization implementation and identify possible security weaknesses.

### Prompt Used
"Please review my TaskFlow project. Start by checking the backend authentication code. Explain how registration, login, password hashing and JWT authentication work. Identify any problems, but do not modify any files."

### Second Prompt
"What security issues, weaknesses, or improvements remain in my TaskFlow authentication and authorization implementation? Please explain each issue with its file name. Do not modify any code."

### Findings
- Passwords are hashed using bcrypt.
- JWT authentication protects task routes.
- Task ownership is checked using task ID and user ID.
- Environment variables require protection.
- CORS configuration should be restricted.
- Login rate limiting is recommended.
- Backend input validation can be improved.
- Automated security tests are recommended.

### Independent Verification
The existing authentication, task ownership and CRUD implementation was reviewed against the project source code.

### Outcome
The review helped identify existing security measures and areas requiring improvement. No code modifications were made during this review activity.



## Activity 2: CORS Configuration and Security Review

**Tool:** GitHub Copilot Chat in VS Code

### Objective
To restrict cross-origin requests to the TaskFlow frontend and review the CORS implementation.

### Prompt Used
"I updated my TaskFlow backend CORS configuration in server.js to allow requests only from http://localhost:5173. Please review the implementation. Explain how this restriction works, whether it is configured correctly, and what changes would be needed for production deployment. Do not modify any files."

### Findings
- CORS allows the configured frontend origin.
- The configuration is correctly placed before backend routes.
- CORS does not replace authentication or authorization.
- Production deployment should use environment-based origin configuration.
- Additional origins must be explicitly allowed.

### Implementation and Testing
Updated the CORS configuration in `server.js` to allow `http://localhost:5173`.

Verified that the frontend could access the backend, load the dashboard and create tasks.

### Outcome
The CORS configuration works correctly for local development. Production configuration can be improved using environment variables.