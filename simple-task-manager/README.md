# Simple Task Manager

A modern, responsive web-based Task Management application built using **Vue 3**, **Vite**, **Pinia**, and **Tailwind CSS v4**.

The application allows users to create, view, update, search, filter and delete tasks while persisting data in the browser's Local Storage. The project has been designed using scalable frontend architecture and enterprise development practices.

---

## Features

### Task Management

- Create a new task
- Edit an existing task
- Delete a task with confirmation
- Mark task as Pending or Completed
- View all tasks in a responsive table

### Dashboard

- Total Tasks
- Pending Tasks
- Completed Tasks
- Overdue Tasks

### Search & Filtering

- Search tasks by Title or Description
- Filter by Status
- Automatic statistics update

### User Experience

- Responsive UI
- Reusable Design System
- Confirmation Dialog
- Toast Notifications
- Form Validation
- Local Storage persistence

---

# Technology Stack

| Technology   | Version |
| ------------ | ------- |
| Vue          | 3       |
| Vite         | Latest  |
| Pinia        | Latest  |
| Vue Router   | 4       |
| Tailwind CSS | v4      |
| Heroicons    | Latest  |
| ESLint       | Latest  |
| Prettier     | Latest  |

---

# Project Architecture

```
src
│
├── assets
│
├── components
│   ├── base
│   ├── common
│   └── task
│
├── constants
│
├── repositories
│
├── router
│
├── services
│
├── stores
│
├── utils
│
├── views
│
└── App.vue
```

The project follows a layered architecture to ensure maintainability and separation of concerns.

---

# Architecture Overview

```
Vue Components
        │
        ▼
Dashboard (Orchestrator)
        │
        ▼
Pinia Store
        │
        ▼
Repository Layer
        │
        ▼
Browser Local Storage
```

### Component Responsibilities

#### Dashboard

- Coordinates UI
- Opens and closes dialogs
- Calls Store actions
- Handles user events

#### Task Form

- Collects user input
- Performs validation
- Emits events
- Does not know about Store or Local Storage

#### Pinia Store

- Maintains application state
- Implements business logic
- Communicates with Repository

#### Repository

- Abstracts persistence layer
- Handles CRUD operations
- Can easily be replaced with REST APIs in future

---

# Design Decisions

Several architectural decisions were made to keep the project scalable and maintainable.

### Repository Pattern

Instead of allowing components to access Local Storage directly, a Repository layer abstracts all persistence operations.

Benefits:

- Easy migration to REST API
- Better testability
- Separation of concerns

---

### Centralized State Management

Pinia acts as the application's single source of truth.

Responsibilities include:

- CRUD operations
- Search
- Filtering
- Sorting
- Statistics

---

### Event-Driven Components

Reusable components emit events rather than directly interacting with the Store.

Example:

```
TaskForm
    │
emit("submit")
    │
CreateTaskModal
    │
emit("submit")
    │
Dashboard
    │
Store
```

This improves reusability and keeps components loosely coupled.

---

### Reusable Design System

A reusable UI component library was developed consisting of:

- BaseButton
- BaseInput
- BaseTextarea
- BaseDatePicker
- BaseCard
- BaseModal
- BaseBadge
- BaseLoader
- BaseEmptyState
- BaseIconButton

These components ensure consistency throughout the application.

---

# Local Storage

Application data is stored inside the browser using Local Storage.

Key used:

```
simple-task-manager
```

This provides persistence across browser refreshes.

---

# Form Validation

The application validates:

- Required Title
- Required Description
- Required Due Date
- Title length
- Description length
- Due Date cannot be in the past

---

# Notifications

A centralized Toast Store is implemented using Pinia.

Features include:

- Success messages
- Error messages
- Warning messages
- Automatic dismissal

---

# Installation

Clone the repository.

```bash
git clone <repository-url>
```

Navigate to the project directory.

```bash
cd simple-task-manager
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

---

# Production Build

```bash
npm run build
```

Preview production build.

```bash
npm run preview
```

---

# Linting

```bash
npm run lint
```

---

# Formatting

```bash
npm run format
```

---

# Future Enhancements

The current architecture allows several enhancements with minimal changes.

Examples include:

- REST API integration
- Authentication
- User Management
- Drag & Drop task ordering
- Pagination
- Task Categories
- Priority Levels
- File Attachments
- Dark Mode
- Unit Testing
- E2E Testing
- Internationalization (i18n)

---

# Engineering Principles Followed

- Single Responsibility Principle (SRP)
- Separation of Concerns
- Component Reusability
- Event-driven Communication
- Repository Pattern
- Centralized State Management
- Clean Folder Structure
- Responsive Design
- Maintainable Code
- Scalable Architecture

---
