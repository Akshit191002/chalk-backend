import AuthRepository from '../repositories/auth.repositories.js';
import AuthService from '../services/auth.service.js';
import { response } from '../utils/apiResponse.js';

const authService = new AuthService(new AuthRepository());

export const createCustomer = async (req, res, next) => {
    try {
        const createQuery = await authService.createAccount(req.body);
        const responseData = response(201, "Customer successfully created", createQuery);
        res.status(201).json(responseData);
    } catch (err) {
        next(err)
    }
};

export const loginCustomer = async (req, res, next) => {
    try {
        const loginQuery = await authService.login(req.body);
        const rememberMe = req.body.rememberMe === true;

        res.cookie('auth_token', loginQuery.token, {
            httpOnly: true,
            maxAge: rememberMe
                ? 7 * 24 * 60 * 60 * 1000
                : 1 * 24 * 60 * 60 * 1000,
            sameSite: 'Strict'
        });
        const responseData = response(200, "Customer login successfully", { userId: loginQuery._id });
        res.status(200).json(responseData);
    } catch (err) {
        next(err)
    }
};

export const socialLoginCustomer = async (req, res, next) => {
    try {
        const loginQuery = await authService.socialLogin(req.body);

        res.cookie('auth_token', loginQuery.token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
            sameSite: 'Strict',
            path: '/'
        });
        const responseData = response(200, `login successful`, loginQuery);
        res.status(200).json(responseData);
    } catch (err) {
        next(err)
    }
};


export const logoutCustomer = async (req, res, next) => {
    try {
        res.clearCookie('auth_token', {
            httpOnly: true,
            sameSite: 'Lax',
            secure: false
        });

        return res.status(200).json({
            status: 200,
            message: 'Logout successful'
        });
    } catch (err) {
        next(err);
    }
};



export const welcomeController = (req, res) => {
  res.status(200).json({
    message: `Welcome ${req.user.username} to Chalk Digital!`
  });
};
