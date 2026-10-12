## Documenting the Controller Methods

Add each annotation above its corresponding method in ***src/controllers/cars.ts.***
**These comments describe the API. They do not change how the controller works.** Documented response codes must match the actual implementation.


**GET All Cars**
Place above **getCars:**

```TypeScript
/**
 * @openapi
 * /cars:
 *   get:
 *     summary: Retrieve all cars
 *     tags:
 *       - Cars
 *     responses:
 *       200:
 *         description: Successfully retrieved cars
 *       500:
 *         description: Internal server error
 */
```

**GET a Car by ID**

Place above **getCarById:**

```TypeScript
/**
 * @openapi
 * /cars/{id}:
 *   get:
 *     summary: Get a car by ID
 *     tags:
 *       - Cars
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Car found
 *       404:
 *         description: Car not found
 *       500:
 *         description: Internal server error
 */
```


**parameters** describes the required **id** in the URL.
**DELETE a Car**
Place above deleteCar:

```JavaScript
/**
 * @openapi
 * /cars/{id}:
 *   delete:
 *     summary: Delete a car by ID
 *     tags:
 *       - Cars
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Car deleted
 *       404:
 *         description: Car not found
 *       500:
 *         description: Internal server error
 */
```

Use **204** instead of **200** if the controller returns **204** after deletion.
**POST a New Car**
Place above createCar:

```JavaScript
/**
 * @openapi
 * /cars:
 *   post:
 *     summary: Create a new car
 *     tags:
 *       - Cars
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCarInput'
 *     responses:
 *       201:
 *         description: Successfully created car
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */
```

**requestBody** describes the expected JSON body. $ref refers to a reusable documentation schema named **CreateCarInput.**
