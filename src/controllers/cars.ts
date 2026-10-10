import {Request, Response} from 'express';

export class CarController { 
    getCars = async (_req: Request, res: Response): Promise<void> => {

        res.status(200).json({ success: true, 
            data: "this is just dummy for now a response to the get all cars request"
        })
    } //{"success":true,"data":"this is just dummy for now a response to the get all cars request"}

getCarById = async (req: Request, res: Response): Promise<void> => { 
    res.status(200).json({
        success: true,
        data: `this is just dummy for now a response to the get car by id request with car id ${req.params.id}` }); 
    }; //{"success":true,"data":"this is just dummy for now a response to the get car by id request with car id 5"}
    

createCar = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({ 
        success: true,
        data: `this is just dummy for now a response to the create car request the data received in the request body is: ${JSON.stringify(req.body)}`
    }); 
}; 

updateCar = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({
        success: true, 
        data: `this is just dummy for now a response to the update car by id request with car id ${req.params.id}` });
    }; 

deleteCar = async (_req: Request, res: Response): Promise<void> => { 
    res.status(200).json({
        success: true, 
        data: `this is just dummy for now a response to the delete car by id request with car id ${_req.params.id}`
    }); 
    }; 
} 

 /*
The code above is defining five functions. Each of which is a request handling function.
The function takes two parameters: a request and a response.

>> Request Handling Function: it handles an incoming request.
- **req** contains the request; **req.body** contains the data sent.
- **res** allows you to send a response.
- **res.status(200).json(...)** sends a response with status 200 and JSON data.
- **JSON.stringify(req.body)** converts the received data into text to include in the message.

deleteCar = async (_req: Request, res: Response): Promise<void> => { 
    res.status(200).json({
        success: true, 
        data: `this is just dummy for now a response to the delete car by id request with car id ${_req.params.id}`
    }); 

For now, it does not create a car. It only returns a dummy response showing the data received.

Note in the code above the request object contains a property params.
This is populated with a key value pair, where the key will be the name used for the parameter
and the value is the value given with uri. 

 */