## Testing Mongoose Validation with a Missing Required Field

**Purpose:** check what happens when a **POST** request is **missing a required field.**

The car schema requires both `make` and `model`. In this test, we send only `make`.

###### 1. Request [car.http]

*Send this POST using REST Client. Include the API key so authentication allows the request to continue.*

```http
###
# @name postACar
POST {{endpoint}} HTTP/1.1
content-type: application/json
x-api-key: blahblah

{
  "make": "Make2"
}
```

##### 2. Execution Order

The **POST** ***[routes/cars.ts]* **route is registered as:

```ts
router.post('/', authenticateKey, logRequest, carController.createCar);
```

1. **`authenticateKey`** allows the request because the API key is present.
2. **`logRequest`** writes `POST /api/v1/cars` in the terminal.
3. **`carController.createCar`** calls the service to create the car.

In the service ***[services/cars.ts]***

```ts
const car = new CarModel(carData);
return await car.save();
```

Mongoose validates the document when `car.save()` runs. Because `model` is missing, validation fails.

### Observed Result

**HTTP**

```http
HTTP/1.1 500 Internal Server Error
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 382
ETag: W/"17e-Gk0N+UHONrvrj7bve9JmFlqqPmo"
Date: Sun, 11 Oct 2026 18:12:32 GMT
Connection: close

{
  "message": "Error inserting into MongoDB",
  "error": {
    "errors": {
      "model": {
        "name": "ValidatorError",
        "message": "Path `model` is required.",
        "properties": {
          "message": "Path `model` is required.",
          "type": "required",
          "path": "model"
        },
        "kind": "required",
        "path": "model"
      }
    },
    "_message": "Car validation failed",
    "name": "ValidationError",
    "message": "Car validation failed: model: Path `model` is required."
  }
}
```

The error included:

* The car was not saved.
* The controller currently returns `500` when this operation fails.
* `A trailing comma makes the JSON invalid. In our earlier attempt, Express returned 400 Bad Request while parsing the body, before Mongoose validation could run.`

**Terminal:**

```Shell
POST /api/v1/cars
```
