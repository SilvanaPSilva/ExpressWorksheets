## Configure your application to use the database

1. Edit the **config.ts** file to use the connection string from the **.env** file

```JavaScript
mongoURI: process.env.MONGODB_URI ?? ""
```

2. Next install the **mongoose** package using npm.

```Shell
npm install mongoose
```

3. Add a **file** called **database.ts** to the ***config folder*** and add code to set up the database.

```JavaScript
import {env} from '../config/env';

import mongoose from 'mongoose';

const uri = env.mongoURI ;

export const connectDB = async (): Promise<void> => {
  try {
    console.log(`Connecting to MongoDB at ${uri}`);
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected (Mongoose): ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${(error as Error).message}`);
    process.exit(1);
  }
};
```

4. Edit the **app.ts** file to connect to the **database before starting to listen**. Replace the lines where you listen with the ones below.

```JavaScript
const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

};

startServer();
```

When your code runs again...

```Shell
 npm run dev
```

you should get a message saying that you are connected to database or an error message.

```Shell
◇ injected env (3) from .env
Connecting to MongoDB at...
MongoDB Connected (Mongoose): ....
Server is running on port 3000
```

If there is an error message check your environment variables and try again.

You may also get an error if your database does not have your current IP address in the allowed list.
