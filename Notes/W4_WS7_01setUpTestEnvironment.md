## Setup the Test Environment

**Purpose:** prepare the project to run automated tests for the API.

We use two testing tools:

| Package             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| **Vitest**    | Runs tests and checks their results         |
| **Supertest** | Makes HTTP requests to the API during tests |

Install them as development dependencies:

```Shell
npm install -D vitest supertest @types/supertest typescript
```

`@types/supertest` provides *TypeScript types* for *Supertest.* Development dependencies are tools used during development and testing

#### Vitest Configuration

Create **vite.config.ts** in the project root, **beside package.json**:

```TypeScript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
  },
});
```

| Setting                 | Purpose                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `globals: true`       | Makes`describe`,`it`and`expect`available without importing them in every test file |
| `environment: 'node'` | Runs tests in a Node.js environment                                                      |
| `clearMocks: true`    | Clears mock call history between tests                                                   |
| `restoreMocks: true`  | Restores functions replaced by spies between tests                                       |

*Mocks are simulated functions used in tests.
This file **(vite.config.ts)** configures how tests run; it does not contain the tests themselves.

## TypeScript Configuration

Update these settings in **tsconfig.json**, preserving the other configuration and:

*Change the **rootDir to** `"./"`*

*Change **include** to `["src/**/*", "tests/**/*"]`*

*Inside compilerOptions:*

```JSON
"rootDir": "./",
"types": ["node", "vitest/globals"]
```

*At the top level change the rootDir to **“./”** for **["src/**/*****", "tests/**/*"]***

```JSON
"include": ["src/**/*", "tests/**/*"]
```

* `types`includes Node.js and Vitest global type definitions.
* `rootDir`allows source files and tests to be compiled from the project root.
* `include`includes both the application and test folders.

## Package Scripts

Update the scripts in package.json:

```JSON
"scripts": {
"build": "tsc",
"start": "node build/src/server.js",
"dev": "tsx watch src/server.ts",
"typecheck": "tsc --noEmit",
"test": "vitest run",
"test:run": "vitest run",
"test:watch": "vitest"
}
```

| Script         | Purpose                                             |
| -------------- | --------------------------------------------------- |
| `test`       | Runs the tests once                                 |
| `test:run`   | Runs the tests once; equivalent to`test`          |
| `test:watch` | Watches for changes and reruns tests                |
| `dev`        | Starts the development server from`src/server.ts` |
| `start`      | Runs the compiled server                            |

With `rootDir: "./"` and `outDir: "build"`, the compiled server is located at `build/src/server.js`.

**The next step is to create `src/server.ts` and move server startup out of `app.ts`. Until then, the updated `dev` and `start` scripts are not ready to run.**
