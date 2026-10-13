## Middleware authentication

Checks every **request** reaching the **routes** registered **after** the **middleware**.

This authentication middleware requires the x-api-key header to let the request continue.

- With the header: it calls next().
- Without the header: it responds with 401 Unauthorized and stops the request.

1. Create the middleware file

   Create a **new folder** called **middleware** and new file in this folder called **auth.middleware.ts**

```JavaScript
import { Request, Response, NextFunction } from 'express';

export const authenticateKey = async (req : Request, res : Response, next : NextFunction): Promise<void> => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
       res.status(401).json({
      status: 'fail',
      message: 'Unauthorized: Missing api-key header'
    });

     return;
    }
    next();
};
```

We have now created a **middleware function**.

This **middleware** takes three arguments, a **request**, a **response** and a **next function**.

```JavaScript
async (req : Request, res : Response, next : NextFunction)
```

It either handles the request or does something and calls the next function.

	In this case it **checks the header of the request**

	If it contains the key word **x-api-key** it calls the next function. Otherwise it returns an **'Unauthorized**’ message.

3. Import it in **app.ts**

```JavaScript
import { authenticateKey } from './middleware/auth.middleware';
```

3. Register it before all routes

   Place it  **after the logging middleware and before all routes** :

```JavaScript
app.use(authenticateKey);
app.use('/api/v1/cars', carRoutes);
```

4. Then edit **app.ts**

* 4.1 - To import the middleware function.

```JavaScript
import {authenticateKey} from './middleware/auth.middleware';
```

* 4.2 - Next we want to tell the application to use the middleware.

```typescript
//This authentication middleware requires the x-api-key header to let the request continue.
app.use(authenticateKey);
```

***Where this line of code goes is important. It will be called for any route handling functions which are used after it.***

* 4.3 - Next we want to tell the application to use the middleware. To send a request with the appropriate
  header we can use RestClient:
* ```JavaScript
  ###
  # @name postACar
  POST {{endpoint}} HTTP/1.1
  content-type: application/json
  x-api-key: blahblah

  {
    "make": "Make2",
    "model": "Model2"
  }
  ```

To see this working we need to add it to a route or a number of routes.

Check first that:

###### [http://localhost:3000/api/v1/cars](http://localhost:3000/api/v1/cars)

[http://localhost:3000/api/v1/cars/123](http://localhost:3000/api/v1/cars/123)

[http://localhost:3000/ping](http://localhost:3000/ping)

[http://localhost:3000/badroute](http://localhost:3000/badroute)

* 5.0 Then edit **app.ts**

```JavaScript
import {authenticateKey} from './middleware/auth.middleware';
```

* 5.1 Next we want to tell the application to use the middleware.

```JavaScript
app.use(authenticateKey);
```

Where this line of code goes is important. It will be called for any route handling functions which are used after it.

**Check to see what happens if you call the four urls above again.**

* Are the routes being logged?
* Can you change things so that they are/are not being logged.
