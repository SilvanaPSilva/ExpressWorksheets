## Testing Middleware Execution Order

Middleware runs in the order listed in the route. These two tests show how that order affects logging when a request has no API key.

##### Test Setup

In app.ts, disable global logging so it does not interfere with the tests:

```JavaScript
// app.use(logRequest);
app.use('/api/v1/cars', carRoutes);
```

For both tests, send the same POST without x-api-key using REST Client:

```HTTP
@endpoint = http://localhost:3000/api/v1/cars

###
# @name postACar
POST {{endpoint}} HTTP/1.1
content-type: application/json

{
  "make": "Make2",
  "model": "Model2"
}
```


## Test 1: Logging Before Authentication

In routes/cars.ts, use:

```TypeScript
router.post('/', logRequest, authenticateKey, carController.createCar);
```

Observed results:

* Response: 401 Unauthorized.
* Terminal: POST /api/v1/cars.

The logger records the request and calls next(). Authentication then rejects it because the API key is missing.

## Test 2: Authentication Before Logging

Replace the previous POST line with:

```TypeScript
router.post('/', authenticateKey, logRequest, carController.createCar);
```

Observed results:

* Response: 401 Unauthorized.
* No new POST /api/v1/cars line appears in the terminal.

Authentication rejects the request without calling next(), so the logger and controller are never reached.

| Middleware order                    | Response without API key | Request logged? |
| ----------------------------------- | ------------------------ | --------------- |
| `logRequest`→`authenticateKey` | `401 Unauthorized`     | Yes             |
| `authenticateKey`→`logRequest` | `401 Unauthorized`     | No              |

Both orders protect the POST route. The order determines whether rejected requests are logged.
