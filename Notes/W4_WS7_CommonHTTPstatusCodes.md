## Common HTTP Status Codes

| Code          | Name                  | Meaning                                                | General example                            |
| ------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------ |
| **200** | OK                    | The request completed successfully                     | Retrieve a user profile                    |
| **201** | Created               | A new resource was created                             | Create an account                          |
| **204** | No Content            | Success, with no response body                         | Delete a record                            |
| **400** | Bad Request           | The request is malformed or invalid                    | Invalid JSON                               |
| **401** | Unauthorized          | Authentication credentials are missing or invalid      | Missing or expired token                   |
| **403** | Forbidden             | The server refuses permission to access the resource   | Access to an admin-only page               |
| **404** | Not Found             | The requested resource was not found                   | Unknown URL or record                      |
| **409** | Conflict              | The request conflicts with the current resource state  | Username already registered                |
| **422** | Unprocessable Content | The content is well formed but cannot be processed     | Invalid field values                       |
| **429** | Too Many Requests     | Too many requests were sent within a given period      | Request rate limit exceeded                |
| **500** | Internal Server Error | An unexpected server error occurred                    | Unhandled application error                |
| **502** | Bad Gateway           | A gateway received an invalid upstream response        | Proxy receives an invalid backend response |
| **503** | Service Unavailable   | The service is temporarily unavailable                 | Maintenance or overload                    |
| **504** | Gateway Timeout       | A gateway did not receive an upstream response in time | Backend takes too long to respond          |
