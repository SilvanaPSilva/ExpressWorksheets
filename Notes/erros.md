## OpenAPI Documentation vs API Response

Swagger displays both **documentation** and the **actual response received after executing a request**.

### 1. OpenAPI — Response Documentation

This comment describes a possible response:

```yaml
responses:
  200:
    description: Car deleted successfully
```

Swagger displays it in the **Responses** documentation table:

![alt text](image-1.png)

This description is available **before executing the request**. It does not delete the car or generate the response body.

### 2. Controller — Actual API Response

The controller sends the response when the deletion succeeds:

```ts
res.status(200).json({
    message: 'Car deleted successfully',
    data: deletedCar
});
```

After clicking **Execute**, Swagger displays the result:

![alt text](image-2.png)

| Code | What appears in Swagger |
| --- | --- |
| `res.status(200)` | The actual HTTP status code: **200**. |
| `message: 'Car deleted successfully'` | The confirmation message inside **Response body**. |
| `data: deletedCar` | The deleted car's information inside **Response body**. |

### Key Difference

| OpenAPI comment | Controller code |
| --- | --- |
| Documents the expected response. | Sends the actual response. |
| Appears in the documentation table. | Produces the status and response body after execution. |
| Changing the description only changes the documentation. | Changing `res.json(...)` changes the data returned by the API. |

> **OpenAPI describes the response. `res.status(...).json(...)` sends the response.**