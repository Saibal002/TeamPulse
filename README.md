# TeamPulse — Employee Performance Management System

TeamPulse is a full-stack employee performance management application designed to simplify monthly performance reviews, feedback tracking, and performance analysis.

The application provides separate workspaces for managers and employees. Managers can evaluate employees across multiple performance criteria, submit monthly reviews, and use AI-powered tools to understand performance patterns. Employees can access their personal performance history and manager feedback through a centralized dashboard.

TeamPulse also includes a manager-only AI assistant that allows managers to ask questions about employee records, monthly reviews, performance scores, feedback, and team performance through an interactive floating chat interface.

The project is built using React, Node.js, Express, Supabase PostgreSQL, and Groq AI.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Dependencies and Libraries](#dependencies-and-libraries)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Frontend Routes](#frontend-routes)
- [Backend API Reference](#backend-api-reference)
- [Database Design](#database-design)
- [Environment Configuration](#environment-configuration)
- [Installation and Setup](#installation-and-setup)
- [Testing API Endpoints](#testing-api-endpoints)
- [AI Integration](#ai-integration)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Author](#author)
- [License](#license)

---

## Features

### 1. Manager Workspace

Managers have access to the employee directory and performance review functionality.

Features include:

- View the employee directory.
- Search employees by name or department.
- Access individual employee review forms.
- Submit monthly performance reviews.
- Evaluate employees across three performance criteria:
  - Output Quality
  - Attendance
  - Teamwork
- Assign scores on a scale of 1–5.
- Provide written performance feedback.
- Prevent duplicate reviews for the same employee and month.
- Generate AI-powered employee performance analysis.
- Access the TeamPulse AI Assistant directly from the manager dashboard.

### 2. Employee Workspace

Employees have access to their personal performance information.

Features include:

- Access a personal performance dashboard.
- View monthly performance history.
- Review individual performance scores.
- Read manager feedback.
- Track performance over time.

### 3. AI-Powered Employee Performance Analysis

TeamPulse integrates Groq AI to provide an additional analytical layer over employee performance records.

The performance analysis can provide:

- Performance summaries.
- Performance trend identification.
- Employee strengths.
- Areas for improvement.
- Actionable recommendations.
- Potential inconsistencies between performance scores and written feedback.

The AI analysis is intended to assist managers in understanding employee performance data. It does not make employment decisions or replace human judgment.

### 4. TeamPulse AI Assistant — Manager-Only Chatbot

TeamPulse includes an interactive AI chatbot designed exclusively for managers.

Instead of navigating to a separate page, managers can access the assistant through a floating chatbot icon located at the bottom-right corner of:

- `ManagerDashboard.jsx`
- `ReviewForm.jsx`

The chatbot provides a conversational interface for asking questions about information stored in the TeamPulse database.

**Supported areas include:**

- Employee information.
- Department information.
- Monthly review records.
- Performance scores.
- Review completion status.
- Employee performance trends.
- Manager feedback.
- Constructive performance improvement suggestions.

**Scope restrictions:**

- The chatbot is intended only for TeamPulse-related questions.
- General knowledge and unrelated questions are rejected.
- Answers must be grounded in the supplied TeamPulse database records.
- The assistant must not invent employees, scores, reviews, or feedback.
- The assistant does not browse the internet or retrieve external information.
- It must not make hiring, firing, promotion, compensation, or other employment decisions.

The chatbot uses Groq AI for question classification and response generation. Relevant questions and database context are transmitted to Groq for processing; therefore, the integration is not a fully local AI deployment.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Frontend Tooling | Vite |
| Routing | React Router |
| Styling | CSS |
| Backend | Node.js |
| API Framework | Express.js |
| Database | Supabase PostgreSQL |
| Database Client | Supabase JavaScript Client |
| AI Provider | Groq |
| AI Model | `openai/gpt-oss-20b` |
| Validation | Zod |
| Security Middleware | Helmet |
| Rate Limiting | express-rate-limit |
| API Testing | Postman |
| Version Control | Git and GitHub |

---

## Dependencies and Libraries

TeamPulse uses the following npm packages.

### Frontend Dependencies

| Package | Purpose |
|---|---|
| `react` | Builds the user interface using reusable components. |
| `react-dom` | Renders React components in the browser. |
| `react-router-dom` | Handles client-side routing and navigation. |
| `vite` | Frontend development server and build tool. |
| `@vitejs/plugin-react` | Enables React support in Vite. |

#### Install Frontend Dependencies

Navigate to the actual Vite project directory:

```bash
cd client/client
npm install
```

To install the main packages manually:

```bash
npm install react react-dom react-router-dom
npm install -D vite @vitejs/plugin-react
```

### Backend Dependencies

| Package | Purpose |
|---|---|
| `express` | Creates the backend REST API and handles HTTP requests. |
| `cors` | Controls cross-origin requests between frontend and backend. |
| `dotenv` | Loads environment variables from the `.env` file. |
| `@supabase/supabase-js` | Connects the backend to Supabase PostgreSQL. |
| `groq-sdk` | Integrates Groq AI for performance analysis and chatbot responses. |
| `helmet` | Adds security-related HTTP headers. |
| `express-rate-limit` | Limits repeated requests to protect API endpoints. |
| `zod` | Validates environment variables and request data. |
| `nodemon` | Automatically restarts the backend during development. |

#### Install Backend Dependencies

Navigate to the backend directory:

```bash
cd server
```

Install production dependencies:

```bash
npm install express cors dotenv @supabase/supabase-js groq-sdk helmet express-rate-limit zod
```

Install the development dependency:

```bash
npm install -D nodemon
```

### Additional Tools

| Tool | Purpose |
|---|---|
| Node.js | JavaScript runtime for the backend. |
| npm | Package and dependency management. |
| Supabase | Hosted PostgreSQL database platform. |
| Groq | AI inference provider. |
| Postman | API development and endpoint testing. |
| Git | Source control and version management. |
| GitHub | Remote repository hosting and collaboration. |

### Install Dependencies from package.json

For an existing checkout, individual packages do not need to be installed manually.

Run:

```bash
# Backend
cd server
npm install
```

Open a separate terminal:

```bash
# Frontend
cd client/client
npm install
```

The package managers install the dependencies recorded in their respective `package.json` files.

The `package.json` and lock files are the source of truth for the exact installed package versions.

---

## Application Architecture

TeamPulse follows a client-server architecture.

```text
                         USER
                           |
                           v
                   REACT FRONTEND
                    (Vite + CSS)
                           |
                     HTTP Requests
                           |
                           v
                    EXPRESS BACKEND
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
       AUTH             REVIEWS             AI
       ROUTES            ROUTES           ROUTES
          |                |                |
          +----------------+----------------+
                           |
                    +------+------+
                    |             |
                    v             v
               SUPABASE DB     GROQ AI
               (PostgreSQL)     API
```

### Application Workflow

1. The user accesses the React frontend.
2. The user signs in through the demo authentication system.
3. The frontend communicates with the Express backend through HTTP requests.
4. The backend performs authentication checks, role authorization, validation, and database operations.
5. Supabase PostgreSQL stores employee and monthly review information.
6. When an AI feature is requested, the backend retrieves the relevant records and communicates with Groq.
7. The generated response is returned to the frontend.

Secret credentials are maintained on the backend and are not exposed in the React application.

---

## Project Structure

```text
TeamPulse/
│
├── client/
│   └── client/
│       ├── public/
│       │
│       ├── src/
│       │   ├── components/
│       │   │   ├── ManagerAIWidget.jsx
│       │   │   └── ManagerAIWidget.css
│       │   │
│       │   ├── pages/
│       │   │   ├── Login.jsx
│       │   │   ├── ManagerDashboard.jsx
│       │   │   ├── EmployeeDashboard.jsx
│       │   │   └── ReviewForm.jsx
│       │   │
│       │   ├── services/
│       │   │   └── api.js
│       │   │
│       │   ├── styles/
│       │   │   └── global.css
│       │   │
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       ├── package.json
│       └── vite.config.js
│
├── server/
│   ├── config/
│   │   ├── env.js
│   │   └── supabase.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── manager.controller.js
│   │   ├── review.controller.js
│   │   ├── ai.controller.js
│   │   └── aiChat.controller.js
│   │
│   ├── middleware/
│   │   ├── demoAuth.js
│   │   ├── authorizeRoles.js
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── manager.routes.js
│   │   ├── review.routes.js
│   │   ├── ai.routes.js
│   │   └── aiChat.routes.js
│   │
│   ├── services/
│   │   └── groq.service.js
│   │
│   ├── validators/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

The structure describes the main application modules. Individual files may vary as development continues.

---

## Frontend Routes

The React application uses React Router for client-side navigation.

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/login` | Public | Demo login page |
| GET | `/manager` | Manager | Manager dashboard and employee directory |
| GET | `/manager/reviews/:employeeId` | Manager | Monthly review form for a selected employee |
| GET | `/employee` | Employee | Employee performance dashboard |

### Route Details

**1. `/login`**

Allows a demo user to sign in using an email address.

**2. `/manager`**

Displays the manager workspace, including:

- Employee directory.
- Employee search.
- Review actions.
- AI performance analysis.
- Floating TeamPulse AI chatbot.

**3. `/manager/reviews/:employeeId`**

Displays the monthly review form for the selected employee. The employee ID is passed as a URL parameter.

The TeamPulse AI chatbot is also available on this page through the floating chat interface.

**4. `/employee`**

Displays the logged-in employee's performance history, monthly scores, and manager feedback.

The chatbot is manager-only and is not displayed in the employee workspace.

Protected frontend routes use the application's demo session information. Backend authorization is also applied to protected API requests.

---

## Backend API Reference

Base URL:

```text
http://localhost:5000/api
```

All API endpoints below use the `/api` prefix.

### 1. Health Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/health` | Public | Checks API server availability |
| GET | `/health/database` | Public | Checks database connectivity |

**Database health check**

```http
GET /api/health/database
```

Returns database connectivity information and the employee count.

### 2. Authentication Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/demo-login` | Public | Authenticates a demo user using an email address |

**Demo login**

```http
POST /api/auth/demo-login
Content-Type: application/json
```

Request body:

```json
{
  "email": "manager@teampulse.demo"
}
```

Example employee login:

```json
{
  "email": "john@teampulse.demo"
}
```

The server looks up the corresponding employee record and returns the demo user information.

### 3. Manager Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/manager/employees` | Manager | Retrieves the employee directory |

**Retrieve employees**

```http
GET /api/manager/employees
```

Required header:

```http
x-demo-user-id: MANAGER_UUID
```

Returns the employee records available to the manager dashboard.

### 4. Review Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/reviews` | Manager | Creates a monthly employee performance review |
| GET | `/reviews` | Manager | Retrieves all performance reviews |
| GET | `/reviews/employee/:employeeId` | Employee / Manager | Retrieves an employee's performance history |

#### Create a Monthly Review

```http
POST /api/reviews
Content-Type: application/json
x-demo-user-id: MANAGER_UUID
```

Request body:

```json
{
  "employeeId": "EMPLOYEE_UUID",
  "reviewMonth": "2026-12-01",
  "outputQuality": 4,
  "attendance": 5,
  "teamwork": 4,
  "comment": "Consistently delivers quality work and collaborates well with the team."
}
```

Validation rules:

- Employee ID must be a valid UUID.
- Review month must use the `YYYY-MM-01` format.
- Scores must be between 1 and 5.
- Comments must contain between 5 and 2000 characters.
- An employee cannot review themselves.
- Only one review per employee per month is allowed.

A duplicate employee-month review returns HTTP `409 Conflict`.

#### Retrieve All Reviews

```http
GET /api/reviews
```

Required header:

```http
x-demo-user-id: MANAGER_UUID
```

Returns the review records, including associated employee and manager information.

#### Retrieve an Employee's Review History

```http
GET /api/reviews/employee/EMPLOYEE_UUID
```

Required header:

```http
x-demo-user-id: USER_UUID
```

Access rules:

- Employees can retrieve their own performance history.
- Managers can retrieve employee performance history.

### 5. AI Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/ai/test` | Manager | Tests the AI integration |
| GET | `/ai/analyze/:employeeId` | Manager | Generates an employee performance analysis |
| POST | `/ai/chat` | Manager | Sends a question to the TeamPulse AI Assistant |

#### Test AI Integration

```http
GET /api/ai/test
```

Required header:

```http
x-demo-user-id: MANAGER_UUID
```

#### Analyze Employee Performance

```http
GET /api/ai/analyze/EMPLOYEE_UUID
```

Required header:

```http
x-demo-user-id: MANAGER_UUID
```

The endpoint retrieves the employee's performance records and uses Groq AI to generate an analytical report.

The analysis includes:

- Summary.
- Trend.
- Strengths.
- Areas for improvement.
- Recommendations.
- Consistency flags.
- Disclaimer.

The analysis considers the available review history. If there is insufficient historical data, the trend may be reported as `insufficient_data`.

#### TeamPulse AI Chatbot

```http
POST /api/ai/chat
Content-Type: application/json
x-demo-user-id: MANAGER_UUID
```

Request body:

```json
{
  "question": "Which employees have not received a review this month?"
}
```

Example response:

```json
{
  "answer": "Here is the review completion information based on the available TeamPulse records...",
  "outOfScope": false
}
```

An out-of-scope question returns a restricted-scope response:

```json
{
  "answer": "I can only help with questions about TeamPulse employees, monthly reviews, performance scores, feedback, and team performance. Please ask a question related to your TeamPulse data.",
  "outOfScope": true
}
```

**Chatbot processing workflow:**

1. The manager submits a question through the floating chat widget.
2. The frontend sends the question to `/api/ai/chat`.
3. The backend verifies manager access.
4. Groq AI classifies whether the question is within the supported TeamPulse scope.
5. Out-of-scope questions are rejected.
6. For an in-scope question, the backend retrieves employee and monthly review records from Supabase.
7. The backend constructs a restricted prompt using the retrieved data.
8. Groq generates the response.
9. The backend returns the answer to the frontend.
10. The chat widget displays the response.

The chatbot is not intended to function as a general-purpose AI assistant. It is designed to answer questions using the TeamPulse application data supplied to it.

---

## Database Design

TeamPulse uses Supabase PostgreSQL as its relational database.

### Employees Table

Stores employee and manager information.

| Column | Type | Description |
|---|---|---|
| `id` | UUID | Primary key |
| `name` | VARCHAR(100) | Employee name |
| `email` | VARCHAR(255) | Unique email address |
| `department` | VARCHAR(100) | Department |
| `role` | VARCHAR(20) | Manager or employee |
| `created_at` | TIMESTAMPTZ | Record creation timestamp |

### Monthly Reviews Table

Stores monthly performance evaluations.

| Column | Type | Description |
|---|---|---|
| `id` | UUID | Primary key |
| `employee_id` | UUID | Reviewed employee |
| `manager_id` | UUID | Reviewing manager |
| `review_month` | DATE | Review month |
| `output_quality` | SMALLINT | Output quality score |
| `attendance` | SMALLINT | Attendance score |
| `teamwork` | SMALLINT | Teamwork score |
| `comment` | TEXT | Written feedback |
| `created_at` | TIMESTAMPTZ | Review creation timestamp |

### Database Constraints

- Employee email addresses must be unique.
- Roles are restricted to `manager` and `employee`.
- Performance scores must be between 1 and 5.
- Review comments must satisfy the defined length constraint.
- Each employee can have only one review per month.
- Review dates must be the first day of the month.
- Employees cannot review themselves.

Indexes are created on employee, manager, and review-month columns to support common queries.

Row Level Security (RLS) is enabled on both tables. The current backend uses a Supabase server-side secret key, so application-level authorization remains important.

---

## Environment Configuration

Create a `.env` file inside the `server/` directory.

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY

GROQ_API_KEY=YOUR_GROQ_API_KEY
GROQ_MODEL=openai/gpt-oss-20b
```

Replace the placeholder values with your own credentials.

**Important:**

- Never commit `.env` files.
- Never expose Supabase secret keys in frontend code.
- Never expose Groq API keys in frontend code.
- Keep all private credentials on the backend.

---

## Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- Supabase account
- Groq API key
- Postman (recommended for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/Saibal002/TeamPulse.git
```

Navigate into the project:

```bash
cd TeamPulse
```

### 2. Configure the Database

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute the SQL statements from:

```text
database/schema.sql
```

4. Configure the Supabase project URL and secret key in the backend `.env` file.

### 3. Configure the Backend

Open a terminal:

```bash
cd server
npm install
```

Create and configure the `.env` file.

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Configure the Frontend

Open a second terminal and navigate to the actual Vite application:

```bash
cd client/client
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Keep both development servers running while using the application.

---

## Testing API Endpoints

Postman can be used to test the backend independently of the frontend.

### Demo Manager Account

```text
manager@teampulse.demo
```

### Demo Employee Account

```text
john@teampulse.demo
```

### Recommended Testing Sequence

1. Check API health using `GET /api/health`.
2. Check database connectivity using `GET /api/health/database`.
3. Authenticate using `POST /api/auth/demo-login`.
4. Copy the returned manager UUID.
5. Use the manager UUID in the `x-demo-user-id` header.
6. Retrieve employees using `GET /api/manager/employees`.
7. Create a monthly review using `POST /api/reviews`.
8. Retrieve all reviews using `GET /api/reviews`.
9. Retrieve an employee's history using `GET /api/reviews/employee/:employeeId`.
10. Test AI connectivity using `GET /api/ai/test`.
11. Generate a performance analysis using `GET /api/ai/analyze/:employeeId`.
12. Test the chatbot using `POST /api/ai/chat`.
13. Test an unrelated question and verify that it is rejected as out of scope.

For chatbot testing, use:

```http
POST /api/ai/chat
```

Example request body:

```json
{
  "question": "Summarize the performance of employees in the Engineering department."
}
```

Use the manager UUID in the request header.

---

## AI Integration

TeamPulse uses Groq AI through a backend service.

The AI integration has two primary capabilities.

### 1. Employee Performance Analysis

The performance analysis feature retrieves relevant employee review records and sends them to Groq for structured analysis.

General workflow:

1. A manager requests an employee analysis.
2. The backend retrieves the employee's available review history.
3. The backend constructs an analysis prompt.
4. Groq generates a structured analytical response.
5. The backend processes the response.
6. The frontend displays the analysis report.

### 2. TeamPulse AI Assistant

The chatbot extends the AI functionality with a conversational interface.

Its main purpose is to make employee performance information easier for managers to access without manually navigating multiple records.

Examples of supported questions:

- Which employees have not been reviewed this month?
- Show employees with an average performance score below 3.
- Summarize the performance of a particular employee.
- Which employees have improving or declining scores?
- What are the common areas for improvement?
- Summarize the feedback recorded for an employee.
- Suggest constructive feedback based on an employee's review history.

The chatbot uses a scope-classification step before processing the database context. It is designed to reject unrelated questions and answer only from the supplied TeamPulse records.

**AI limitations and responsible use**

- AI responses may contain inaccuracies.
- Results depend on the completeness and accuracy of stored review records.
- A trend should not be inferred when insufficient historical data exists.
- AI recommendations are informational and must be reviewed by a manager.
- The AI must not independently make employment decisions.
- Groq is an external AI inference provider; relevant prompts and supplied database context are transmitted to it for processing.

---

## Security Considerations

**Current authentication is intended for demonstration and development purposes only.**

The current implementation uses:

- Email-based demo login.
- Session storage in the frontend.
- A custom `x-demo-user-id` request header.
- Backend role checks.
- A Supabase server-side secret key.

The demo user ID header is not secure authentication because a client can spoof it. Frontend route protection and session storage are also not sufficient security boundaries.

The Supabase secret key has elevated database privileges and must remain exclusively on the server.

Although Row Level Security is enabled on the database tables, the current backend uses a privileged server-side key. Therefore, database RLS alone does not enforce the application's end-user authorization model.

The chatbot also sends relevant database context to Groq for inference. Only data needed for the intended AI functionality should be supplied.

Before production deployment, the application should implement:

- Supabase Auth or another secure authentication provider.
- Verified access tokens.
- Server-side identity verification.
- Proper authorization policies.
- Least-privilege database access.
- Production-ready RLS policies.
- Secure session handling.
- Input validation and output handling.
- Appropriate AI data-minimization controls.
- Production environment configuration and deployment practices.

---

## Future Improvements

Potential future enhancements include:

- Secure authentication and user registration.
- Employee profile management.
- Review editing and audit history.
- Performance charts and dashboards.
- Department-level analytics.
- Review reminders and notifications.
- Exportable performance reports.
- More advanced AI trend analysis.
- Improved chatbot conversation history.
- Automated test coverage.
- Production deployment.

---

## Author

**Saibal Chakraborty**

GitHub: [@Saibal002](https://github.com/Saibal002)

Repository: [TeamPulse](https://github.com/Saibal002/TeamPulse)

---

## License

A license has not yet been specified for this project.