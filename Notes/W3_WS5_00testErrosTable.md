


| Error type                       | Cause                                          | Example                             | HTTP status in the current app      |
| -------------------------------- | ---------------------------------------------- | ----------------------------------- | ----------------------------------- |
| `SyntaxError`                  | Invalid JSON syntax                            | Trailing comma after the last field | **400 Bad Request**           |
| `ValidatorError`—`required` | Missing required field                         | No`model`field                    | **500 Internal Server Error** |
| `ValidatorError`—`min`      | Value below the minimum                        | `year: 1940`                      | **500 Internal Server Error** |
| `CastError`                    | Value cannot be converted to the expected type | `year: "abc"`                     | Not tested yet                      |
