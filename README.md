# NestJS Background Jobs

A simple backend application demonstrating asynchronous background job processing using **NestJS, PostgreSQL, TypeORM, Redis, Docker, and BullMQ**.

The application allows clients to create tasks through a REST API. Tasks are stored in PostgreSQL, added to a BullMQ queue, and processed asynchronously by a background worker.

## 🚀 Features

- REST API built with NestJS.
- PostgreSQL database integration using TypeORM.
- Background job processing using BullMQ.
- Redis as the queue's storage and coordination layer.
- Separate job producer and worker.
- Task status tracking:
  - `pending`
  - `processing`
  - `completed`
  - `failed`
- Request validation using DTOs and class-validator.
- Configurable job retries and exponential backoff.

## 🏗️ Architecture

```text
                 Client
                   |
                   v
             NestJS REST API
                   |
                   v
              TasksService
                /      \
               /        \
              v          v
        PostgreSQL     BullMQ Queue
        (Task Data)        |
                           v
                         Redis
                           |
                           v
                    TasksProcessor
                     (Worker)
                           |
                           v
                      PostgreSQL
                    Update Status
```

### How it works

1. The client sends a request to create a task.
2. `TasksService` saves the task in PostgreSQL with a `pending` status.
3. The service adds a job to the BullMQ queue with the task ID.
4. Redis stores and coordinates the queued job.
5. `TasksProcessor` picks up the job and starts processing it.
6. The task status is updated to `processing`.
7. After successful processing, the status becomes `completed`.
8. If processing fails, the status becomes `failed` and BullMQ can retry the job according to its configuration.

## 🛠️ Tech Stack

| Technology     | Purpose                        |
| -------------- | ------------------------------ |
| Node.js        | JavaScript runtime             |
| NestJS         | Backend framework              |
| TypeScript     | Application development        |
| PostgreSQL     | Persistent database            |
| TypeORM        | Database ORM                   |
| Redis          | Queue storage and coordination |
| BullMQ         | Background job processing      |
| Docker Compose | Local infrastructure           |

## 📁 Project Structure

```text
nestjs-background-jobs/
├── src/
│   ├── tasks/
│   │   ├── dto/
│   │   │   └── create-task.dto.ts
│   │   ├── task.entity.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   ├── tasks.service.ts
│   │   └── tasks.processor.ts
│   ├── app.module.ts
│   └── main.ts
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Docker and Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/nestjs-background-jobs.git

cd nestjs-background-jobs
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=background_jobs

REDIS_HOST=localhost
REDIS_PORT=6379
```

### 4. Start PostgreSQL and Redis

```bash
docker compose up -d
```

Check the containers:

```bash
docker compose ps
```

### 5. Start the application

```bash
npm run start:dev
```

The API will be available at:

`http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint     | Description           |
| ------ | ------------ | --------------------- |
| POST   | `/tasks`     | Create a new task     |
| GET    | `/tasks`     | Retrieve all tasks    |
| GET    | `/tasks/:id` | Retrieve a task by ID |

### Create a task

**Request:**

```http
POST /tasks
Content-Type: application/json
```

```json
{
  "title": "Process customer report"
}
```

**Response example:**

```json
{
  "id": 1,
  "title": "Process customer report",
  "status": "pending",
  "createdAt": "2026-12-06T08:00:00.000Z",
  "updatedAt": "2026-12-06T08:00:00.000Z"
}
```

The task is processed asynchronously in the background.

### Retrieve all tasks

```http
GET /tasks
```

### Retrieve a specific task

```http
GET /tasks/1
```

The task status can be checked through the API while the background worker processes it.

## 🔄 Job Processing and Retries

BullMQ supports automatic retries when a job fails.

Example configuration:

```typescript
await this.tasksQueue.add(
  'process-task',
  { taskId: savedTask.id },
  {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
  },
);
```

This configuration allows up to three processing attempts, with increasing delays between retries.

## 🧠 Key Concepts Demonstrated

- **Dependency Injection:** Injecting TypeORM repositories and BullMQ queues into NestJS services.
- **Producer and Consumer:** Separating job creation from background processing.
- **Asynchronous Processing:** Executing time-consuming operations outside the HTTP request lifecycle.
- **Database Integration:** Managing persistent task records using TypeORM.
- **Job Lifecycle:** Tracking pending, processing, completed, and failed tasks.
- **Retry Mechanism:** Handling temporary processing failures with BullMQ.

## 🔮 Future Improvements

- Add unit and integration tests.
- Add structured logging.
- Add job progress tracking.
- Add a dedicated failed-job management endpoint.
- Add database migrations.
- Implement a transactional outbox pattern for more reliable database-to-queue delivery.
- Add monitoring using BullMQ-compatible dashboard tools.
