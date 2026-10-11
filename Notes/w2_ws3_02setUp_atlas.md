## Set up an account with MongoDB Atlas which we will use to host our database.

* This year we will be hosting the development ***database from the beginning***.
* Create a free database deployment.

  * Log in to MongoDB Atlas and create a free database deployment.

  To create a free database deployment in **MongoDB Atlas**:

  1. Log in to [MongoDB Atlas](https://cloud.mongodb.com).
  2. Open your project and click **Create** to create a cluster.
  3. Select **Free / M0**.
  4. Choose a cloud provider and region.
  5. Enter a cluster name, such as **`Cluster0`**.
  6. Click **Create**. [MongoDB Docs](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/?utm_source=chatgpt.com)

  Then create a **database user** with a username and password, and configure network access so your application can connect. [MongoDB Docs](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/?utm_source=chatgpt.com)
* During this process you will asked to **add a user**, take note of the  **password** , you will need it for the connection string.
* You should also **adjust your network setting** so that your database is accessible from any IP Address, **use 0.0.0.0.**
* In real life your server would probably be hosted with a fixed IP address. Then limiting database access to this IP address gives you security.
* Note: There is a new VS extension called MongoDB for VS Code. You might like to try it. I haven’t used it yet.

Take note of your mongodb connection string and add it to you .env file

It will be something like:

```JavaScript
MONGODB_URI="mongodb+srv://sample_db_user:sample_password@cluster0.cpgnvxe.mongodb.net"
```
