## Authentication for All Car Route

To send a request with the appropriate header we can use RestClient:

```HTTP
###
GET http://localhost:3000/api/v1/cars HTTP/1.1
content-type: application/json
x-api-key: blahblah
```

The above sends a request with an **`x-api-key` header** whose value is  **`blahblah`** .

We could decide that we *want to allow* most routes without authentication, but **require** an *api-key on all the /api/v1/cars routes*.

**Delete** the **app.use(authenciateKey)** line,

```TypeScript
app.use(authenticateKey);
```

and **edit** the line where we use the router so that the function is **called BEFORE** any of the *route handlers.*

Instead this:

```JavaScript
app.use('/api/v1/cars', carRoutes);
```

Change for:

```TypeScript
app.use('/api/v1/cars', authenticateKey, carRoutes);
```

Test to see that the /ping route is not protected but all of the /cars routes are.

[http://localhost:3000/ping](http://localhost:3000/ping)

```JSON
{
  "message": "Hello from Sil"
}
```

[http://localhost:3000/api/v1/cars](http://localhost:3000/api/v1/cars) **OR** [http://localhost:3000/api/v1/cars/123](http://localhost:3000/api/v1/cars/123)

```JSON
{
  "status":"fail",
  "message":"Unauthorized: Missing api-key header"
}
```

[http://localhost:3000/badroute](http://localhost:3000/badroute)

```JSON
Cannot GET /badroute
```

This URL does not exist. This is the respond without global authentication blocking the request
