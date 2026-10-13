## Manual testing with variables

We are still testing requests manually by clicking Send Request. Automated testing will be covered later.
Variables in the **cars.http** file help us reuse values and test the same car without copying its ID manually.

#### **1. Define the API address**

```JavaScript
@endpoint = http://localhost:3006/api/v1/cars
```

- @endpoint defines a variable.
- {{endpoint}} uses its value.
- The port must match the port shown in the server terminal.

#### **2. Name the POST request**

```JavaScript
###
# @name postACar
POST {{endpoint}} HTTP/1.1
content-type: application/json

{
  "make": "Make2",
  "model": "Model2"
}

###

@newCar = {{postACar.response.body._id}}
```

* 
* POST		Sends a request to create a car
* {{endpoint}}	Uses the API address
* HTTP/1.1		Specifies the HTTP protocol version
* Content-Type: application/json Indicates that the request body contains JSON
* JSON body	Supplies the car data

```JavaScript
###
GET  {{endpoint}}/{{newCar}} HTTP/3.0
content-type: application/json
```

##### Does # @name postACar create the car?

	No. It only names the request.

	Clicking Send Request sends the POST, which calls createCar through the router.

	The controller then calls the service to save the car in MongoDB.

##### Why does the name come before POST?

	It tells REST Client: “The request below is named postACar.” Keep those lines together, as shown above.


4. Get the ID from the response

@newCar = {{postACar.response.body._id}}

This defines newCar using the _id returned by the named POST.
Part	Meaning
postACar	The named request
.response	Its response
.body	The response body
._id	The ID of the created car

5. Use the ID in another request

GET {{endpoint}}/{{newCar}} HTTP/1.1

Click Send Request above this GET. It retrieves the car created by the POST.
You can also use {{newCar}} in PUT and DELETE requests.
Why are we doing this?
In WS3, we copied the ID manually. Now the later requests use the ID from the latest POST response automatically. We still click Send Request ourselves, so this remains manual testing.
