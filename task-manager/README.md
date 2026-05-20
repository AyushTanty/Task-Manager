# TaskManager

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


For your lab record, you should include the following core files, as they demonstrate the complete MEAN stack (MongoDB, Express, Angular, Node.js) flow and the CRUD operations.

1. Backend (Node.js & Express)
These files show how the API is set up and how it interacts with the database:


server.js
: 

server.js
 — The main entry point that connects to MongoDB and sets up the server.

models/task.model.js
: 

task.model.js
 — Defines the Mongoose schema for your tasks.

routes/task.routes.js
: 

task.routes.js
 — Contains the GET, POST, PUT, and DELETE logic.
2. Frontend (Angular)
These files show how the user interface calls the API and displays the data:


task.service.ts
: 

task.service.ts
 — The heart of the frontend CRUD logic using HttpClient.

task.component.ts
: 

task.component.ts
 — The component logic that handles user interactions and updates the UI.

task.component.html
: 

task.component.html
 — The HTML structure for the Task Manager UI.
Recommended Record Structure:
Objective: Create a Simple MEAN Stack Application and Perform All CRUD Operations via API Calls.
Environment Setup: Mention Node.js, Express, MongoDB (Local), and Angular.
Code Snippets: Copy the code from the files listed above.
Screenshots: Include a screenshot of the running application and ideally a screenshot from MongoDB Compass showing the taskmanager database and tasks collection.