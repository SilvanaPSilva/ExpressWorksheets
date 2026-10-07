
## Understanding `app.ts`

The `app.ts` file contains the main code used to create and start our Express application.

### 1. Import Express and Types

```typescript
import express, { Application, Request, Response } from "express";
```

This imports Express and the TypeScript types needed by our application.

- `express` → the Express function used to create the application.
- `Application` → the type that represents an Express application.
- `Request` → the type that represents a request received by the server.
- `Response` → the type that represents a response sent by the server.
- `"express"` → the package we are importing from.

---

### 2. Define the Port

```typescript
const PORT = process.env.PORT || 3000;
```

This defines which port the server will use.

- `PORT` → a constant that stores the port number.
- `process` → represents the currently running Node.js process.
- `process.env` → gives access to the environment variables available to the Node.js process.
- `process.env.PORT` → looks for an environment variable called `PORT`.
- `|| 3000` → if `PORT` is not defined, use `3000` as the default.

In simple terms:

> Use the environment `PORT` if it exists; otherwise, use port `3000`.

---

### 3. Create the Express Application

```typescript
const app: Application = express();
```

This creates our Express application.

- `app` → the constant that stores our Express application.
- `: Application` → tells TypeScript that `app` is of type `Application`.
- `express()` → calls the Express function and creates an Express application.

Remember the TypeScript syntax:

```text
variable : Type
```

For example:

```text
app  : Application
_req : Request
res  : Response
```

---

### 4. Create a GET Route

```typescript
app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "Hello from Silvana"
    });
});
```

`app.get()` creates a route that responds to an HTTP **GET request**.

#### `"/ping"`

This is the route/path.

For example:

```text
http://localhost:3000/ping
                      ↑
                    route
```

When the application receives a GET request to `/ping`, the function is executed.

#### `_req: Request`

`_req` represents the **request received by the server**.

It has the Express type `Request`.

#### `res: Response`

`res` represents the **response that the server will send back**.

It has the Express type `Response`.

A simple way to remember:

```text
Request  → comes INTO the server
Response → goes OUT of the server
```

#### `async (...) => { }`

This is an **asynchronous arrow function**.

The `=>` syntax creates an arrow function, and `async` allows the function to work with asynchronous operations.

#### `res.json()`

```typescript
res.json({
    message: "Hello from Silvana"
});
```

The object:

```typescript
{
    message: "Hello from Silvana"
}
```

is passed to `res.json()`.

Express sends it back to the client as a **JSON response**:

```json
{
    "message": "Hello from Silvana"
}
```

The request/response flow is:

```text
Client
  │
  │ GET /ping
  ↓
Express Application
  │
  │ app.get("/ping", ...)
  ↓
Route function
  │
  │ res.json(...)
  ↓
JSON Response
  │
  ↓
Client
```

---

### 5. Start the Server

```typescript
app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
```

`app.listen()` starts the server and tells the Express application to **listen for incoming requests** on the specified port.

```text
app
 ↓
.listen(PORT)
 ↓
Server listens for requests
 ↓
PORT 3000 (if no other PORT is defined)
```

The second argument is an arrow function:

```typescript
() => {
    console.log("Server is running on port", PORT);
}
```

The empty `()` means the function does not receive any parameters.

When the server starts listening, the function runs and:

```typescript
console.log(...)
```

prints a message in the terminal.

For example:

```text
Server is running on port 3000
```

This message is for the developer in the **terminal**. It is not the response sent to the browser.

---

## Complete Flow

```text
Node.js runs the application
          ↓
express() creates the Express app
          ↓
app.listen(PORT) starts the server
          ↓
Server listens for requests
          ↓
Client sends GET /ping
          ↓
app.get("/ping") receives the request
          ↓
Route function executes
          ↓
res.json(...)
          ↓
Server sends JSON response
          ↓
{
  "message": "Hello from Silvana"
}
```

### Simple Summary

`app.ts` creates the Express application, defines how it responds to a GET request to `/ping`, and starts the server so it can listen for incoming requests.
