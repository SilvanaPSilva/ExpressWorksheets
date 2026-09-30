import express, {Application, Request, Response} from "express" ;
import carRoutes from './routes/cars';




const app: Application = express();
app.use(express.json());

// register car routes
app.use('/cars', carRoutes);

const PORT = process.env.PORT || 1000; 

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


app.listen(PORT, () => { 
    console.log("Server is running on port", PORT);
});

