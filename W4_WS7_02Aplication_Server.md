## Separating the Application from Server Startup

**Purpose:** allow *tests* to import the *Express application* **without** starting the main **server** or connecting to **MongoDB** automatically.

### Responsibilities

| File              | Responsibility                                                        |
| ----------------- | --------------------------------------------------------------------- |
| `src/app.ts`    | Creates the application and configures middleware, routes and Swagger |
| `src/server.ts` | Connects to MongoDB and starts the server                             |

The `services` folder is different: it contains operations such as creating, retrieving and updating cars.

### 1. Export the Application

In `src/app.ts`, change:

```ts
const app: Application = express();
```

To:

```ts
export const app: Application = express();
```

`Application` remains the TypeScript type. Adding `export` allows other files to import `app`.

### 2. Move Server Startup into `src/server.ts`

Create `src/server.ts` beside `app.ts`:

```ts
import { app } from './app';
import { env } from './config/env';
import { connectDB } from './config/database';

const port = env.port;

const startServer = async () => {
  await connectDB();

  app.listen(port, (error) => {
    if (error) {
      console.error("Error starting server:", error);
    } else {
      console.log(`Server running on port ${port}`);
    }
  });
};

startServer();
```

The `app` import brings in the configured Express application. `startServer()` connects to the database and starts listening for requests.

### 3. Remove Startup Code from `app.ts`

Remove:

- The `startServer` function.
- The `startServer()` call.
- The `PORT` declaration.
- The `connectDB` import.
- The `env` import if it is no longer used.

Keep the routes, middleware, Swagger configuration and comments.

### 4. Update the Package Scripts

In `package.json`:

```json
"dev": "tsx watch src/server.ts",
"start": "node build/src/server.js"
```

With `rootDir: "./"` and `outDir: "./build"`, compilation produces:

```text
src/server.ts → build/src/server.js
```

### 5. Run the Application and Test Manually

Run:

```bash
npm run dev
```

The terminal showed:

```Shell
> tsx watch src/server.ts
Connecting to MongoDB at...
MongoDB Connected (Mongoose): ...
Server running on port 3000
```

The command line confirms that the development script now executes `server.ts`.

We tested the car routes using REST Client:

| Request                      | Result                            |
| ---------------------------- | --------------------------------- |
| GET all cars                 | `200 OK` with a list of cars    |
| GET one car using a valid ID | `200 OK` with the requested car |

### Problem Encountered: Unresolved ID Variable

The individual GET initially sent this literal text as the ID:

```HTTP
{{postACar.response.body._id}}
```

Mongoose returned a `CastError` because that text is not a valid MongoDB ObjectId.

Using an existing ID from the GET-all response fixed the request:

```http
###
GET {{endpoint}}/6acb78c2d02d621ee1b507d9 HTTP/1.1
content-type: application/json
```

This error did not mean that the car had been deleted.

## Creating the First Automated Test

**Purpose:** automatically check that `/ping` returns the expected status and response body.

### 1. Create the Test Folders

Create a new `tests` folder at the project root, outside `src`, with these subfolders:

- `manual`
- `integration`
- `unit`

Create:

```text
tests/integration/server.test.ts
```

This is separate from `src/server.ts`. The `.test.ts` suffix identifies a TypeScript test file.

The existing manual requests in `src/tests/cars.http` were left in place.

### 2. Write the `/ping` Test

```ts
import request from "supertest";
import { app } from "../../src/app";

describe("GET /ping", () => {
  it("should return Hello from Sil", async () => {
    const response = await request(app).get("/ping");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      message: "Hello from Sil"
    });
  });
});
```

The expected message must match the `/ping` response in `app.ts`, including capitalisation.

### How the Test Works

| Code                                   | Purpose                              |
| -------------------------------------- | ------------------------------------ |
| `describe(...)`                      | Groups related tests                 |
| `it(...)`                            | Defines an individual test           |
| `request(app).get("/ping")`          | Uses Supertest to send a GET request |
| `expect(response.status).toBe(200)`  | Checks the HTTP status               |
| `expect(response.body).toEqual(...)` | Checks the response body             |

There is **one response with two checks**, not two separate responses. The test passes only when both checks pass.

`describe`, `it` and `expect` come from Vitest. They do not need explicit imports because we configured `globals: true` and added `vitest/globals` to the TypeScript types.

### 3. Run the Test

Stop the development server with **Ctrl + C**, then run:

```bash
npm run test
```

There is no need to run `npm run dev` for this test. Supertest receives `app` directly and manages a temporary listener for the request.

### Observed Result

```Shell
Test Files  1 passed (1)
     Tests  1 passed (1)
```

This confirms that `/ping` returned **200** and the expected message.

A Vite configuration warning also appeared, but it did not prevent the test from passing.
