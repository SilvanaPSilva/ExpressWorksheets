## Defining and Checking the Request Body Schema

In **src/models/cars.ts**, place the worksheet’s annotation above **createCarZSchema:**

```TypeScript
/**
 * @openapi
 * components:
 *   schemas:
 *     CreateCarInput:
 *       type: object
 *       required:
 *         - make
 *         - model
 *       properties:
 *         make:
 *           type: string
 *           example: Renault
 *         model:
 *           type: string
 *           example: Megane
 *         year:
 *           type: integer
 *           example: 2010
 */
```

The two schemas serve different purposes:

| Schema               | Purpose                                   |
| -------------------- | ----------------------------------------- |
| `createCarZSchema` | Validates incoming data using Zod         |
| `CreateCarInput`   | Documents the expected data using OpenAPI |

Update **apis** in **src/config/swagger.ts** so Swagger also reads model annotations:

```TypeScript
apis: ['./src/controllers/.ts', './src/models/.ts']
```

Save the files and refresh **/api-docs**. Expand **POST /cars** and check **Request body → Example Value.**
The displayed example was:

```JSON
{
  "make": "Renault",
  "model": "Megane",
  "year": 2010
}
```

This confirmed that Swagger found **CreateCarInput** and resolved the reference from the **POST** documentation.
**The annotations are maintained manually,** so they must be updated when the API changes.
