## Validating Car Updates with Zod

**Purpose:** validate the data received in a PUT request before updating a car.

### 1. Define the Update Schema

In `src/models/cars.ts`, add:

```ts
export const updateCarZSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.number().min(1950).optional(),
});
```

The creation and update schemas currently have the same rules. Keeping them separate allows us to change update requirements independently later.

### 2. Register Validation in the PUT Route

In `src/routes/cars.ts`, import the schema:

```ts
import { updateCarZSchema } from '../models/cars';
```

Update the existing PUT route:

```ts
router.put(
  '/:id',
  authenticateKey,
  logRequest,
  validate(updateCarZSchema),
  carController.updateCar
);
```

The request passes through authentication, logging and validation before reaching the controller. The existing `validate` middleware is reused with the update schema.

### 3. Test an Invalid Update

Using REST Client, send a PUT request for an existing car:

```http
###
PUT {{endpoint}}/6acc02e3834388908c71a1d3 HTTP/1.1
content-type: application/json
x-api-key: blahblah

{
  "make": "Make2",
  "model": "Model2",
  "year": 1940
}
```

**Result:** `400 Bad Request` with the message `Validation failed`.

The middleware rejects the year because it is below `1950`. The controller is not called, and the car is not updated.

### 4. Test a Valid Update

Send the same PUT request with this body:

```json
{
  "make": "Make2",
  "model": "Model2",
  "year": 2021
}
```

**Result:** `200 OK`, with the updated car in the response.

Validation succeeds, the middleware calls `next()`, and the controller calls the service to update the car.

### Test Results

| Year sent | HTTP response       | Car updated? |
| --------- | ------------------- | ------------ |
| `1940`  | `400 Bad Request` | No           |
| `2021`  | `200 OK`          | Yes          |
