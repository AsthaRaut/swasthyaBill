import { HttpError } from '../utils/http.js';

export const notFound = (req, res, next) =>
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));

export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.name === 'MulterError') {
    status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    message = err.code === 'LIMIT_FILE_SIZE' ? 'File is too large. Please upload a file under 8 MB.' : 'Upload failed. Please try again.';
  } else if (err.code === 11000) {
    status = 409;
    message = 'This mobile number is already registered.';
  } else if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(' ');
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid id.';
  } else if (!err.status) {
    console.error(err);
    status = 500;
    message = 'Something went wrong on our side. Please try again.';
  }

  res.status(status).json({ message });
};
