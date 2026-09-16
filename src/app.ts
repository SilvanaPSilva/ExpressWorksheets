import express, {Application, Request, Response} from "express" ; 
const PORT = process.env.PORT || 1000; 
const app: Application = express(); 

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

