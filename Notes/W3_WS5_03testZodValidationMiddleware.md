
## Moving Validation into Middleware

**Purpose:** keep validation in a separate, reusable function and run it before the controller.

Previously, validation was inside `createCar` in the controller. We moved that logic into `src/middleware/validate.middleware.ts`.

### 1. Create the Validation Middleware

```ts
import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validate = (schema: z.ZodObject<any>) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const validation = schema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: 'Validation failed',
      errors: validation.error.issues
    });
    return;
  }

  req.body = validation.data;
  next();
};
```

The middleware receives a schema and uses it to check the request body:

- **Validation fails:** sends `400 Bad Request` with the errors and stops.
- **Validation succeeds:** replaces `req.body` with the validated data and calls `next()`.

### 2. Keep the Car Rules in the Model File

The rules remain in `src/models/cars.ts`:

```ts
export const createCarZSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.number().min(1950).optional(),
});
```

**The schema defines the rules; the middleware applies them.**

### 3. Register Validation in the Router

In `src/routes/cars.ts`, import both:

```ts
import { validate } from '../middleware/validate.middleware';
import { createCarZSchema } from '../models/cars';
```

The first import provides the validation function. The second provides the rules for a car.

Update the existing POST route:

```ts
router.post('/', authenticateKey, logRequest, validate(createCarZSchema), carController.createCar
);
```

`validate(createCarZSchema)` returns a middleware function configured with the car schema.

The request passes through authentication, logging and validation before reaching the controller. Each middleware must call `next()` for execution to continue.

### 4. Remove Validation from the Controller

Remove the `safeParse` call, validation logging and validation `if` block from `createCar`. Remove the `createCarZSchema` import if it is no longer used in that file.

The controller becomes:

```ts
createCar = async (req: Request, res: Response): Promise<void> => {
  try {
    const newCar = await carService.createCar(req.body);
    res.status(201).json(newCar);
  } catch (error) {
    res.status(500).json({
      message: 'Error inserting into MongoDB',
      error
    });
  }
};
```

The controller uses `req.body` because the middleware has already validated it and assigned `validation.data` to it.

### Responsibilities

| File                                  | Responsibility                                 |
| ------------------------------------- | ---------------------------------------------- |
| `models/cars.ts`                    | Defines the car validation rules               |
| `middleware/validate.middleware.ts` | Applies the supplied rules to the request body |
| `routes/cars.ts`                    | Registers validation before the controller     |
| `controllers/cars.ts`               | Calls the service and sends the response       |

Moving validation removes duplicate checks from the controller and lets us reuse the middleware with other schemas and routes.
