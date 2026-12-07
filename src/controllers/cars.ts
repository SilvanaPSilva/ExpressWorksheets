import { Request, Response } from 'express';
import { CarService } from '../services/cars';
//import { createCarZSchema } from '../models/cars';

const carService = new CarService();

export class CarController {
  /**
 * @openapi
 * /cars:
 *   get:
 *     summary: Retrieve all cars
 *     tags:
 *       - Cars
 *     responses:
 *       200:
 *         description: Successfully retrieved cars
 *       500:
 *         description: Internal server error
 */
  getCars = async (_req: Request, res: Response): Promise<void> => {
    const cars = await carService.getAllCars();
    res.status(200).json(cars);
  };

  /**
  * @openapi
  * /cars/{id}:
  *   get:
  *     summary: Get a car by ID
  *     tags:
  *       - Cars
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: string
  *     responses:
  *       200:
  *         description: Car found
  *       404:
  *         description: Car not found
  *       500:
  *         description: Internal server error
  */
  getCarById = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const car = await carService.getCarById(id);
    res.status(200).json(car);
  };

  /**
   * @openapi
   * /cars:
   *   post:
   *     summary: Create a new car
   *     tags:
   *       - Cars
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateCarInput'
   *     responses:
   *       201:
   *         description: Successfully created car
   *       400:
   *         description: Bad request
   *       500:
   *         description: Internal server error
   */
  createCar = async (req: Request, res: Response): Promise<void> => {

    //#region Added console.log for debugging
    console.log('Body received by controller:', req.body);//added for debugging
    //#endregion added for debugging

    const newCar = await carService.createCar(req.body);
    res.status(201).json(newCar);
  };

  //#region chatCPT generated code for updateCar
  /**
   * @openapi
   * /cars/{id}:
   *   put:
   *     summary: Update a car
   *     tags:
   *       - Cars
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               Make:
   *                 type: string
   *               Model:
   *                 type: string
   *               Year:
   *                 type: number
   *     responses:
   *       200:
   *         description: Successfully updated car
   *       400:
   *         description: Invalid request data
   *       404:
   *         description: Car not found
   *       500:
   *         description: Internal server error
   */  //#endregion chatCPT generated code for updateCar
  updateCar = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updatedCar = await carService.updateCar(id, req.body);
    res.status(200).json(updatedCar);
  };

  /**
  * @openapi
  * /cars/{id}:
  *   delete:
  *     summary: Delete a car by ID
  *     tags:
  *       - Cars
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: string
  *     responses:
  *       200:
  *         description: Car deleted successfully
  *       404:
  *         description: Car not found
  *       500:
  *         description: Internal server error
  */
  deleteCar = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const deletedCar = await carService.deleteCar(id);
    res.status(200).json({
      message: 'Car deleted successfully',
      data: deletedCar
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