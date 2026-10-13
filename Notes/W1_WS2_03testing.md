
Testing the **POST, DELETE** and **PUT** requests is a little more difficult. There are a number of tools we can use to create these **REQUESTS** and send them to the server. 

These tools send **HTTP requests** to an API, such as GET, POST, PUT, and DELETE

| Tool                  | Where you use it        | Main difference                                                                     |
| --------------------- | ----------------------- | ----------------------------------------------------------------------------------- |
| **curl**        | Terminal                | Requests are written as commands. Useful for scripts and automation.                |
| **Postman**     | A graphical application | You select the method, URL, headers, and body using input fields.                   |
| **REST Client** | VS Code extension       | Requests are written in`.http`files and sent by clicking **Send Request** . |

We will use a VS Code extension called REST Client

Install the VS Code Extension
**Rest Client.**

Then create a new folder called **tests** and a **file called cars.http** within this folder.

### **curl -** Run this command in the terminal:

```Shell
curl -X POST http://localhost:1000/api/v1/cars
-H "Content-Type: application/json"
-d '{"test":"post test"}'
```

* **-X POST** selects the HTTP method.
* **-H** adds a header.
* **-d** supplies the request body.

### **Postman** - Configure the request using these fields:

Field		Value
Method		POST
URL			http://localhost:1000/api/v1/cars
Body		Select raw, then JSON

```JSON
Enter this body and click Send:
{
  "test": "post test"
}
```



### REST Client - Write this request in tests/cars.http:

```HTTP
@endpoint = http://localhost:1000/api/v1/cars

POST {{endpoint}} HTTP/1.1
Content-Type: application/json

{
  "test": "post test"
}
```

* **`POST`** : o método HTTP do pedido. Na sua API, ele chama `createCar`.

* **`{{endpoint}}`** : usa o endereço definido na variável `@endpoint`.
* **`HTTP/1.1`** : a versão do protocolo HTTP.
* **`content-type: application/json`** : informa que os dados enviados no corpo do pedido estão em formato JSON.


###### Click Send Request above POST.

The blank line between the header and the JSON body is required. 

In this worksheet, **REST Client** keeps the test requests saved alongside the project code.
