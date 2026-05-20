# 📋 Premium Task Manager — Full-Stack MEAN Application

A modern, highly responsive, and beautifully designed full-stack **MEAN Stack** (MongoDB, Express, Angular, Node.js) Task Manager application. This project features a stunning glassmorphic UI, rich interactive micro-animations, optimistic UI state updates, priority-based classification, and fluid drag-and-drop task reordering.

---

## 🚀 Key Features

*   **⚡ Complete CRUD Operations**: Add, view, edit inline, toggle completion, and delete tasks dynamically.
*   **🔮 Sleek Glassmorphic UI**: A premium user interface leveraging vanilla CSS, dark gradients, frosted glass backdrops, dynamic hover transitions, and clean typography.
*   **✨ Drag & Drop Reordering**: Native support for interactive task sorting using **Angular CDK Drag & Drop**.
*   **🎯 Optimistic UI Updates**: Instant client-side state modifications when adding or deleting tasks. The interface remains fluid with zero lag, reverting safely only if the server API reports an error.
*   **🏷️ Priority & Status Filtering**:
    *   Classify tasks into **Low**, **Medium**, or **High** priority levels with distinct visual badges.
    *   Filter task views instantly between **All**, **Completed**, and **Pending** tabs.
*   **🛡️ Robust REST API & DB Persistence**: Built with a clean Express routing layer, connected to MongoDB using Mongoose, featuring data sorting (`createdAt` descending).

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend** | Angular 21 | Standalone Components, Angular CDK, Forms, HTTP Client (Fetch configured) |
| **Backend** | Node.js / Express | REST API, Cross-Origin Resource Sharing (CORS), Body-Parser |
| **Database** | MongoDB | Mongoose Object Modeling, Local Document Store |
| **Styling** | Vanilla CSS | CSS Custom Properties (Variables), Responsive Flexbox & Grid, Glassmorphism |

---

## 📁 Project Directory Structure

```text
TaskManager/
├── backend/                       # Express Node.js Backend API
│   ├── models/
│   │   └── task.model.js          # Mongoose Task Schema definition
│   ├── routes/
│   │   └── task.routes.js         # API routes (GET, POST, PUT, DELETE)
│   ├── package.json               # Backend dependencies (express, mongoose, cors)
│   └── server.js                  # App bootstrap & MongoDB connection
│
├── task-manager/                  # Angular 21 Frontend Client
│   ├── src/
│   │   ├── app/
│   │   │   ├── task/              # Task listing component (HTML, CSS, TS)
│   │   │   ├── task.service.ts    # HttpClient operations linking to Backend
│   │   │   └── app.ts             # Main application component bootstrap
│   │   └── styles.css             # App-wide global utility styles
│   └── package.json               # Angular dependencies & build configurations
└── README.md                      # Project documentation
```

---

## ⚡ Architecture Flow

```mermaid
graph LR
    User([User UI Interaction]) --> Component[Angular TaskComponent]
    Component -->|Optimistic Update / HTTP Request| Service[Angular TaskService]
    Service -->|JSON Payload via HTTP| Express[Express API Router]
    Express -->|Query / Mutation| Mongoose[Mongoose Model]
    Mongoose -->|BSON Operation| MongoDB[(MongoDB Database)]
```

---

## ⚙️ Getting Started

### 📋 Prerequisites

Ensure you have the following installed on your local computer:
*   [Node.js](https://nodejs.org/) (v18.x or later recommended)
*   [MongoDB Community Server](https://www.mongodb.com/try/download/community) (running locally on port `27017`)
*   [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)

---

### 1️⃣ Database Setup
Ensure that your local MongoDB instance is running. By default, the backend will connect to:
`mongodb://127.0.0.1:27017/taskmanager`

---

### 2️⃣ Backend Installation & Launch

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   node server.js
   ```
   *The server will start, print `Server running on port 5000`, and establish connection with MongoDB.*

---

### 3️⃣ Frontend Installation & Launch

1. In a new terminal window, navigate to the `task-manager` folder:
   ```bash
   cd task-manager
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the Angular application:
   ```bash
   npm start
   ```
4. Open your browser and visit: [http://localhost:4200](http://localhost:4200)

---

## 🔌 API Endpoints Reference

The backend exposes a highly robust RESTful endpoint structure at base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description | Request Body Example | Response Example |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/tasks` | Fetches all tasks (sorted newest-first). | *None* | `[ { "_id": "...", "title": "Buy groceries", ... } ]` |
| **POST** | `/api/tasks` | Creates a new task record. | `{ "title": "Buy groceries", "priority": "High" }` | `{ "_id": "123", "title": "Buy groceries", ... }` |
| **PUT** | `/api/tasks/:id` | Modifies properties (status or title) of a task. | `{ "completed": true }` or `{ "title": "New Title" }` | `{ "_id": "123", "completed": true, ... }` |
| **DELETE** | `/api/tasks/:id` | Deletes a task by its ID. | *None* | `{ "message": "Deleted" }` |

---

## 📝 Lab Record & Documentation Guide

If you are using this project for an **academic lab record**, structure your write-up as follows:

1.  **Objective**: To design and implement a full-stack Web Application (MEAN Stack) managing tasks, using HTTP client interactions for REST APIs, MongoDB database persistence, and a highly polished UI.
2.  **Hardware & Software Environment**:
    *   **OS**: Windows
    *   **Backend Runtime**: Node.js & Express
    *   **Database**: MongoDB Local Server
    *   **Frontend Framework**: Angular 21
3.  **Key File Snippets to Print**:
    *   `backend/server.js`: Server setup, middleware (CORS/JSON), and MongoDB connection URI.
    *   `backend/models/task.model.js`: Mongoose Schema defining the task dataset structure.
    *   `backend/routes/task.routes.js`: Route endpoints representing complete backend CRUD logic.
    *   `task-manager/src/app/task.service.ts`: Frontend HTTP integration layer.
    *   `task-manager/src/app/task/task.component.ts`: Front-facing controller class featuring optimistic updates and inline edit logic.
    *   `task-manager/src/app/task/task.component.html`: View layer showcasing structural directives (`*ngIf`, `*ngFor`), checkboxes, and custom priority badges.
4.  **Verification**:
    *   Provide screenshots of the running Angular dashboard UI on `localhost:4200`.
    *   Open **MongoDB Compass**, connect to `mongodb://127.0.0.1:27017`, navigate to the `taskmanager` database and the `tasks` collection to show saved records.
