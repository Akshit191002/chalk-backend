import BaseError from '../errors/base.error.js';

export default function errorHandler(err, req, res, next) {
  const isBaseError = err instanceof BaseError;

  const code = isBaseError && Number.isInteger(err.code) ? err.code : 500;
  const message = isBaseError ? err.message : 'Something Went Wrong';
  const data = isBaseError ? err.data : err.stack;

  return res.status(code).json({
    code,
    message,
    data
  });
}
