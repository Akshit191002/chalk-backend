import express from 'express';
import { addCustomerValidator, loginCustomerValidator, socialLoginValidator } from '../validation/auth.validator.js';
import { createCustomer, loginCustomer, logoutCustomer, welcomeController, socialLoginCustomer } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const authRouter = express.Router();

authRouter.post('/signup', addCustomerValidator, createCustomer);
authRouter.post('/login', loginCustomerValidator, loginCustomer);
authRouter.post('/social-login', socialLoginValidator, socialLoginCustomer);
authRouter.get('/welcome', authMiddleware, welcomeController)
authRouter.post('/logout', logoutCustomer);

export default authRouter;
