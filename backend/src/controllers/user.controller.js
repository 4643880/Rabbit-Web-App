import User from '../models/user.models.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

const registerUser = asyncHandler(async (req, res) => {
  // Get user details from frontend
  const { name, email, password } = req.body;
  console.log(`${name} || ${email} || ${password}`);

  // Validation Check
  if (
    [name, email, password].some(
      eachField => eachField == null || eachField.toString().trim() === ''
    )
  ) {
    throw new ApiError(400, 'All fields Are required.');
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, 'User already exists with given email.');
  }

  const myUser = await User.create({
    name,
    email,
    password
  });

  const { accessToken } = await generateAccessAndRefreshTokens(myUser._id);

  // Remove Password
  const createdUser = await User.findById(myUser._id).select(
    '-password -__v -refreshToken'
  );

  if (!createdUser) {
    throw new ApiError(500, 'Something went wrong while registering the user');
  }

  // Return the response
  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { user: createdUser, accessToken },
        'success',
        'User registered Successfully...'
      )
    );
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    throw new ApiError(400, 'Email & Password is required.');
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, 'User does not exist');
  }

  const isPasswordValid = await user.isMyPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid user credentials');
  }

  const { accessToken } = await generateAccessAndRefreshTokens(user._id);

  const loggedInUser = await User.findById(user._id).select(
    '-password -refreshToken'
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken },
        'success',
        'User loggedin successfully.'
      )
    );
});

const generateAccessAndRefreshTokens = async getUserId => {
  try {
    const user = await User.findById(getUserId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (err) {
    throw new ApiError(
      500,
      'Some went wrong while generating refresh & access tokens'
    );
  }
};

export { registerUser, loginUser };
