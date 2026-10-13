Installing **tsx.** It allows you to run TypeScript directly and restarts the server whenever you save changes

```Shell
npm i -D tsx
```

-***D*** install tsx as a development dependency.

tsx lets you execute typescript on Node without precompiling. It also watches files for changes.

Open package.json and add these lines inside the "scripts"

```JSON
"dev": "tsx watch src/app.ts",
"typecheck": "tsc --noEmit"
```

**Dev:** Runs the program and restarts it when you save changes

**Typecheck:** Check for TypeScript erros without generating JavaScript file.

'>> After add lines, you now, run it [***"dev": "tsx watch src/app.ts"***]

```Shell
npm run dev
```

When o type ***npm run dev*** , you running a monitoring program whic looks for changes in the src folder and if it finds them rebuilds the code and executes it. This means you dont need to repet ***build*** and ***start*** every time.
