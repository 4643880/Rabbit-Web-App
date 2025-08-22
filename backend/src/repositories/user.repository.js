import User from '../models/user.models.js';

const createUser = async data => {
  return await User.create(data);
};

const findByEmail = async email => {
  return await User.findOne({ email });
};

const findUserById = async id => {
  return await User.findById(id).select('-password -__v -refreshToken');
};

const findExistingUserById = async id => {
  return await User.findById(id).select('-password -__v -refreshToken');
};

export default { createUser, findByEmail, findUserById, findExistingUserById };
