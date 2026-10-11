



s

# Task 1: Create the controllers

The **controller’s** job is to* **retrieve the HTTP request*****, *extract the data*** from the** *request* **and call the appropriate service it then converts the output of the service into a suitable HTTP response.

Create a folder Controlles, add files on it

## Task 2: Set Up the route handing

Next we want to add a router to our application. Create a folder called **routes** and a file called **cars.ts** in this folder.

```JavaScript
import { Router } from 'express';
import { CarController } from '../controllers/cars';

const router = Router();
const carController = new CarController();

router.get('/', carController.getCars);

router.get('/:id', carController.getCarById);
router.post('/', carController.createCar);
router.put('/:id', carController.updateCar);
router.delete('/:id', carController.deleteCar);

export default router;
```

This file exports a ROUTER object [ ***export default router;*** ] which maps requests onto the controller for handling the request.

**!!! Take note:**

The syntax for a** *route parameter the :id*** indicates that what ever value appears in the route will be added as a value to the id key in the **req.params object.!**

## Task 3:  Edit app.ts to import routes

Add this line

```JavaScript
import carRoutes from './routes/cars';
```

Tell the application to use this router - instead [they address change]

```JavaScript
// Register car routes
//app.use('/cars', carRoutes);
```


We need sustitute for

```JavaScript
app.use('/api/v1/cars', carRoutes);
```


| Part      | Meaning                                       |
| --------- | --------------------------------------------- |
| `/api`  | Indicates that the address belongs to the API |
| `/v1`   | Version 1 of the API                          |
| `/cars` | The resource: cars                            |
| `/5`    | The value of the`id`parameter: car 5        |

**`api`, `v1`, and `cars` are fixed parts of the address.

**Only `id` varies, because the route uses `/:id`. [[cars.ts](src/routes/cars.ts)]

```JavaScript
router.get('/:id', carController.getCarById);
```

## Run your application and test it from a browswer, you can test both of the GET requests.

**app.ts → routes/cars.ts → controllers/cars.ts**

- app.ts: forwards requests under /api/v1/cars to carRoutes.
- Router: checks the HTTP method and path. GET /5 calls getCarById.
- Controller: executes getCarById and sends the JSON response back to the browser.
