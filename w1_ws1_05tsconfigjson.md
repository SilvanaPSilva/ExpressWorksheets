### What is `tsconfig.json`?

The `tsconfig.json` file is the configuration file for TypeScript.

It tells the TypeScript ``compiler`` how the project should be compiled.

For example, it can specify:

- Where the TypeScript source code is located;
- Where the compiled JavaScript files should be created;
- Which JavaScript version should be generated;
- Which files should be included or excluded from compilation;
- Which TypeScript checking rules should be used.

In this project:

- `rootDir: "./src"` → the TypeScript source code is inside the `src` folder.
- `outDir: "./build"` → the compiled JavaScript files are placed inside the `build` folder.
- `target: "ES2022"` → TypeScript compiles the code targeting the ES2022 JavaScript version.

So, in a simple way:

`tsconfig.json` = instructions for the TypeScript compiler.

---

**Compiler:** A program that converts source code from one form into another.

In this project, the TypeScript compiler (`tsc`) converts TypeScript (`.ts`) files into JavaScript (`.js`) files.

---


**ES2022 (ECMAScript 2022):** A version of the JavaScript standard.

In this project, `"target": "ES2022"` tells the TypeScript compiler to generate JavaScript that follows the ES2022 standard.
