## Authentication for Individual Routes: Protecting POST Only

Another likely scenario is that we want to protect some methods of a route but not the whole route.

For example, **we may allow GET and GET/:{id}** BUT NOT **POST**.
You can **add** the **authenticateKey function** to an individual **route in the routes/cars.ts file**

1. Firs add import in the **routes/cars.ts**

```JavaScript
import { authenticateKey } from '../middleware/auth.middleware';
```

2. In **app.ts** keep only this line

```JavaScript
app.use('/api/v1/cars', carRoutes);
```

* and in the **routes/car** change the lines

```JavaScript
//router.post('/', carController.createCar); 
router.post('/', authenticateKey, carController.createCar);
```

3. In the **car.http** send **POST** without keys

```HTTP
@endpoint = http://localhost:3000/api/v1/cars

###
# @name postACar
POST {{endpoint}} HTTP/1.1
content-type: application/json
//x-api-key: blahblah

{
  "make": "Make2",
  "model": "Model2"
}

###
```

*Response >>>*

```HTTP
HTTP/1.1 401 Unauthorized
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 66
ETag: W/"42-6yAF+Rr5riB+73FxM6cK8IfTRso"
Date: Sun, 11 Oct 2026 12:33:50 GMT
Connection: close{
**  "status": "fail",**
**  "message": **"Unauthorized: Missing api-key header"
}
```
