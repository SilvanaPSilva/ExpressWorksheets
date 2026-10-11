## Testing Zod Validation in the Controller

**Purpose:** validate the request body before calling the service to save a car.

### Validation Schema

In `src/models/cars.ts`, we added:

```ts
import { z } from 'zod';

export const createCarZSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.number().min(1950).optional(),
});
```

### Controller Changes

In `src/controllers/cars.ts`, we imported the schema:

```ts
import { createCarZSchema } from '../models/cars';
```

Before calling the service, we added:

```ts
const validation = createCarZSchema.safeParse(req.body);

if (!validation.success) {
  res.status(400).json({
    message: 'Invalid car data',
    errors: validation.error.issues
  });
  return;
}
```

If validation succeeds, the service receives the validated data:

```ts
const newCar = await carService.createCar(validation.data);
```

### Test Request

With the server running, we sent a POST using REST Client. The API key was included so authentication would allow the request.

```http
###
# @name postACar
POST {{endpoint}} HTTP/1.1
content-type: application/json
x-api-key: blahblah

{
  "make": "Make2",
  "model": "Model2",
  "year": 1940
}
```

### Observed Response

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json; charset=utf-8

{
  "message": "Invalid car data",
  "errors": [
    {
      "origin": "number",
      "code": "too_small",
      "minimum": 1950,
      "inclusive": true,
      "path": ["year"],
      "message": "Too small: expected number to be >=1950"
    }
  ]
}
```

Zod rejected `1940` because the minimum year is `1950`. The controller returned **400** and stopped at `return`. **The service was not called, and the car was not saved.**

### Comparison with the Previous Test

| Validation            | Where the invalid year was rejected | HTTP response                 |
| --------------------- | ----------------------------------- | ----------------------------- |
| Mongoose only         | During`car.save()` in the service | `500 Internal Server Error` |
| Zod in the controller | Before calling the service          | `400 Bad Request`           |

The Mongoose schema remains in place. Zod adds an earlier check of the request data.

**Before Zod** , the service attempted to save the car using `car.save()`. Mongoose validated the data at that point and rejected it if it was invalid.

 **With Zod** , the controller validates the data first. If it is invalid, it returns **400 Bad Request** without calling the service.

In both cases, the invalid car is not saved. **The difference is when the data is rejected.**

**Discriminated union** is the validation object has two possible outcomes, distinguished by the success field:

- **success: false** → validation.error contains the validation errors.
- **success: true** → validation.data contains the validated data.
  These are failure and success outcomes, not two different types of errors.

[dev.to/darkmavis1980/what-are-typescript-discriminated-unions-5hbb](https://dev.to/darkmavis1980/what-are-typescript-discriminated-unions-5hbb)
