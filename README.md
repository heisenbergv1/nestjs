# NestJs Backend

## LIVE DEMO: https://nestjs-production-a842.up.railway.app/status

## Tech Stack

* Nest.js as the server framework (using fastify under the hood)
* prisma + postgres as the database
* docker for local development
* passport.js for authentication
* jest for testing
* eslint for linting
* prettier for formatting

## Status Endpoint

This service exposes a health-check endpoint for monitoring and uptime verification.

---

## Endpoint

```
GET /status
```

---

## Purpose

* Verify that the application is running
* Confirm the API is reachable
* Provide a lightweight health check for load balancers or monitoring tools

---

## Response

**Status Code:** `200 OK`

**Response Body:**

### Response Fields

| Field     | Type   | Description                         |
| --------- | ------ | ----------------------------------- |
| status    | string | Indicates service availability      |
| timestamp | string | Current server time (UTC, ISO 8601) |

---

## Example Request

```bash
curl http://localhost:3000/status
```

## API Setup

If you’re using **Cursor AI**, you can launch the `Start Debug Server` configuration, which will:

1. Start the database and Adminer containers
2. Run the API in development mode with hot reload
3. Stop the containers automatically when you terminate the debugger

If not using Cursor, run `docker compose up db adminer` to start the database and Adminer containers, then `npm run start:dev` to launch the API in development mode. When finished, use `docker compose down` to stop the containers.

## Run Postgres with Docker

https://www.docker.com/blog/how-to-use-the-postgres-docker-official-image

1. Download the latest [docker desktop release](https://www.docker.com/products/docker-desktop/).
2. Run the following command to pull the latest images and then start the container:

```bash
docker compose up db
```

To build everything, omit `db`, which will spin up the server and adminer db UI, all in the docker container. To include adminer but not turn on the server in the container, add `adminer` (i.e. `docker compose up db adminer`).

If you need to rebuild a container, run the following command:

```bash
docker compose up --build # omit container name to rebuild all
```

To remove old containers:

```bash
docker compose down # removes all containers
docker compose down --volumes # Remove containers and volumes
```

## Run server

### Installation

```bash
npm install
```

### Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

### Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```
