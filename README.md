# ToDo List API 📝

[![Build Status](https://img.shields.io/github/actions/workflow/status/your-repo/your-workflow.yml?style=for-the-badge)](https://github.com/your-repo/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](http://makeapullrequest.com)

A modern and robust ToDo List API built as a monorepo using Turborepo, pnpm, Fastify, and Drizzle ORM.

---

## ✨ Features

- **Modern Tech Stack**: Built with TypeScript, Fastify, and PostgreSQL.
- **Type-Safe ORM**: Uses Drizzle ORM for type-safe database queries.
- **Monorepo Architecture**: Organized as a monorepo with `pnpm` workspaces and `Turborepo` for efficient builds and development.
- **Containerized**: Includes a `docker-compose` setup for easy local database management.

---

## 🛠️ Tech Stack

| Component         | Technology                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| **Monorepo**      | [Turborepo](https://turbo.build/repo), [pnpm](https://pnpm.io/)                                          |
| **Backend**       | [Fastify](https://fastify.dev/), [TypeScript](https://www.typescriptlang.org/)                          |
| **Database**      | [PostgreSQL](https://www.postgresql.org/)                                                              |
| **ORM**           | [Drizzle ORM](https://orm.drizzle.team/)                                                                 |
| **Containerization** | [Docker](https://www.docker.com/)                                                                      |

---

## 📂 Project Structure

This project is a monorepo with the following structure:

```
.
├── apps
│   └── api/          # The main Fastify API
├── packages
│   └── db/           # Drizzle schema, migrations, and DB client
├── docker-compose.yml # Docker configuration for services (e.g., database)
├── package.json
└── turbo.json        # Turborepo configuration
```

-   `apps/api`: Contains the main application logic for the ToDo API.
-   `packages/db`: A shared package for the database schema and Drizzle ORM configuration.

---

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v18 or higher)
-   [pnpm](https://pnpm.io/installation)
-   [Docker](https://www.docker.com/get-started)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd ToDo-list
```

### 2. Install Dependencies

Install all project dependencies using `pnpm`.

```bash
pnpm install
```

### 3. Start the Database

The included `docker-compose.yml` file sets up a PostgreSQL database. Run the following command to start it in the background:

```bash
docker-compose up -d
```

### 4. Run Migrations

Push the Drizzle schema to your new database container.

```bash
pnpm --filter @todo/db db:push
```

### 5. Run the Development Server

Start the API in development mode. Turborepo will handle running the necessary tasks.

```bash
pnpm dev
```

The API will be available at `http://localhost:3000` (or the configured port).

---

## 📜 Available Scripts

The following scripts are available at the root of the project and are managed by Turborepo.

-   `pnpm dev`: Starts the development server for all apps.
-   `pnpm build`: Builds all packages and apps for production.
-   `pnpm test`: Runs tests across the monorepo.

---

## 🔀 API Endpoints

Here are the basic endpoints provided by the API:

| Method   | Endpoint      | Description              |
| -------- | ------------- | ------------------------ |
| `GET`    | `/todos`      | Get all ToDo items.      |
| `POST`   | `/todos`      | Create a new ToDo item.  |

**Example `POST` body:**

```json
{
  "title": "Learn Drizzle ORM"
}
```

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.
