## Project Configuration

After installing the packages and creating the project structure, configure these files before implementing the backend.

| Step | File                 | Action                                                                                        | Purpose                                                                  |
| ---- | -------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1    | `.gitignore`       | Add`node_modules/`, `.env`, `dist/`, and `coverage/`.                                 | Prevent dependencies, secrets, and generated files from being committed. |
| 2    | `package.json`     | Configure the scripts:`dev`, `build`, `start`, `test`, and optionally `test:watch`. | Define commands to run, compile, and test the project.                   |
| 3    | `tsconfig.json`    | Review compiler options, module settings, output directory, and included files.               | Define how TypeScript checks and compiles the project.                   |
| 4    | `vitest.config.ts` | Configure the test environment, test file patterns, and`tests/setup.ts` if needed.          | Define how automated tests run.                                          |
| 5    | `.env`             | Add environment variables such as`PORT`, `MONGODB_URI`, and `NODE_ENV`.                 | Provide configuration values for the application.                        |

### Step 1 — Configure `.gitignore`

Save the ignore rules before committing project files. In particular, `.env` should be ignored before adding credentials.

```
node_modules/
.env
dist/
coverage/
```


### Step 2 — Configure `package.json`

Add scripts for the development workflow:

| Script         | Command to run it      | Purpose                                               |
| -------------- | ---------------------- | ----------------------------------------------------- |
| `dev`        | `npm run dev`        | Start the development server with automatic restarts. |
| `build`      | `npm run build`      | Compile TypeScript into JavaScript.                   |
| `start`      | `npm start`          | Run the compiled application.                         |
| `test`       | `npm test`           | Run the automated tests once.                         |
| `test:watch` | `npm run test:watch` | Rerun tests when files change.                        |


```json
  "scripts": {
    "build": "tsc",
    "start": "node build/src/server.js",
    "dev": "tsx watch src/server.ts",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
```


### Step 3 — Configure `tsconfig.json`

```json
{ 
    "compilerOptions": { 
        "target": "ES2022",
        "module": "NodeNext",
        "moduleResolution": "NodeNext", 
        "outDir": "./build", 
        "rootDir": "./", 

        /* Strict Type-Checking */
        "strict": true, 
        "noImplicitReturns": true, 
        "noUnusedLocals": true, 
        "noUnusedParameters": true, 
        "noImplicitOverride": true, 
        "noFallthroughCasesInSwitch": true,

        /* Interop & Resolution */ 
        "esModuleInterop": true, 
        "forceConsistentCasingInFileNames": true,
        "resolveJsonModule": true, 
        "isolatedModules": true, 
        "skipLibCheck": true, 
      
        /* Emit & Types */ 
        "sourceMap": true, 
        "types": ["node","vitest/globals"] 
        }, 

        "include": ["src/**/*", "tests/**/*"], 
        "exclude": ["node_modules", "build"] 
    }
```



Review:

- **Input files:** which TypeScript files should be compiled.
- **Output directory:** where compiled JavaScript should be saved.
- **Module settings:** how imports and exports are handled.
- **Strict checking:** how thoroughly TypeScript checks types.

> The compiled server path must match the path used by the `start` script in `package.json`.

### Step 4 — Configure `vitest.config.ts`

Set up the Node.js test environment and any required test options.

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
    setupFiles: './tests/setup.ts',
  },
});
```

If the configuration references `tests/setup.ts`, create and implement that file before running the tests.

### Step 5 — Configure `.env`

Add the environment variables required by the backend. Their names must match those loaded and validated by `src/config/env.ts`.

```shell
PORT=3000
NODE_ENV=development
MONGODB_URI="mongodb+srv://silpereiradasilva_db_user:s00273672@cluster0.fnaf1ts.mongodb.net/?appName=Cluster0"
```

> **Next:** Implement `src/config/env.ts`, followed by the database configuration and the remaining backend files.
