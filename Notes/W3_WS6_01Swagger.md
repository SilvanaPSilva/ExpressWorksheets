## Installing and Configuring Swagger

**Purpose**: generate OpenAPI documentation from annotations in the source code and display it using Swagger UI.

Install the packages:

```Shell
npm install swagger-jsdoc swagger-ui-express
```

Install their TypeScript types:

```Shell
npm install -D @types/swagger-jsdoc @types/swagger-ui-express
```

* **swagger-jsdoc** reads the annotations and generates the OpenAPI specification.
* **swagger-ui-express** displays the specification as a documentation page.

Create src/config/swagger.ts:

```TypeScript
import swaggerJSDoc from 'swagger-jsdoc';const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Car API',
      version: '1.0.0',
      description: 'REST API for managing cars'
    },
    servers: [
      {
        url: '/api/v1'
      }
    ]
  },
  apis: ['./src/controllers/*.ts']
};export const swaggerSpec = swaggerJSDoc(options);
```

The apis setting identifies the files containing documentation annotations. The server URL /api/v1 is combined with documented paths such as /cars.
