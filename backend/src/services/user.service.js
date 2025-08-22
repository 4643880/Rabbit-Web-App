import userRepository from '../repositories/user.repository.js';
import ApiError from '../utils/api_error_handler.js';

const register = async (name, email, password) => {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new ApiError(409, 'User already exists with given email.');
  }

  const myUser = await userRepository.createUser({
    name,
    email,
    password
  });

  const { accessToken } = await generateAccessAndRefreshTokens(myUser._id);

  // Remove Password
  const createdUser = await userRepository.findUserById(myUser._id);

  if (!createdUser) {
    throw new ApiError(500, 'Something went wrong while registering the user');
  }

  return { user: createdUser, accessToken };
};

const login = async (email, password) => {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw new ApiError(404, 'User does not exist');
  }

  const isPasswordValid = await user.isMyPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid user credentials');
  }

  const { accessToken } = await generateAccessAndRefreshTokens(user._id);

  const loggedInUser = await userRepository.findExistingUserById(user._id);

  return { user: loggedInUser, accessToken };
};

const generateAccessAndRefreshTokens = async getUserId => {
  try {
    const user = await userRepository.findUserById(getUserId);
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

export default { register, login };
