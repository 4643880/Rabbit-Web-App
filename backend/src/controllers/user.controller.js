import User from '../models/user.models.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

const registerUser = asyncHandler(async (req, res) => {
  // Get user details from frontend
  const { name, email, password, role } = req.body;
  console.log(`${name} || ${email} || ${password} || ${role}`);

  // Validation Check
  if (
    [name, email, password, role].some(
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
    password,
    role
  });

  // Remove Password
  const createdUser = await User.findById(myUser._id).select('-password -__v');

  if (!createdUser) {
    throw new ApiError(500, 'Something went wrong while registering the user');
  }

  // Return the response
  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        createdUser,
        'success',
        'User registered Successfully...'
      )
    );
});

export { registerUser };
