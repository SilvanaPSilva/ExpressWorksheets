import express, {Application, Request, Response} from "express" ;
import { env } from "./config/env";
import carRoutes from './routes/cars'; // 3rd. steps | Edit the app.ts file to import the routes
import { connectDB } from "./config/database";

//const PORT = process.env.PORT || 1000; W2 not working because process.env.PORT is undefined. So, we will use the env.port from the env.ts file instead.
const PORT = env.port; 

//This prepares the Server to RECEIVE Requests and SEND Responses.
const app: Application = express();
app.use((req, _res, next) => { 
    console.log(`${req.method} ${req.originalUrl}`); 
    next(); 
}); 

// test > app.use(express.json()) > controllers > services > models > database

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
app.use('/api/v1/cars', carRoutes);//3.1 steps | Edit the app.ts file to register the routes (Tell the application to use this router)

app.get("/ping", async (_req : Request, res: Response) => {
    res.json({ 
    message: "Hello from Sil"  
    }); 
}); 

app.get('/bananas', async (_req : Request, res: Response) => { 
    res.json({ 
        message: "This is Bananas", 
    }); 
}); 

app.get('/passionfruit', async (_req : Request, res: Response) => { 
    res.json({ 
        message: "This is Passion Fruit", 
    }); 
}); 

const startServer = async () => {
  await connectDB();

app.listen(PORT, () => { 
    console.log("Server is running on port", PORT);
});
};

startServer();
