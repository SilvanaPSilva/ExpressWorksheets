import {Request, Response} from 'express';
import { CarService } from '../services/cars';
import { createCarZSchema } from '../models/cars';

const carService = new CarService();

export class CarController { 
     getCars = async (_req: Request, res: Response): Promise<void> => {

    try {
      const cars = await carService.getAllCars();
      res.status(200).json(cars);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching cars', error });
    }
  };

getCarById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const car = await carService.getCarById(id);
      if (!car) {
        res.status(404).json({ message: 'Car not found' });
        return;
      }
      res.status(200).json(car);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching car', error });
    }
  };

createCar = async (req: Request, res: Response): Promise<void> => {
    try {

      //
      //const validation = createCarZSchema.safeParse(req.body);
      //showup terminal
      //console.log(validation);
      //if (!validation.success) {
      //console.log(validation.error.issues);}
      //console.log
      //if (!validation.success) {
      //  res.status(400).json({ message: 'Invalid car data', errors: validation.error.issues });
      //  return;
      //}

      const newCar = await carService.createCar(req.body);
      res.status(201).json(newCar);
    } catch (error) {
      res.status(500).json({ message: 'Error inserting into MongoDB', error });
    }
  }; 

updateCar = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const updatedCar = await carService.updateCar(id, req.body);
      if (!updatedCar) {
        res.status(404).json({ message: 'Car not found' });
        return;
      }
      res.status(200).json(updatedCar);
    } catch (error) {
      res.status(500).json({ message: 'Error updating car', error });
    }
  };

  deleteCar = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const deletedCar = await carService.deleteCar(id);
      if (!deletedCar) {
        res.status(404).json({ message: 'Car not found' });
        return;
      }
      res.status(200).json({
        message: 'Car deleted successfully',
        data: deletedCar
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting car', error });
    }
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