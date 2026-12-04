### Node.js, Express, and VS Code

| Tool          | What it is                        | Role 
| ---           | ---                               | --- 
| **Node.js**   | A JavaScript runtime environment. | Executes JavaScript outside the browser, allowing backend code to run. 
| **Express**   | A web framework for Node.js.      | Provides tools for routes, middleware, requests, and responses. 
| **VS Code**   | A code editor.                    | Provides a workspace where you write and edit code.

### What Is a Framework?

A **framework** provides a reusable structure and tools for building an application, so you do not have to build everything from scratch.

For example:

```ts
app.get('/cars', carController.getCars);
```

Express recognises a GET request to `/cars` and calls the specified controller method. You write the application's behaviour.

### Frontend and Backend Frameworks

| Type                      | Purpose                                                       | Examples 
| ---                       | ---                                                           | --- 
| **Frontend framework**    | Helps build the interface users interact with in the browser. | Angular, Vue 
| **Backend framework**     | Helps build server applications, APIs, and request handling.  | Express, Fastify, Koa, NestJS 

### Frontend Frameworks

A **frontend framework** provides tools and structure for building the interface users interact with in the browser.

| Framework     | Main characteristics |
| ---           | --- 
| **Angular**   | Provides a structured approach with components, routing, forms, and dependency injection. 
| **Vue.js**    | Uses components and reactive data to build interfaces. 
| **Svelte**    | Compiles components into JavaScript that updates the interface. 
| **Ember.js**  | Provides built-in tools and conventions for organising web applications. 
| **Aurelia**   | Uses components and data binding to build interfaces. 
| **SolidJS**   | Uses components and fine-grained reactivity to update the interface. 

> **React** is also used for frontend development, but it is a **UI library**, rather than a complete framework.

Frontend interfaces use **HTML, CSS, and JavaScript**. Many frameworks also support **TypeScript**.

### Backend Frameworks

A **backend framework** provides tools and structure for building server applications and APIs. It helps handle routes, requests, responses, and middleware.

| Framework         | Language / Platform               | Main characteristics |
| ---               | ---                               | --- |
| **Express**       | JavaScript / TypeScript — Node.js | Flexible framework based on routes and middleware. 
| **Fastify**       | JavaScript / TypeScript — Node.js | Provides plugins and schema-based validation. 
| **Koa**           | JavaScript / TypeScript — Node.js | Provides a small foundation centred on middleware. 
| **NestJS**        | JavaScript / TypeScript — Node.js | Organises applications using modules, controllers, and services. 
| **Django**        | Python                            | Includes tools for database access, authentication, and administration. 
| **Flask**         | Python                            | Provides a small foundation that can be extended with additional packages. 
| **Spring Boot**   | Java ecosystem                    | Simplifies building and configuring Spring backend applications. 
| **Laravel**       | PHP                               | Includes routing, database tools, validation, and authentication. 
| **ASP.NET Core**  | .NET, commonly C#                 | Supports building web applications and APIs. 


### How They Work Together

**You write code in VS Code → Node.js executes it → Express handles API requests according to your routes and middleware.**

> **Node.js is a runtime, not a framework.** Express runs on Node.js. You can replace Express with another compatible framework while continuing to use Node.js.