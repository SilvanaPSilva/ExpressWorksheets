## Validating Environment Variables with Zod

**Purpose:** detect missing or invalid configuration when the application starts, before connecting to the database or starting the server.

### 1. Update `src/config/env.ts`

```ts
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive(),
  NODE_ENV: z.enum(["development", "test", "production"]),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Environment validation failed");
  console.error(z.prettifyError(result.error));
  process.exit(1);
}

export const env = {
  port: result.data.PORT,
  nodeEnv: result.data.NODE_ENV,
  mongoURI: result.data.MONGODB_URI,
};
```

### Validation Rules

| Variable        | Rule                                               |
| --------------- | -------------------------------------------------- |
| `PORT`        | Converted to a number; must be a positive integer  |
| `NODE_ENV`    | Must be`development`, `test` or `production` |
| `MONGODB_URI` | Must be a non-empty string                         |

`dotenv.config()` loads the `.env` values into `process.env`. Zod then validates them.

If validation fails, the application prints the errors and exits with `process.exit(1)`. If it succeeds, `env` exports the validated values.

### 2. Test an Invalid Port

Stop the server with **Ctrl + C**.

In the `.env` file at the project root, temporarily change the port to:

```env
PORT=abc
```

Save the file and run:

```bash
npm run dev
```

**Observed output:**

```text
Environment validation failed
✖ Invalid input: expected number, received NaN
  → at PORT
```

Zod could not convert `abc` into a valid number. `NaN` means **Not a Number**.

**The application stopped before connecting to MongoDB or starting the server.** This behaviour is called *failing fast*: configuration problems are reported immediately.

### 3. Restore the Valid Configuration

Change the `.env` value back to:

```env
PORT=3000
```

Save, stop the watch process with **Ctrl + C**, and run again:

```bash
npm run dev
```

With valid configuration, the application connects to MongoDB and starts on port `3000`.

### Test Results

| Configuration | Result                                  |
| ------------- | --------------------------------------- |
| `PORT=abc`  | Validation failed; server did not start |
| `PORT=3000` | Validation passed; server started       |
