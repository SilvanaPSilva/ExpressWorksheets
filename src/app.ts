import express, {Application, Request, Response} from "express" ;
import carRoutes from './routes/cars'; // 3rd. steps | Edit t
// he app.ts file to import the routes
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from "./config/swagger";
import 'dotenv/config';
//old imports
//import { env } from "./config/env";
//import { connectDB } from "./config/database";
//import {authenticateKey} from './middleware/auth.middleware';
//import { logRequest } from "./middleware/logging.middleware";


//const PORT = process.env.PORT || 1000; W2 not working because process.env.PORT is undefined. So, we will use the env.port from the env.ts file instead.
//const PORT = env.port; 

//This prepares the Server to RECEIVE Requests and SEND Responses.
export const app: Application = express();
console.log("Express environment:", app.get("env"));
console.log("NODE_ENV:", process.env.NODE_ENV);
// #region more details
/*  Authentication BEFORE the Logging Middleware.
 Put before the loggin only register the routes that pass the authentication middleware. 
 This means that the routes will only be accessible if the request has a valid API key in the headers.
*/
//app.use('/api/v1/cars', authenticateKey, carRoutes)

//Middleware de Logging
//Logging means recording information. It records the Method and URL of each request in the terminal.
//app.use(logRequest);
/* This part was moved to the logging.middleware.ts It is now imported and used as a middleware in the app.ts file.
app.use((req, _res, next) => { 
    console.log(`${req.method} ${req.originalUrl}`); 
    next(); 
});*/ 
// #endregion
app.use(express.json()) // controllers > services > models > database

/* MORE ABOUT THE CODE ABOVE:
>> const app:        Application = express(): calls express() to create the application and stores it in app.
>> PORT:             stores the port number, such as 1000. It is not the server.
>> express.json():   reads JSON data sent in the request body and makes it available in req.body.

>> middleware:       Displays the request method and URL in the terminal, such as GET /cars. Then it calls next().
                    app.use((req, _res, next) => { 
                        console.log(`${req.method} ${req.originalUrl}`); 
                        next(); 
                    }); 
>>app.listen(PORT, ...): starts the server on that port.
*/

// Register routes
//app.use('/cars', carRoutes);

/* Authentication AFTER the Logging Middleware. 
 This means the registered the block resquests will be logged in the terminal,
 but only the requests that pass the authentication middleware will be processed by the carRoutes router. 
 The requests that do not pass the authentication middleware will be rejected with a 401 Unauthorized 
 response and will not reach the carRoutes router.
*/
//app.use(authenticateKey); // Requires x-api-key for all resquest reaching the carRoutes router resgistered after it.
app.use('/api/v1/cars', carRoutes);// Registers the car routes without adding autentication.
//app.use('/api/v1/cars', authenticateKey, carRoutes);//Requires x-api-key only for car routes, then forwards the request to the router.

app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec)
);

//Routes
app.get("/ping", async (_req : Request, res: Response) => {
    res.json({ 
    message: "Hello from Sil"  
    }); 
}); 

app.get('/bananas', async (_req: Request, res: Response) => {
  res.json({
    message: "This is Bananas",
  });
});

app.get('/passionfruit', async (_req : Request, res: Response) => {
    res.json({
        message: "This is Passion Fruit",
    });
});

app.get("/pong", (_req : Request, res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, res: Response) => {
    console.log("Received request to /pung");
     throw new Error("Simulated error in /pung route");
});


//const startServer = async () => {
//  await connectDB();
//  app.listen(PORT, () => { 
//        console.log("Server is running on port", PORT);
//  });
//};

//startServer();
