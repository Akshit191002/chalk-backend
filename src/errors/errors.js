import BaseError from './base.error.js';

export class NotAuthenticatedError extends BaseError {
    constructor(message = "Unauthorized", data = null) {
        super(401, message, data);
    }
}

export class NotFoundError extends BaseError {
    constructor(message = "Not Found", data = null) {
        super(404, message, data);
    }
}

export class BadRequestError extends BaseError {
    constructor(message = "Bad Request", data = null) {
        super(400, message, data);
    }
}

export class ConflictError extends BaseError {
    constructor(message = "Bad Request", data = null) {
        super(409, message, data);
    }
}