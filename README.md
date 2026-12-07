# Task Manager Plus

A semester-project version of the Vistula Task Manager. It keeps the original assignment separate and adds a Java REST backend, persistent SQL storage, task categories, priorities, statuses, due dates, and filters.

## Team contributions

Before final submission, add both team members' names and the work each person actually completed. Use Git commits and pull requests to demonstrate collaboration. The current repository history shows contributions from the SoundwaveTheSuperior account; add the other member's real contribution after confirming it with them.

## Features

- Create, view, edit, and delete tasks
- Set a category, priority, status, and due date
- Search by task title, description, or category
- Filter by status and priority
- Save tasks in a database
- Use the web interface and REST API from the same application

## Technology

- Java 21 and Spring Boot 3.5.16
- Spring Web, Spring Data JPA, and Bean Validation
- H2 file database for local use
- PostgreSQL through environment-based configuration for deployment
- HTML, CSS, and JavaScript frontend served by Spring Boot

## Run locally

Prerequisites: JDK 21 and Maven 3.6.3 or later.

From the repository root, run:

```bash
mvn spring-boot:run
```

Open <http://localhost:8080>. The local database is stored under `./data/` and remains available after restarting the application.

## REST API
Detailed endpoint documentation and request examples are available in [docs/api.md](docs/api.md).
Base URL: `http://localhost:8080/api/tasks`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; optional `q`, `status`, and `priority` filters |
| GET | `/api/tasks/{id}` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| PATCH | `/api/tasks/{id}/status?status=DONE` | Change task status |
| DELETE | `/api/tasks/{id}` | Delete a task |

Example request:

```json
{
  "title": "Prepare project presentation",
  "description": "Review the API and database diagram",
  "category": "University",
  "priority": "HIGH",
  "dueDate": "2027-01-02"
}
```

Allowed statuses: `TODO`, `IN_PROGRESS`, `DONE`. Allowed priorities: `LOW`, `MEDIUM`, `HIGH`.

## Database and deployment

For local work, Spring Boot uses an H2 file database at `./data/taskmanager`. The app can also use PostgreSQL when `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD` are configured. Do not commit credentials.

The deployed application is available at [https://task-manager-it-semester-production.up.railway.app/](https://task-manager-it-semester-production.up.railway.app/). It runs on Railway's free tier and may sleep when idle, so the first request after a pause can take longer to load. Persistent database storage on the hosted service still needs to be confirmed in Railway; local H2 persistence has been checked by restarting the app.

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Collaboration

Use a new semester-project repository. Keep the original `vistula-task-manager` assignment unchanged. Both students should contribute through commits and pull requests; document the actual division of work here.

## Screenshots

Add screenshots of the running application here before final submission. The screenshots should show the real interface and avoid exposing information the team does not want publicly visible.

## Verification

The application was run locally, and manual checks confirmed that the task controls work and locally saved tasks remain after restarting the app. The deployed application opened successfully. A temporary task was created in the hosted application, remained after a browser refresh, and was then deleted. The hosted REST API and persistence across a Railway redeployment or restart have not yet been verified.

## Status

The application is implemented and deployed. The hosted interface and task persistence after a browser refresh have been checked. The hosted REST API and persistence across a Railway redeployment or restart still need verification. Before submitting in Platon, add screenshots of the real application and document each team member's actual contribution. The repository history currently shows contributions from the SoundwaveTheSuperior account.

