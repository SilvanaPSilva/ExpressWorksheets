import { Router } from 'express';
import { CarController } from '../controllers/cars';  
import { authenticateKey } from '../middleware/auth.middleware'; // Import the authentication middleware
import { logRequest } from '../middleware/logging.middleware'; // Import the logging middleware
import { validate } from '../middleware/validate.middleware';
import { carParamsSchema, createCarZSchema } from '../models/cars';
import { updateCarZSchema } from '../models/cars';


const router = Router();
const carController = new CarController(); 

router.get('/', carController.getCars);

//router.get('/:id', carController.getCarById); 
router.get('/:id', validate(carParamsSchema),carController.getCarById); 

router.post('/', authenticateKey, logRequest, validate(createCarZSchema), carController.createCar);
router.put('/:id', authenticateKey, logRequest, validate(updateCarZSchema), carController.updateCar);

//router.delete('/:id', authenticateKey, logRequest, carController.deleteCar); 
router.delete('/:id', validate(carParamsSchema), carController.deleteCar); 

// #region old routes
/*
    router.post('/', carController.createCar); 
    router.post('/', authenticateKey, carController.createCar);
    router.post('/', authenticateKey, logRequest, carController.createCar);
    router.put('/:id', carController.updateCar); 
*/
 // #endregion

export default router; 


/* More about the routes in this file:
This file exports a ROUTER object, [export default router; ] which maps requests onto the controller for handling the request.
Take note of the syntax for a route parameter the **:id**:
    [router.put('/:id', carController.updateCar);]
    [router.delete('/:id', carController.deleteCar);]
Its indicates that what ever value appears in the route, will be added as a value to the 'id key' in the **req.params** object.
*/
