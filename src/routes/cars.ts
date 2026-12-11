import { Router } from 'express';
import { CarController } from '../controllers/cars';  
import { authenticateJWT, authenticateKey } from '../middleware/auth.middleware'; // Import the authentication middleware
import { logRequest } from '../middleware/logging.middleware'; // Import the logging middleware
import { validate } from '../middleware/validate.middleware';
import { carParamsSchema, createCarZSchema, updateCarZSchema } from '../models/cars';


const router = Router();
const carController = new CarController(); 

router.get('/', carController.getCars);
router.get('/:id', validate(carParamsSchema),carController.getCarById); 
router.post('/', authenticateKey, logRequest, validate(createCarZSchema), carController.createCar);
router.put('/:id', authenticateKey, logRequest, validate(updateCarZSchema), carController.updateCar);
router.delete('/:id', authenticateJWT, validate(carParamsSchema), carController.deleteCar);

export default router; 
