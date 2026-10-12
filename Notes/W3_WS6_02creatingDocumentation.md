## Creating the Documentation Page

In src/app.ts, add:

```TypeScript
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
```

These imports have different purposes:

| Import          | Purpose                                  |
| --------------- | ---------------------------------------- |
| `swaggerUi`   | Provides the documentation interface     |
| `swaggerSpec` | Contains the generated API specification |

Register the documentation page:

```TypeScript
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)
);
```

Start the server:

```Shell
npm run dev
```

Openhttp://localhost:3000/api-docs
