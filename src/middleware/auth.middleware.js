import jwt from 'jsonwebtoken';
import { config } from '../config/server.config.js'
import AuthRepository  from '../repositories/auth.repositories.js';
import { NotAuthenticatedError } from '../errors/errors.js';
const authRepo = new AuthRepository();
export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.auth_token;

    if (!token) {
      throw new NotAuthenticatedError('Not authenticated');
    }

    let decoded;
    try {
      decoded = jwt.verify(token, config.JWT_SECRET);
    } catch (err) {
      throw new NotAuthenticatedError('Not authenticated');
    }

    const user = await authRepo.getUserById(decoded.userId);
    if (!user) {
      throw new NotAuthenticatedError('Not authenticated');
    }
    req.user = user;

    next(); 
  } catch (err) {
    return res.status(401).json({ message: err.message || 'Not authenticated' });
  }
};
