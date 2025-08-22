import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';
import userService from '../services/user.service.js';
import StatusCodes from '../constants/status_codes.js';

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const { user, accessToken } = await userService.register(
    name,
    email,
    password
  );

  res
    .status(StatusCodes.CREATED)
    .json(
      new ApiResponse(
        StatusCodes.CREATED,
        { user, accessToken },
        'success',
        'User registered successfully.'
      )
    );
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken } = await userService.login(email, password);

  res
    .status(StatusCodes.OK)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        { user, accessToken },
        'success',
        'User logged in successfully.'
      )
    );
});

export { registerUser, loginUser };
