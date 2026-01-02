import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';
import userService from '../services/user.service.js';
import StatusCodes from '../constants/status_codes.js';

const getUserProfile = asyncHandler(async (req, res, _next) => {
  return res.json(req.newVerifiedUser);
});

const validateAccessToken = asyncHandler(async (req, res, _next) => {
  const incomingRefreshToken =
    req.body.refreshToken || req.cookies.refreshToken;

  try {
    const { accessToken, refreshToken } =
      await userService.validateAccessTokenServiceFunc(incomingRefreshToken);

    const options = {
      httpOnly: true,
      secure: true
    };

    return res
      .status(StatusCodes.OK)
      .cookie('accessToken', accessToken, options)
      .cookie('refreshToken', refreshToken, options)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          { accessToken, refreshToken },
          'success',
          'Access Token Refreshed Successfully'
        )
      );
  } catch (err) {
    return res
      .status(err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json(
        new ApiResponse(
          err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
          null,
          'failed',
          err.message
        )
      );
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await userService.login(
    email,
    password
  );

  const options = {
    httpOnly: true,
    secure: true
  };

  res
    .status(StatusCodes.OK)
    .cookie('accessToken', accessToken, options)
    .cookie('refreshToken', refreshToken, options)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        { user, accessToken, refreshToken },
        'success',
        'User logged in successfully.'
      )
    );
});

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const { user, accessToken, refreshToken } = await userService.register(
    name,
    email,
    password
  );

  res
    .status(StatusCodes.CREATED)
    .json(
      new ApiResponse(
        StatusCodes.CREATED,
        { user, accessToken, refreshToken },
        'success',
        'User registered successfully.'
      )
    );
});

export { registerUser, loginUser, validateAccessToken, getUserProfile };
