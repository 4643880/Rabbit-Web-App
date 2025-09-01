import StatusCodes from '../constants/status_codes.js';

export function onlyValidId(req, res, next) {
  const { id } = req.params;

  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return res.status(StatusCodes.NOT_FOUND).json({
      status: 'Failed',
      statusCode: StatusCodes.NOT_FOUND,
      message: 'Endpoint not found!'
    });
  }

  next();
}
