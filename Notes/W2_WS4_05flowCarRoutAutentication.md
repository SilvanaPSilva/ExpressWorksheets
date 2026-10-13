## Authentication for car routes only

Remove the global `app.use(authenticateKey)` and use:

```ts
//Only RouteCar autentication
app.use('/api/v1/cars', carRoutes);

//Any of autentication
app.use('/api/v1/cars', authenticateKey, carRoutes);
```

### Request to `/api/v1/cars`

1. The browser sends a **GET request**.
2. The logging middleware records it and calls `next()`.
3. The path matches `/api/v1/cars`, so `authenticateKey` runs.
4. **Without `x-api-key`:** it responds with **401 Unauthorized**.
5. **With `x-api-key`:** it calls `next()`, and `carRoutes` handles the request.

### Request to `/ping`

1. The browser sends a **GET request**.
2. The logging middleware records it and calls `next()`.
3. The path does not match `/api/v1/cars`, so this authentication middleware is skipped.
4. The `/ping` route responds with **“Hello from Sil”**.
