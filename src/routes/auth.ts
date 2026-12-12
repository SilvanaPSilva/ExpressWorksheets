import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { validate } from '../middleware/validate.middleware';
import { loginZSchema, registerZSchema, updateUserZSchema, updatePasswordZSchema } from '../models/users';
import { authenticateJWT } from '../middleware/auth.middleware';

const router = Router();
const authController = new AuthController();

router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

router.post('/register', validate(registerZSchema), authController.register);
router.post('/login', validate(loginZSchema), authController.login);
router.get('/me', authenticateJWT, authController.me);
router.put('/me', authenticateJWT, validate(updateUserZSchema), authController.uptadeUser);
router.put('/me/password', authenticateJWT, validate(updatePasswordZSchema), authController.uptadePassword);

export default router;

