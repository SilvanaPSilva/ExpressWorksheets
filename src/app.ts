import express, {Application, Request, Response} from "express" ;
import { env } from "./config/env";
import carRoutes from './routes/cars';
import { connectDB } from "./config/database";

//const PORT = process.env.PORT || 1000; W2
const PORT = env.port; 
const app: Application = express(); 

app.use((req, _res, next) => { 
    console.log(`${req.method} ${req.originalUrl}`); 
    next(); 
}); 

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
