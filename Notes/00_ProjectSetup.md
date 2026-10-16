
## Backend Project Setup

Run these commands in your project terminal, in this order.

| Step | Tool / Package               | Command                                                           | Purpose                                                    |
| ---- | ---------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| 1    | Node.js and npm              | `node -v` and `npm -v`                                        | Check that Node.js and npm are installed.                  |
| 2    | Project folder               | `mkdir my-api`                                                  | Create the project folder.                                 |
| 3    | Terminal location            | `cd my-api`                                                     | Move into the project folder.                              |
| 4    | npm                          | `npm init -y`                                                   | Create the`package.json` file.                           |
| 5    | TypeScript development tools | `npm install -D typescript tsx @types/node`                     | Add TypeScript support and a tool to run TypeScript files. |
| 6    | TypeScript configuration     | `npx tsc --init`                                                | Create the`tsconfig.json` file.                          |
| 7    | Express                      | `npm install express`                                           | Create the server and API routes.                          |
| 8    | Express types                | `npm install -D @types/express`                                 | Add TypeScript type definitions for Express.               |
| 9    | Mongoose                     | `npm install mongoose`                                          | Connect the application to MongoDB and define models.      |
| 10   | Zod                          | `npm install zod`                                               | Validate incoming data.                                    |
| 11   | dotenv                       | `npm install dotenv`                                            | Load environment variables from a`.env` file.            |
| 12   | Test runner                  | `npm install -D vitest`                                         | Run automated tests.                                       |
| 13   | Supertest                    | `npm install -D supertest @types/supertest`                     | Test API endpoints using HTTP requests.                    |
| 14   | Swagger                      | `npm install swagger-jsdoc swagger-ui-express`                  | Generate and display API documentation.                    |
| 15   | Swagger types                | `npm install -D @types/swagger-jsdoc @types/swagger-ui-express` | Add TypeScript type definitions for Swagger packages.      |



### Tools That Do Not Belong in the Installation Commands

| Tool / Format       | Setup                                                       | Purpose                                                                    |
| ------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| MongoDB             | Set up a MongoDB Atlas database or install MongoDB locally. | Store application data. Installing Mongoose does not install the database. |
| JSON                | No installation required.                                   | Represent data exchanged between the frontend and backend.                 |
| `express.json()`  | Add`app.use(express.json());` to the application code.    | Parse incoming JSON request bodies.                                        |
| Vite                | Not required for this backend.                              | Provide development and build tools for a frontend project.                |
| MongoDB for VS Code | Optional installation from the VS Code Extensions panel.    | Browse and manage MongoDB databases from VS Code.                          |

**Notes:** `-D` saves a package as a development dependency. These commands install the tools; configuring the server, database connection, tests, and documentation comes next.
