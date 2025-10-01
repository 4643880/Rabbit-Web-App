import StatusCodes from '../constants/status_codes.js';
import adminService from '../services/admin.users.service.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class AdminController {
  getAllUsers = asyncHandler(async (req, res, _next) => {
    const users = await adminService.getAllUsers();

    if (!users || users.length === 0) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'No users found.');
    }

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          users,
          'success',
          'Users Fetched Successfully!'
        )
      );
  });

  addUser = asyncHandler(async (req, res, _next) => {
    const user = await adminService.addUser(req.body);

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          user,
          'success',
          'Users Created Successfully!'
        )
      );
  });

  updateUser = asyncHandler(async (req, res, _next) => {
    const userId = req.params.id;

    const updatedUser = await adminService.updateUser(req.body, userId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          updatedUser,
          'success',
          'Users Updated Successfully!'
        )
      );
  });

  deleteUser = asyncHandler(async (req, res, _next) => {
    const userId = req.params.id;

    const result = await adminService.deleteUser(userId);
    const newResult = { ...result, message: 'User deleted Successfully!' };

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          newResult,
          'success',
          'User deleted Successfully!'
        )
      );
  });
}

const adminController = new AdminController();
export default adminController;
