# TeamPulse — Employee Performance Management System

TeamPulse is a full-stack employee performance management application designed to simplify monthly performance reviews, feedback tracking, and performance analysis.

The application provides separate workspaces for managers and employees. Managers can evaluate employees across multiple performance criteria, submit monthly reviews, and use AI-powered analysis to understand performance patterns. Employees can access their personal performance history and review feedback through a centralized dashboard.

The project is built using React, Node.js, Express, Supabase PostgreSQL, and Groq AI.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Frontend Routes](#frontend-routes)
- [Backend API Reference](#backend-api-reference)
- [Database Design](#database-design)
- [Environment Configuration](#environment-configuration)
- [Installation and Setup](#installation-and-setup)
- [Testing API Endpoints](#testing-api-endpoints)
- [AI Performance Analysis](#ai-performance-analysis)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)

---

## Features

### Manager Workspace

- View the employee directory.
- Search employees by name or department.
- Submit monthly performance reviews.
- Evaluate employees across three performance criteria:
  - Output Quality
  - Attendance
  - Teamwork
- Assign scores on a scale of 1–5.
- Provide written performance feedback.
- Prevent duplicate reviews for the same employee and month.
- Generate AI-powered employee performance analysis.

### Employee Workspace

- Access a personal performance dashboard.
- View monthly performance history.
- Review individual performance scores.
- Read manager feedback.
- Track performance over time.

### AI-Powered Performance Analysis

TeamPulse integrates Groq AI to provide an additional analytical layer over employee performance records.

The analysis can provide:

- Performance summaries.
- Performance trend identification.
- Employee strengths.
- Areas for improvement.
- Actionable recommendations.
- Potential inconsistencies between scores and written feedback.

AI-generated analysis is intended to assist managers in understanding performance data. It does not make employment decisions or replace human judgment.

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
## Dependencies & Libraries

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
| `groq-sdk` | Integrates Groq AI for performance analysis. |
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

### Install Everything from package.json

For an existing checkout, you do not need to install every package individually.

Run:

```bash
# Backend
cd server
npm install

# Frontend — open a separate terminal
cd client/client
npm install
```

The package managers will install the dependencies recorded in their respective `package.json` files.


## Application Architecture

TeamPulse follows a client-server architecture.

```text
                  USER
                    |
                    v
           REACT FRONTEND
             (Vite + CSS)
                    |
                    | HTTP Requests
                    v
            EXPRESS BACKEND
                    |
          +---------+---------+
          |         |         |
          v         v         v
       AUTH      REVIEWS     AI
       ROUTES     ROUTES    ROUTES
          |         |         |
          +---------+---------+
                    |
             +------+------+
             |             |
             v             v
       SUPABASE DB       GROQ AI
       (PostgreSQL)      API
```

The frontend communicates with the Express backend through HTTP requests.

The backend handles authentication checks, validation, database operations, and AI integration. Secret credentials are kept on the server and are not exposed to the React application.

---

## Project Structure

```text
TeamPulse/
│
├── client/
│   └── client/
│       ├── public/
│       ├── src/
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
│   │   └── ai.controller.js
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
│   │   └── ai.routes.js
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

*The structure above describes the main application modules; individual files may vary as development continues.*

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

Displays the manager workspace, including the employee directory, employee search, review actions, and AI analysis.

**3. `/manager/reviews/:employeeId`**

Displays the monthly review form for the selected employee. The employee ID is passed as a URL parameter.

**4. `/employee`**

Displays the logged-in employee's performance history, monthly scores, and manager feedback.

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

- Summary
- Trend
- Strengths
- Areas for improvement
- Recommendations
- Consistency flags
- Disclaimer

The analysis considers the available recent review history. If there is insufficient historical data, the trend may be reported as `insufficient_data`.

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

**Important:** Never commit `.env` files or expose secret keys in frontend code.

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

---

## AI Performance Analysis

The AI integration uses Groq's API through a backend service.

The general workflow is:

1. A manager requests an employee analysis.
2. The backend retrieves the employee's recent review records.
3. The backend constructs an analysis prompt using the available review data.
4. Groq generates a structured analytical response.
5. The backend processes the response.
6. The frontend displays the analysis report.

The AI provides decision-support information rather than making automated employment decisions.

---

## Security Considerations

**Current authentication is intended for demonstration and development purposes only.**

The current implementation uses:

- Email-based demo login.
- Session storage in the frontend.
- A custom `x-demo-user-id` request header.
- Backend role checks.
- A Supabase server-side secret key.

The demo user ID header is not secure authentication because a client can spoof it. The Supabase secret key also has elevated database privileges and must remain exclusively on the server.

Before production deployment, the application should implement:

- Supabase Auth or another secure authentication provider.
- Verified access tokens.
- Server-side identity verification.
- Proper authorization policies.
- Least-privilege database access.
- Production-ready RLS policies.
- Secure session handling.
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