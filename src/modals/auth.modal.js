import mongoose from 'mongoose';

const SocialSchema = new mongoose.Schema({
    provider: {
        type: String,
        enum: ['google', 'facebook', 'linkedin'],
        required: true
    },
    token: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    lastLogin: {
        type: Date,
        default: Date.now
    }
}, { _id: false });


const AuthSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String
    },
    provider: {
        type: String,
        enum: ['chalk', 'google', 'facebook', 'linkedin'],
        default: 'chalk'
    },
    socialLogins: [SocialSchema],
    isDeleted: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    modifiedDate: {
        type: Date,
        default: Date.now
    }
});

export const AuthModel = mongoose.model('db_auth', AuthSchema);