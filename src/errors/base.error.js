// export default class BaseError extends Error {
//   constructor(code = 500, message = 'Error', data = null) {
//     super(message);
//     this.code = code;
//     this.data = data;

//     // Fix prototype chain (important for instanceof in Node 20+)
//     // Object.setPrototypeOf(this, new.target.prototype);
//   }
// }
export default class BaseError extends Error {
    constructor(statusCode, message, data = null) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.data = data;

        // Captures stack trace, excluding constructor call
        // Error.captureStackTrace(this, this.constructor);
    }
}
