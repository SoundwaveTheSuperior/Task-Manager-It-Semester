# Task Manager Plus

A semester-project version of the Vistula Task Manager. It keeps the original assignment separate and adds a Java REST backend, persistent SQL storage, task categories, priorities, statuses, due dates, and filters.

## Team

- Team member 1 (add name and contribution)
- Team member 2 (add name and contribution)

Before submission, add each team member name and actual contribution.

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

For local work, Spring Boot uses an H2 file database. For PostgreSQL hosting, set `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD` in the host's environment settings. Do not commit credentials.

The deployed application is available at [https://task-manager-it-semester-production.up.railway.app/](https://task-manager-it-semester-production.up.railway.app/). The Railway free plan may put the service to sleep when idle, so the first request after a pause can take longer to load.

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Collaboration

Use a new semester-project repository. Keep the original `vistula-task-manager` assignment unchanged. Both students should contribute through commits and pull requests; document the actual division of work here.

## Status

The application is deployed and accessible at the URL above. Add actual screenshots, both team members' names and contributions, and verified run/API results before submitting in Platon.

