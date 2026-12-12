# Team Task Board

A simple board for a student team to manage tasks. IT 371 mini project, project idea 3.

- Add, edit and delete tasks (title, description, person)
- Three columns: To Do, In Progress, Done
- Move a task between columns (arrow buttons, drag-and-drop, or the edit panel)
- Task counts for every column, plus Team and Overview pages

Extras: React frontend calling our own Java API, a real PostgreSQL database, undo after delete,
a person filter, unit tests, and online deployment.

## How it is built

```
Browser ──> React app (Vercel) ──/api/*──> Spring Boot API (Render) ──> PostgreSQL (Neon)
```

| Part | Tech | Folder |
|---|---|---|
| Frontend | React 19, TypeScript, Vite, React Router | `frontend/` |
| Backend | Java 21, Spring Boot 4, Spring Data JPA, Bean Validation | `backend/` |
| Database | PostgreSQL 17, tables created by Flyway migrations | `backend/src/main/resources/db/migration/` |
| API docs | Swagger UI (springdoc) | `/swagger-ui.html` |

### Backend layers

```
backend/src/main/java/com/teamtaskboard/
├── task/     Task entity, TaskStatus enum, TaskRepository, TaskService (all task rules), TaskController
├── member/   Member entity, MemberRepository, MemberController
├── board/    BoardSummary (counting logic), BoardController (/api/board)
└── common/   Error handling (ApiExceptionHandler), NotFoundException, AppConfig (Clock, CORS)
```

Controllers only handle HTTP. `TaskService` holds the rules. Repositories talk to the database.

### Database

Two tables, created by `V1__create_tables.sql`:

- **members**: `id` (short code such as `em`), name, initials, role, avatar colors
- **tasks**: `id`, `title` (required), `description`, `member_id` → members, `status` (`TODO` / `IN_PROGRESS` / `DONE`),
  `created_at`, `updated_at`, `deleted_at`

Deleting a task sets `deleted_at` instead of removing the row (a "soft delete"). That is what makes
**Undo** work: `POST /api/tasks/{id}/restore` clears it again. `V2__seed_team_and_tasks.sql` adds the
4 team members and 9 sample tasks.

### API

| Method | Path | What it does |
|---|---|---|
| GET | `/api/board` | Members, tasks, counts and last-saved time, in one call |
| GET | `/api/board/summary` | Task counts per column, overall and per person |
| GET | `/api/members` | Team members |
| GET | `/api/tasks` | All tasks on the board |
| GET | `/api/tasks/{id}` | One task |
| POST | `/api/tasks` | Add a task |
| PUT | `/api/tasks/{id}` | Edit a task (title, description, person, column) |
| PATCH | `/api/tasks/{id}/status` | Move a task to another column |
| DELETE | `/api/tasks/{id}` | Delete a task |
| POST | `/api/tasks/{id}/restore` | Undo a delete |

Example body for POST and PUT:

```json
{ "title": "Prepare demo slides", "description": "Ten slides", "memberId": "ra", "status": "TODO" }
```

Invalid input returns `400` with a message per field, for example `{"errors": {"title": "A task needs a title."}}`.
Unknown ids return `404`.

## Run it on your computer

You need Java 21, Node.js 20+ and Docker Desktop.

1. Start the database (PostgreSQL in Docker, on port 5433):

   ```bash
   docker compose up -d
   ```

2. Start the backend at http://localhost:8080 (the first start creates the tables and sample data):

   ```bash
   cd backend && ./mvnw spring-boot:run
   ```

3. Start the frontend at http://localhost:5173 (in a second terminal):

   ```bash
   cd frontend && npm install && npm run dev
   ```

Swagger UI: http://localhost:8080/swagger-ui.html

To start again with only the sample data, delete the database volume and restart the backend:

```bash
docker compose down -v && docker compose up -d
```

## Tests

```bash
cd backend && ./mvnw test
```

- `TaskServiceTest`: adding, moving, deleting and restoring tasks. The repositories are mocked, so no database is needed.
- `BoardSummaryTest`: the column counter.
- `DatabaseUrlTest`: turning Neon's connection string into JDBC settings.

`TODO (Emil)` comments in both files list tests that still need to be written.

## Deploy

Deployment has three parts. Do them in this order.

### 1. Database on Neon

1. Create a free Neon database. The easiest way is from Vercel: **Storage > Create Database > Neon**,
   or directly at [neon.com](https://neon.com).
2. Open **Connect**, turn off **Connection pooling**, and copy the connection string. It looks like
   `postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require`. The direct one is needed because Flyway
   cannot set up the tables through the pooler (a host name with `-pooler` in it).

The backend reads this string as it is from `DATABASE_URL` and converts it for Java itself
(see `common/DatabaseUrl.java`). On the first start, Flyway creates the tables and the sample data.

### 2. Backend on Render

1. Push this repo to GitHub.
2. In [Render](https://render.com): **New > Blueprint**, pick the repo. It reads `render.yaml` and creates
   the `team-task-board-api` web service from `backend/Dockerfile`.
3. Paste the Neon connection string into `DATABASE_URL`, then deploy.
   Pick the same region as your Neon database (for example Frankfurt) so database calls are fast.
4. Check `https://<your-service>.onrender.com/api/board` returns JSON.

The free plan sleeps after 15 minutes with no visitors. The first request after that takes 30–60 seconds,
so open the site a minute before you present.

### 3. Frontend on Vercel

1. If Render gave your service a different address than `team-task-board-api.onrender.com`, put your
   address in `frontend/vercel.json`.
2. In [Vercel](https://vercel.com): **Add New > Project**, pick the repo, and set **Root Directory** to `frontend`.
   Vite is detected automatically.
3. Deploy. Vercel sends `/api/*` to Render (see `vercel.json`), so the browser only talks to one address
   and no CORS setup is needed.

## Team

| Person | Role |
|---|---|
| Emil Asgarli | Requirements, docs and unit tests |
| Mahammad Shamsaddinov | Frontend, backend and database |
| Mubariz Khuluflu | Storage & data |
| Rahman Javziyev | Tests & code review |

Design: made in Claude Design, built to match it.
