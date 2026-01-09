import Joi from 'joi';
import { BadRequestError } from '../errors/errors.js';

export const addCustomerValidator = (req, res, next) => {
    const schema = Joi.object({ 
        username: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        const errorMessage = error.details.map(d => d.message).join(', ');
        throw new BadRequestError(errorMessage);
    }

    next();
};

export const loginCustomerValidator = (req, res, next) => {
    const schema = Joi.object({ 
        username: Joi.string().email().optional(),
        password: Joi.string().min(6).required(),
        rememberMe: Joi.boolean().optional()
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        const errorMessage = error.details.map(d => d.message).join(', ');
        throw new BadRequestError(errorMessage);
    }

    next();
};

export const socialLoginValidator = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string().email().required(),      
    provider: Joi.string().valid('google', 'facebook', 'linkedin').required(), 
    token: Joi.string().required(),            
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    const errorMessage = error.details.map(d => d.message).join(', ');
    throw new BadRequestError(errorMessage);
  }

  next();
};
