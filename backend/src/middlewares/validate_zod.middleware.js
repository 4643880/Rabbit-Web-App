import StatusCodes from '../constants/status_codes.js';
import ApiError from '../utils/api_error_handler.js';

const validate = (getSchema, type = 'body') => {
  return (req, res, next) => {
    try {
      const data = req[type];

      getSchema.parse(data); // Zod throws error if invalid
      next();
    } catch (err) {
      const formatted = err.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message
      }));

      // join all messages for ApiError.message
      const combinedMessage = formatted
        .map(f => `${f.field}: ${f.message}`)
        .join('; ');

      // Passing error to global error handler
      return next(
        new ApiError(
          StatusCodes.BAD_REQUEST,
          combinedMessage, // now actual Zod messages are in message
          formatted,
          err.stack
        )
      );
    }
  };
};

export default validate;
