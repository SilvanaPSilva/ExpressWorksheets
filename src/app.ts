import express, { Application, Request, Response } from "express";
import { errorHandler } from "./middleware/error.middleware";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import cors from 'cors';
import 'dotenv/config';
import carRoutes from './routes/cars';
import authRoutes from './routes/auth';
import cookieParser from "cookie-parser";
import { env } from "./config/env";

//This prepares the Server to RECEIVE Requests and SEND Responses.
export const app: Application = express();
console.log("Express environment:", app.get("env"));
console.log("NODE_ENV:", process.env.NODE_ENV);

app.use(cookieParser());

// app.use(cors({ 
//     origin: 'http://localhost:4200', credentials: true 
// }));

app.use(cors({
    origin: env.clientOrigin,
    credentials: true
}));

app.use(express.json())
// reads JSON data sent in the request body and makes it available in req.body.

app.use('/api/v1/auth', authRoutes);
// ... the rest of app.ts

app.use('/api/v1/cars', carRoutes);
// Registers the car routes without adding autentication.

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)
);

//Routes
app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "Hello from Sil"
    });
});

app.get('/bananas', async (_req: Request, res: Response) => {
    res.json({
        message: "This is Bananas",
    });
});

app.get('/passionfruit', async (_req: Request, res: Response) => {
    res.json({
        message: "This is Passion Fruit",
    });
});

app.get("/pong", (_req: Request, res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req: Request, res: Response) => {
    console.log("Received request to /pung");
    throw new Error("Simulated error in /pung route");
});

app.use(errorHandler)

