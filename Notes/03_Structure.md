## Backend Project Structure

For this project, use **`vitest.config.ts`** to configure Vitest tests.

```text
Sil/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.ts
│   └── server.ts
├── tests/
├── .env
├── .gitignore
├── vitest.config.ts
├── tsconfig.json
├── package.json
└── package-lock.json
```



## Commands to Create the Structure

Run these commands inside the `Sil` project folder using **Git Bash**.

| Action                                                                | Command                                                        |
| --------------------------------------------------------------------- | -------------------------------------------------------------- |
| Create`src` and its subfolders                                      | `mkdir -p src/{config,controllers,middleware,models,routes}` |
| Create the test folder                                                | `mkdir -p tests`                                             |
| Create the main application files                                     | `touch src/app.ts src/server.ts`                             |
| Create`.env`, `.gitignore`, and the Vitest configuration together | `touch .env .gitignore vitest.config.ts`                     |
| Generate the TypeScript configuration, if it does not exist           | `npx tsc --init`                                             |
| Generate`package.json`, if it does not exist                        | `npm init -y`                                                |

> **Note:** `touch` creates empty files. You must add their contents afterwards. If a file already exists, `touch` does not erase its contents.

### Git Ignore Rules

Add the following to `.gitignore`:

```gitignore
node_modules/
.env
dist/
coverage/
```

Commit both **`package.json`** and **`package-lock.json`** to Git. Keep **`.env`** and **`node_modules/`** out of Git.



Sim! Considerando as três pastas de testes como **`unit`**, **`integration`** e **`e2e`**, podemos criar tudo de uma vez.

### Create Test Folders and Middleware Files

Run these commands inside the project folder using **Git Bash**:

| Action                            | Command                                             |
| --------------------------------- | --------------------------------------------------- |
| Create the three test folders     | `mkdir -p tests/{unit,integration,manual,e2e}`    |
| Create the middleware folder      | `mkdir -p src/middleware`                         |
| Create the three middleware files | `touch src/middleware/{auth,logging,validate}.ts` |

The resulting structure will be:

```text
├── src/
│   └── middleware/
│       ├── auth.ts
│       ├── logging.ts
│       └── validate.ts
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

> **Note:** The middleware files are initially empty. Creating them does not implement or activate the middleware



### Folders and Files

| Folder / File         | Purpose                                                                              | How it is created                                              |
| --------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| `src/`              | Contains the backend source code.                                                    | Created manually.                                              |
| `src/config/`       | Contains configuration code, such as database connections and Swagger setup.         | Created manually.                                              |
| `src/controllers/`  | Handles requests and returns responses.                                              | Created manually.                                              |
| `src/middleware/`   | Contains functions for authentication, logging, and request validation.              | Created manually.                                              |
| `src/models/`       | Defines Mongoose schemas and models for database records.                            | Created manually.                                              |
| `src/routes/`       | Defines endpoint paths and connects them to middleware and controllers.              | Created manually.                                              |
| `src/app.ts`        | Sets up Express, middleware, and routes.                                             | Created manually.                                              |
| `src/server.ts`     | Starts the server and usually initialises the database connection.                   | Created manually.                                              |
| `tests/`            | Contains automated tests.                                                            | Created manually.                                              |
| `.env`              | Stores environment variables, such as the MongoDB connection string and server port. | Created manually.                                              |
| `.gitignore`        | Specifies files and folders that Git should ignore.                                  | Created manually.                                              |
| `vitest.config.ts`  | Configures Vitest when custom test settings are needed.                              | Created manually.                                              |
| `tsconfig.json`     | Configures TypeScript.                                                               | Generated by`npx tsc --init`, then adjusted for the project. |
| `package.json`      | Stores project information, scripts, and dependencies.                               | Generated by`npm init -y`.                                   |
| `package-lock.json` | Records the exact dependency versions installed.                                     | Generated and updated by npm during package installation.      |
| `node_modules/`     | Contains installed packages.                                                         | Generated by npm during package installation.                  |
