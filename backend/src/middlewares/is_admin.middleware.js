import StatusCodes from '../constants/status_codes.js';
import ApiError from '../utils/api_error_handler.js';

const isAdmin = (req, res, next) => {
  if (!req.newVerifiedUser || req.newVerifiedUser.role !== 'admin') {
    throw new ApiError(
      StatusCodes.FORBIDDEN,
      'You are not authorized to perform this action'
    );
  }

  next();
};

export default isAdmin;
