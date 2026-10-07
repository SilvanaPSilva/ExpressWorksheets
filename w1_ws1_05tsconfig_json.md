## Understanding `tsconfig.json`

The `tsconfig.json` file contains the configuration used by the **TypeScript compiler (`tsc`)**.

It defines how TypeScript should check the code, which files should be compiled, and how the JavaScript output should be generated.

---

### Basic Compiler Configuration

#### `"target": "ES2022"`

Defines the version of JavaScript that TypeScript should generate.

`ES2022` is the 2022 version of the ECMAScript (JavaScript) standard.

```text
TypeScript (.ts)
      ↓
     tsc
      ↓
JavaScript ES2022 (.js)
```

---

#### `"module": "NodeNext"`

A **module** allows code to be separated into different files and shared using imports and exports. `NodeNext` tells TypeScript to use module behaviour compatible with modern Node.js.

#### `"moduleResolution": "NodeNext"`

Defines **how TypeScript finds imported modules**. TypeScript needs to understand how to locate and resolve the `express` module. `NodeNext` tells TypeScript to follow modern Node.js rules when resolving modules.

For example:

```typescript
import express from "express";
```


---

#### `"rootDir": "./src"`

Defines where our **TypeScript source code** is located.

```text
src/
└── app.ts
```

In this project, our TypeScript files are stored inside `src`.

---

#### `"outDir": "./build"`

Defines where TypeScript should place the **compiled JavaScript files**.

```text
src/app.ts
    ↓
   tsc
    ↓
build/app.js
```

So:

- `src` = source TypeScript code
- `build` = generated JavaScript code

---

## Strict Type-Checking

These options make TypeScript check our code more strictly and help identify possible mistakes.

#### `"strict": true`

Enables TypeScript's strict type-checking rules.

It helps detect possible type-related problems while writing the code.

---

#### `"noImplicitReturns": true`

Checks that functions return a value where a return value is expected.

It helps identify functions where some execution paths may forget to return something.

---

#### `"noUnusedLocals": true`

Reports local variables that are declared but never used.

```typescript
const name = "John"; // warning/error if never used
```

---

#### `"noUnusedParameters": true`

Reports function parameters that are declared but never used.

```typescript
function hello(name: string) {
    console.log("Hello");
}
```

Here, `name` is declared but not used.

---

#### `"noImplicitOverride": true`

Requires the `override` keyword when a class method overrides a method from a parent class.

This makes inheritance clearer and helps prevent accidental overrides.

---

#### `"noFallthroughCasesInSwitch": true`

Helps prevent accidental fall-through between `case` blocks in a `switch`.

It can detect cases where a missing `break`, `return`, or similar control flow could cause unintended behaviour.

---

## Interop & Resolution

These options control how TypeScript works with modules, files and other resources.

#### `"esModuleInterop": true`

Improves compatibility when importing modules that use different JavaScript module formats.

This can make imports easier to work with.

---

#### `"forceConsistentCasingInFileNames": true`

Makes TypeScript check that file names use consistent uppercase and lowercase letters.

For example, if the file is:

```text
cars.ts
```

we should not refer to it as:

```text
Cars.ts
```

This helps avoid problems when moving the project between different operating systems.

---

#### `"resolveJsonModule": true`

Allows JSON files to be imported into TypeScript.

For example:

```typescript
import data from "./data.json";
```

---

#### `"isolatedModules": true`

Makes sure each TypeScript file can be processed independently.

This helps ensure the code works correctly with tools that compile files separately.

---

#### `"skipLibCheck": true`

Skips type-checking of declaration files (`.d.ts`) from libraries.

This can make type-checking faster because TypeScript focuses more on our project's code instead of checking all library declaration files.

---

## Emit & Types

These options control additional files produced during compilation and which type definitions are available.

#### `"sourceMap": true`

Generates source map (`.map`) files during compilation.

Source maps connect the generated JavaScript back to the original TypeScript, which is useful when debugging.

```text
app.ts
  ↓
Compile
  ↓
app.js
app.js.map
```

---

#### `"types": ["node"]`

Makes the Node.js type definitions available to TypeScript.

This helps TypeScript understand Node.js APIs and features.

---

## Files Included and Excluded

#### `"include": ["src/**/*"]`

Defines which files TypeScript should include.

```text
src/**/*
```

means files inside `src` and its subfolders.

For example:

```text
src/
├── app.ts          ✓
├── routes/
│   └── cars.ts     ✓
└── controllers/
    └── cars.ts     ✓
```

---

#### `"exclude": ["node_modules", "build"]`

Defines folders that should not be included in the TypeScript project.

- `node_modules` → contains installed packages/dependencies.
- `build` → contains generated/compiled files.

---

## Simple Summary

```text
tsconfig.json
│
├── target
│   └── Which JavaScript version to generate
│
├── module / moduleResolution
│   └── How modules/imports work
│
├── rootDir
│   └── Where our TypeScript code is located → src/
│
├── outDir
│   └── Where compiled JavaScript goes → build/
│
├── Strict Type-Checking
│   └── Helps detect mistakes in our code
│
├── Interop & Resolution
│   └── Controls compatibility and module/file handling
│
├── sourceMap / types
│   └── Debugging information and Node.js types
│
├── include
│   └── What TypeScript should include
│
└── exclude
    └── What TypeScript should exclude
```

### Main Idea

`tsconfig.json` is the **instruction/configuration file for the TypeScript compiler**.

It tells TypeScript:

> **Where is my code? What should I check? How should I compile it? And where should I put the result?**
