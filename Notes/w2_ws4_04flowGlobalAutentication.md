## Flow middelware global authentication

### Request flow: browser → logging → authentication

When you open **`http://localhost:3000/api/v1/cars`** in the browser:

1. **The browser automatically sends a GET request** to `/api/v1/cars` when you press Enter. You did not write the code that sends this request.
2. In **`app.ts`**, the logging middleware records the method and URL in the terminal, then calls `next()`:

   ```ts
   app.use((req, _res, next) => {
       console.log(`${req.method} ${req.originalUrl}`);
       next();
   });
   ```

   The terminal displays:

   ```text
   GET /api/v1/cars
   ```
3. The request continues to the authentication middleware registered in `app.ts`:

   ```ts
   //This authentication middleware requires the x-api-key header to let the request continue.
   app.use(authenticateKey);

   or

   //Any of autentication
   app.use('/api/v1/cars', authenticateKey, carRoutes);
   ```
4. In **`auth.middleware.ts`**, `authenticateKey` checks the request headers:

   ```ts
   const apiKey = req.headers['x-api-key'];
   ```
5. Because the browser request does not include `x-api-key`, the middleware sends **401 Unauthorized**:

   ```json
   {
     "status": "fail",
     "message": "Unauthorized: Missing api-key header"
   }
   ```

**The request stops at authentication.** The middleware does not call `next()`, so the request does not reach `carRoutes` or the controller.
