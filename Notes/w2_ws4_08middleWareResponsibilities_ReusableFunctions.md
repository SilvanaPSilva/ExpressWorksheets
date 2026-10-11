# Organising Middleware into Separate, Reusable Functions

The purpose is to  **keep `app.ts` organised and reuse middleware without copying its code** .

Each middleware has its own job:

| Part                | Responsibility                                              |
| ------------------- | ----------------------------------------------------------- |
| `logRequest`      | Records the request method and URL                          |
| `authenticateKey` | Checks whether the request contains`x-api-key`            |
| `app.ts`          | Registers the middleware and determines its execution order |

## WS4 — Task 4: Moving Logging into Its Own File

### What did we already have?

In WS1, this middleware was written directly in `app.ts`:

```ts
app.use((req, _res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});
```

It records the request **method** and **URL** in the terminal, **then calls `next()`**.

### What changes now?

We move the function into its own file and give it a name. **Its behaviour stays the same.**

The worksheet asks us to do this, but does not provide the implementation. `logging.middleware.ts` and `logRequest` are names chosen for our implementation.

### 1. Create `src/middleware/logging.middleware.ts`

```ts
import { Request, Response, NextFunction } from 'express';

export const logRequest = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
};
```

- **`export`** allows other files to import the function.
- **`req`** provides the method and URL.
- **`_res`** is unused because logging does not send a response. The underscore indicates this; it does not disable the parameter
- **`next()`** passes the request to the next middleware or handler
- **`void`** means the function returns no value. It is not `async`, so we do not use `Promise<void>`.

The original logging function already used `_res` and was not asynchronous.

### 2. Update `app.ts` [add Import and Register ]

Import the function:

```ts
import { logRequest } from './middleware/logging.middleware';
```

Remove the original logging block and replace it with

```ts
app.use(logRequest);
```

### Why do this?

The logger must run before the route handler sends its response.

- Before **authentication**: it records requests even when authentication later blocks them.
- After **authentication**: requests blocked by authentication never reach the logger. Separating the function makes it easier to change this order and apply logging to selected routes.

```HTTP
HTTP/1.1 401 Unauthorized
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 66
ETag: W/"42-6yAF+Rr5riB+73FxM6cK8IfTRso"
Date: Sun, 11 Oct 2026 16:40:34 GMT
Connection: close{
**  "status": "fail",**
**  "message": **"Unauthorized: Missing api-key header"
}
```


```Shell
◇ injected env (3) from .env
Connecting to MongoDB at...
MongoDB Connected (Mongoose): ac-jzjhpo0-shard-00-02.fnaf1ts.mongodb.net
Server is running on port 3000
POST /api/v1/cars
POST /api/v1/cars
```
