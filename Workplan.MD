# Project: WorkPulse

**WorkPulse** is an Employee Productivity, Attendance, and Leave Management System where employees can log work, mark attendance, apply for leave, and managers/admins can monitor teams and reports.

---

# Phase 1: Requirement Gathering

## Actors (Users)

### 1. Employee

#### Capabilities

* Register/Login
* Check-In
* Check-Out
* Add Daily Work Logs
* Edit Own Work Logs
* Apply for Leave
* View Own Dashboard
* View Own Attendance History
* View Leave Status

---

### 2. Manager

#### Capabilities

* Login
* View Team Members
* View Team Attendance
* View Team Work Logs
* Approve Leave Requests
* Reject Leave Requests
* View Team Dashboard
* View Pending Approvals

---

### 3. Admin / HR

#### Capabilities

* Login
* Create Teams
* Create Users
* View All Employees
* View All Attendance
* View All Work Logs
* View All Leave Requests
* View Organization Dashboard

---

# Functional Requirements

## Authentication Module

* User Registration
* User Login
* JWT Authentication
* Password Encryption
* Role-Based Access Control (RBAC)

---

## Attendance Module

* Daily Check-In
* Daily Check-Out
* Calculate Working Hours
* Late Check-In Detection
* Missing Check-Out Handling
* Attendance History

---

## Work Log Module

* Create Work Log
* Update Work Log
* Delete Work Log
* View Work Logs

### Filters

* Date
* Project
* Status
* Employee

### Additional Features

* Pagination

---

## Leave Management Module

* Apply Leave
* Approve Leave
* Reject Leave
* Leave Balance Management
* Prevent Overlapping Leave Requests
* Prevent Past-Date Leave Requests
* Prevent Negative Leave Balance

---

## Dashboard & Reporting Module

### Employee Dashboard

* Present Days
* Weekly Hours
* Pending Tasks
* Blocked Tasks
* Leave Balance

### Manager Dashboard

* Team Attendance
* Team Hours
* Pending Leave Requests
* Under Loggers
* Blocked Tasks

### Admin Dashboard

* Total Employees
* Total Teams
* Attendance Percentage
* Total Hours Worked
* Pending Requests

---

# Non-Functional Requirements

## Security

* JWT Authentication
* Password Hashing
* Protected APIs
* Server-Side Authorization

## Performance

* API Response Time < 1 Second
* Pagination
* Database Indexing

## Scalability

* Modular Architecture
* Separate Collections
* Service Layer Pattern

## Maintainability

* Clean Folder Structure
* Reusable Components
* Proper Error Handling

---

# Database Collections (MongoDB)

1. users
2. teams
3. attendances
4. worklogs
5. leaveRequests

---

# APIs Required

## Authentication APIs

```http
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

## Attendance APIs

```http
POST /api/attendance/checkin
POST /api/attendance/checkout
GET /api/attendance/my
GET /api/attendance/team
```

## Work Log APIs

```http
POST /api/worklogs
GET /api/worklogs
PUT /api/worklogs/:id
DELETE /api/worklogs/:id
```

## Leave APIs

```http
POST /api/leaves
GET /api/leaves/my
GET /api/leaves/team
PATCH /api/leaves/:id/approve
PATCH /api/leaves/:id/reject
```

## Dashboard APIs

```http
GET /api/dashboard/me
GET /api/dashboard/team
GET /api/dashboard/admin
```

---

# Frontend Pages Required

## Authentication

* Login Page
* Register Page

## Employee

* Employee Dashboard
* Attendance Page
* Work Log Page
* Leave Management Page
* Profile Page

## Manager

* Manager Dashboard
* Team Management Page
* Leave Approval Page

## Admin

* Admin Dashboard
* Team Management Page
* User Management Page

---

# Technology Stack

| Layer          | Technology                      |
| -------------- | ------------------------------- |
| Frontend       | React.js + Tailwind CSS         |
| Backend        | Node.js + Express.js            |
| Database       | MongoDB + Mongoose              |
| Authentication | JWT + bcrypt                    |
| Deployment     | Vercel + Render + MongoDB Atlas |

---

# Development Roadmap

## Phase 1 ✅ Requirement Gathering

## Phase 2 → High-Level Design (HLD)

## Phase 3 → ER Diagram

## Phase 4 → MongoDB Schema Design

## Phase 5 → Project Setup

## Phase 6 → Authentication APIs

## Phase 7 → RBAC Middleware

## Phase 8 → Attendance APIs

## Phase 9 → Work Log APIs

## Phase 10 → Leave APIs

## Phase 11 → Dashboard APIs

## Phase 12 → React Frontend

## Phase 13 → Deployment

## Phase 14 → README & Demo Video

---

# Immediate Next Steps

✅ Requirements Completed

➡️ Phase 2: High-Level Design (HLD)

➡️ Phase 3: ER Diagram

➡️ Phase 4: MongoDB Schema Design

➡️ Phase 5: Backend Development





# 🚀 WorkPulse - Development Roadmap

## Phase 1: Requirement Gathering ✅

### Objective

Understand the business requirements, user roles, features, and system expectations.

### Deliverables

* Project Scope Document
* User Roles & Permissions
* Functional Requirements
* Non-Functional Requirements
* API Requirements
* Technology Stack Selection

### Output

* Requirements Document
* Project Plan

---

## Phase 2: High-Level Design (HLD)

### Objective

Design the overall system architecture and define how each component interacts.

### Tasks

* Define System Architecture
* Identify Application Layers
* Define Frontend and Backend Modules
* Define Data Flow
* Define Authentication Flow

### Deliverables

* Architecture Diagram
* Module Breakdown
* Request-Response Flow Diagram

### Output

* HLD Document

---

## Phase 3: ER Diagram

### Objective

Design the relationships between the collections and identify data dependencies.

### Tasks

* Identify Entities
* Define Relationships
* Define Cardinality
* Identify Primary References

### Collections

* Users
* Teams
* Attendances
* WorkLogs
* LeaveRequests

### Deliverables

* ER Diagram
* Relationship Documentation

### Output

* Final Data Model

---

## Phase 4: MongoDB Schema Design

### Objective

Convert the ER Diagram into MongoDB collections and Mongoose schemas.

### Tasks

* Create Collection Structures
* Define Schema Fields
* Define References
* Add Validations
* Add Indexes

### Deliverables

* User Schema
* Team Schema
* Attendance Schema
* WorkLog Schema
* LeaveRequest Schema

### Output

* Mongoose Models

---

## Phase 5: Project Setup

### Objective

Initialize the project and establish the folder structure.

### Tasks

* Create Frontend Project
* Create Backend Project
* Configure Environment Variables
* Configure MongoDB Connection
* Configure Git Repository
* Setup Basic Routing

### Deliverables

* Project Structure
* Environment Configuration

### Output

* Running Boilerplate Application

---

## Phase 6: Authentication APIs

### Objective

Implement authentication and user management.

### Tasks

* User Registration
* User Login
* JWT Token Generation
* Password Encryption
* Get Logged-In User Profile

### APIs

```http id="qgbfgu"
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Output

* Authentication Module

---

## Phase 7: RBAC (Role-Based Access Control)

### Objective

Secure APIs and implement role-based authorization.

### Roles

* Employee
* Manager
* Admin

### Tasks

* JWT Verification Middleware
* Role Middleware
* Route Protection
* Data Access Restrictions

### Output

* Secure API Authorization Layer

---

## Phase 8: Attendance APIs

### Objective

Manage employee attendance and working hours.

### Features

* Daily Check-In
* Daily Check-Out
* Calculate Working Hours
* Late Check-In Detection
* Missing Check-Out Handling
* Attendance History

### APIs

```http id="8x6p8k"
POST /api/attendance/checkin
POST /api/attendance/checkout
GET  /api/attendance/my
GET  /api/attendance/team
```

### Output

* Attendance Management Module

---

## Phase 9: Work Log APIs

### Objective

Manage daily task logging and productivity tracking.

### Features

* Create Work Log
* Update Work Log
* Delete Work Log
* View Work Logs
* Search and Filtering
* Pagination

### APIs

```http id="d1rv2u"
POST   /api/worklogs
GET    /api/worklogs
PUT    /api/worklogs/:id
DELETE /api/worklogs/:id
```

### Output

* Work Log Management Module

---

## Phase 10: Leave APIs

### Objective

Implement leave application and approval workflow.

### Features

* Apply Leave
* Approve Leave
* Reject Leave
* Leave Balance Management
* Overlapping Leave Validation
* Past Date Validation

### APIs

```http id="g4yeef"
POST  /api/leaves
GET   /api/leaves/my
GET   /api/leaves/team
PATCH /api/leaves/:id/approve
PATCH /api/leaves/:id/reject
```

### Output

* Leave Management Module

---

## Phase 11: Dashboard APIs

### Objective

Provide reporting and analytics for employees, managers, and administrators.

### Employee Dashboard

* Present Days
* Weekly Hours
* Pending Tasks
* Blocked Tasks
* Leave Balance

### Manager Dashboard

* Team Attendance
* Team Hours
* Pending Approvals
* Under Loggers
* Blocked Tasks

### Admin Dashboard

* Total Employees
* Total Teams
* Attendance Percentage
* Total Hours
* Pending Requests

### APIs

```http id="lcb9lf"
GET /api/dashboard/me
GET /api/dashboard/team
GET /api/dashboard/admin
```

### Output

* Reporting and Analytics Module

---

## Phase 12: React Frontend

### Objective

Build the user interface and integrate backend APIs.

### Pages

* Login
* Register
* Employee Dashboard
* Attendance Page
* Work Log Page
* Leave Management Page
* Manager Dashboard
* Admin Dashboard
* Team Management Page
* Profile Page

### Tasks

* Routing
* State Management
* API Integration
* Form Validation
* Protected Routes
* Responsive UI

### Output

* Fully Functional Frontend

---

## Phase 13: Deployment

### Objective

Deploy the application for public access.

### Frontend

* Vercel

### Backend

* Render

### Database

* MongoDB Atlas

### Tasks

* Environment Configuration
* Production Build
* Deployment Verification

### Output

* Live Application URL

---

## Phase 14: README & Demo Video

### Objective

Document the project and demonstrate functionality.

### README

* Project Overview
* Technology Stack
* Architecture
* ER Diagram
* Installation Steps
* API Documentation
* Assumptions
* Trade-Offs
* Future Enhancements

### Demo Video (3-5 Minutes)

* Project Introduction
* Architecture Walkthrough
* Database Design
* Feature Demonstration
* Code Walkthrough

### Output

* GitHub Repository
* README Documentation
* Demo Video
* Final Submission Package

---

# Execution Sequence

```text
Phase 1  → Requirement Gathering ✅
Phase 2  → High-Level Design (HLD)
Phase 3  → ER Diagram
Phase 4  → MongoDB Schema Design
Phase 5  → Project Setup
Phase 6  → Authentication APIs
Phase 7  → RBAC Middleware
Phase 8  → Attendance APIs
Phase 9  → Work Log APIs
Phase 10 → Leave APIs
Phase 11 → Dashboard APIs
Phase 12 → React Frontend
Phase 13 → Deployment
Phase 14 → README & Demo Video
```
