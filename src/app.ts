import express, { Application, Request, Response } from "express";

const PORT = process.env.PORT || 1000;

const app: Application = express();

app.use((req, _res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

app.get("/ping", async (_req: Request, res: Response) => {
    res.json(
        {
            message: "Hello from Silvana"
        });
});

// import carRoutes from './routes/cars';

// const PORT = process.env.PORT || 1000;
// const app: Application = express();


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

