## Endpoints

The API [**Application Programming Interface** ] will have the following endpoints:

| **GET**    | /cars      |
| ---------------- | ---------- |
| **POST**   | /cars      |
| **GET**    | /cars/{id} |
| **DELETE** | /cars/{id} |
| **PUT**    | /cars/{id} |

The base uri will be **/api/v1:**

* The first two endpoints are to the  **set of resources** .
* The second two endpoints have a parameter. They are called on  **an individual resource**. The ***id*** of the resource is at the end of the uri.

Note that the ***POST*** and ***PUT*** requests will include data to be stored on the server.

## Our file structure

We want to ***establish good practice*** from the beginning by ***separating the application into different layers***. We will have a file structure
that reflects these layers. An alternative is to have a file structure based on features.

* **Route**
* **Controller** .

The ***Route layer*** is the entry point into the API, its job is map a HTTP request to the correct ***Controller*** method.
