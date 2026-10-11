### >> Why *"build"?*

Build transform the TypeScript em JavaScripty, for Node could run it.

```Shell
npm run build
```

When run, It read **src/app.ts** and **build/app.js**. Also, it check the erros of TypeScript

### *>> Next step*

We need run the servidor

```PowerShell
npm start
```

 This command will run the script **start** no **package.json**

```JSON
"start": "node build/app.js"
```

The Node run **build/app.js** and run the servidor. When the code arrive at **app.listen(...)** the servidor *start* wait for request at defined *port*.

**app.ts** < < < < < < < < < < <

```typescript
const PORT = process.env.PORT || 1000; [>>> PORT <<<]

const app: Application = express();

[>>> ROTE <<<]
app.get("/ping", async (_req: Request, res: Response) => {
    res.json(
        {
            message: "Hello from Silvana"
        });
});

app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
```

< < < < < < < < < < < **app.ts**

>> **Build** [ *npm run build*] preper the code, the **start** [*npm start*] ruan the servidor (port) to working
>>
