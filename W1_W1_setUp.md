## Setting Up Node.js, Express and TypeScript
These steps configure the packages and dependencies needed for the backend project.

### Summary
| Command                               | Purpose 
|---                                    |---
| `npm init -y`                         | Initializes the npm project and creates `package.json` 
| `npm i express`                       | Installs Express 
| `npm i -D typescript`                 | Installs TypeScript as a development dependency 
| `npm i -D @types/express @types/node` | Installs the type definitions for Express and Node.js 

### Step 1 — Initialize the npm Project
```bash
npm init -y
```

This initializes the npm project and creates the `package.json` file.
The `package.json` file contains information about the project and its dependencies.
---

### Step 2 — Install Express
```bash
npm i express
```

This installs **Express** as a project dependency.
After installing Express, the `package.json` file is updated and Express appears under `dependencies`.
---

### Step 3 — Install TypeScript
```bash
npm i -D typescript
```

This installs **TypeScript** as a development dependency.
The `-D` option means that the package is added under `devDependencies` in the `package.json` file.
---

### Step 4 — Install Type Definitions
```bash
npm i -D @types/express @types/node
```

This installs the type definitions used by **Express** and **Node.js**.
They are installed as development dependencies.
---

> **Note:** These steps configure the Node.js/Express/TypeScript project. They are not configuring Git or VS Code.