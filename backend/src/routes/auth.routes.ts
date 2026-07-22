import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';
import { loginSchema, refreshTokenSchema } from '../validators/auth.validator';

const router = Router();
const authController = new AuthController();

router.post('/login', validate(loginSchema, 'body'), authController.login);
router.post('/refresh', validate(refreshTokenSchema, 'body'), authController.refreshToken);
router.post('/logout', authMiddleware, authController.logout);
router.get('/me', authMiddleware, authController.me);

export default router;
