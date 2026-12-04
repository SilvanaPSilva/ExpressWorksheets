## NODE_ENV — Node Environment
https://expressjs.com/en/guide/error-handling/
https://www.geeksforgeeks.org/typescript/typescript-custom-errors-in-restful-api/

NODE_ENV is an environment variable that indicates the mode in which the application is running.
- Environment means the application's execution mode.
- Development, production, and test are conventional values for that mode.
Value	Purpose
development	Used while developing and debugging the application.
production	Used when running the application for users.
test	Used when running automated tests.


Set the value in the .env file:
NODE_ENV=development

To try production mode, change it to:
NODE_ENV=production

Save the file and restart the server to apply the change.
Effect on Express Error Messages
With Express's default error handler:
- In development, the response includes error details and the stack trace, which helps identify where the error occurred.
- In production, the response hides the stack trace and shows a generic error message.
Changing NODE_ENV to production does not publish the application. It changes its execution mode.

Reading the Value in Code
nodeEnv: process.env.NODE_ENV ?? "development"

This means: use the value of NODE_ENV; if it is missing, use "development".
NODE_ENV controls the execution mode. Error-handling middleware centralises error responses. These are separate responsibilities.

### Loading Environment Variables

```ts
import 'dotenv/config';
```

This import loads variables from the `.env` file into `process.env`.

It must run **before the application needs those variables**. For example, Express checks `NODE_ENV` when `express()` creates the application:

```ts
import 'dotenv/config';
import express from 'express';

export const app = express();
```

In our project, Express was created before `.env` was loaded. Therefore, `NODE_ENV` was initially `undefined`, and Express selected its default mode: `development`.

> Loading `.env` before creating the Express application allows Express to recognise `NODE_ENV=production`.

### Comments in `.env` Files

Use **`#`** to write comments or temporarily disable a setting. Do not use JavaScript's `//` comment syntax.

```dotenv
PORT=3000

# Production mode is disabled.
# NODE_ENV=production

# Development mode is active.
NODE_ENV=development
```

Lines beginning with `#` are ignored. Keep only one `NODE_ENV` setting active.

> After editing `.env`, save the file and restart the server to apply the changes.