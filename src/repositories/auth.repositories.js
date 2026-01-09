import { AuthModel } from '../modals/auth.modal.js';
import { config } from '../config/server.config.js'
import jwt from 'jsonwebtoken';

export default class AuthRepository {

    async getUserById(userId) {
        try {
            const user = await AuthModel.findById(userId);
            return user
        } catch (error) {
            throw error;
        }
    }

    async isUsernameExists(req) {
        try {
            const user = await AuthModel.findOne({ username: req.username, isDeleted: false });
            return user;
        } catch (error) {
            throw error;
        }
    }

    async registerUser({ username, password }) {
        try {
            const user = await AuthModel.create({
                username,
                password,
                provider: 'chalk'
            });
            return user;
        } catch (error) {
            throw error;
        }
    }

    async loginSocial({ username, token, provider }) {
        let user = await AuthModel.findOne({ username, isDeleted: false });

        if (user) {
            const socialIndex = user.socialLogins.findIndex(s => s.provider === provider);
            if (socialIndex === -1) {
                user.socialLogins.push({ provider, token, username, lastLogin: new Date() });
            } else {
                user.socialLogins[socialIndex].token = token;
                user.socialLogins[socialIndex].lastLogin = new Date();
            }
            await user.save();
        } else {
            user = await AuthModel.create({
                username,
                provider,
                socialLogins: [{ provider, token, username, lastLogin: new Date() }]
            });
        }

        const jwtToken = jwt.sign(
            { userId: user._id, username: user.username, provider },
            config.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return jwtToken;
    }
}
