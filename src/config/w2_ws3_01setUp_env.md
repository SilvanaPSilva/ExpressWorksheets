## Set up a .env file and use it for our environment variables.

**`.env`**: a file containing your settings, such as `PORT=3000`.

1. Add the file name **.env** to your **.gitignore**
2. Then *create a new file* called **.env** in your root folder (at the same level as /src).
   1. Add the following to the **.env** file

```JavaScript
PORT=3000
NODE_ENV=development
```

3. Install dotenv

```Shell
npm i
```

**`dotenv` is the package that reads the `.env` file.**

- **`.env`**: a file containing your settings, such as `PORT=3000`.
- **`dotenv`**: a library installed through npm.
- **`dotenv.config()`**: reads the `.env` file and makes its values available in `process.env`.



4. *Create a new folde*r in /src called **/config** and a *new file* called **env.ts** with the following code.

	This is necessary to **keep the project configuration in one place**.

	**`src/config`**: the folder where we organise configuration code.

	**`env.ts`**: reads the variables from `.env` and exports the `env` object.

	**`.env` stores the values; **

	**`env.ts` contains the code that reads and prepares those values for the application.**

```JavaScript
import dotenv from "dotenv";

dotenv.config();

export const env = {
	port: Number(process.env.PORT ?? 3001),
	nodeEnv: process.env.NODE_ENV ?? "development",
};
```

**`export`** permite usar `env` em outros arquivos.

* **`port`** lê `PORT` e converte para número; se não estiver definido, usa `3001`.
* **`nodeEnv`** lê `NODE_ENV`; se não estiver definido, usa `"development"`.

5. Next edit your **app.js** to import the env constant

```JavaScript
import { env } from "./config/env";
```

6. Change the code where you set the **PORT**

```JavaScript
const port = env.port
```

6.
