import { BadRequestError, ConflictError, NotFoundError, NotAuthenticatedError } from '../errors/errors.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/server.config.js'

export default class AuthService {
    constructor(authRepository) {
        this.authRepository = authRepository
    }

    async createAccount(req) {
        try {
            const isExistsQuery = await this.authRepository.isUsernameExists(req)
            if (isExistsQuery) {
                throw new ConflictError("This username already exists")
            }
            const bcryptPass = await bcrypt.hash(req.password, 10);
            const data = {
                username: req.username,
                password: bcryptPass
            }
            const createQuery = await this.authRepository.registerUser(data)
            return {
                _id: createQuery._id
            }

        } catch (error) {
            throw error
        }
    }

    async login(req) {
        try {
            const user = await this.authRepository.isUsernameExists(req);

            if (!user) {
                throw new NotFoundError("Invalid credential");
            }

            const isPasswordMatch = await bcrypt.compare(
                req.password,
                user.password
            );

            if (!isPasswordMatch) {
                throw new BadRequestError("Invalid credential");
            }

            const rememberMe = req.rememberMe === true;
            const expiresIn = rememberMe ? '7d' : '1d';

            const token = jwt.sign(
                {
                    userId: user._id,
                    username: user.username,
                    provider: 'chalk'
                },
                config.JWT_SECRET,
                { expiresIn }
            );

            return {
                _id: user._id,
                token,
                expiresIn
            };
        } catch (error) {
            throw error;
        }
    }

    async socialLogin(req) {
        try {
            const data = {
                username: req.username,
                token: req.token,
                provider: req.provider
            }
            const user = await this.authRepository.loginSocial(data);
            return { token: user };
        } catch (error) {
            throw error;
        }
    }

}