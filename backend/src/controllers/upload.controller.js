import StatusCodes from '../constants/status_codes.js';
import uploadService from '../services/upload.service.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class UplaodController {
  uploadImage = asyncHandler(async (req, res, _next) => {
    const file = req.file; // multer makes it accessible

    if (!file) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'File is required.');
    }

    const result = await uploadService.uploadImage(req.file);

    const modifiedResult = {
      public_id: result.public_id,
      url: result.url,
      secure_url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      resource_type: result.resource_type
    };

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          modifiedResult,
          'success',
          'Image Uploaded Successfully!'
        )
      );
  });
}

const uploadController = new UplaodController();
export default uploadController;
