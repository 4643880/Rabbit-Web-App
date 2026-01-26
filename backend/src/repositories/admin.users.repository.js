import User from '../models/user.model.js';
import userRepository from './user.repository.js';

class AdminRepository {
  async getAllUsers() {
    return await User.find({}).select('-password -__v -refreshToken');
  }

  async addUser(getUserData) {
    const { name, email, password, role } = getUserData;

    const user = new User({ name, email, password, role });
    await user.save();

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    return userWithoutPassword;
  }

  async updateUser(getUserData, userId) {
    const { name, email, role } = getUserData;
    const user = await userRepository.findUserById(userId);

    if (!user) {
      return null;
    }

    user.name = name ?? user.name;
    user.email = email ?? user.email;
    user.role = role ?? user.role;

    return await user.save();
  }

  async deleteUser(userId) {
    const user = await userRepository.findUserById(userId);

    if (!user) {
      return null;
    }

    const result = await user.deleteOne();
    return { _id: user._id, deletedCount: result.deletedCount };
  }
}

const adminRepository = new AdminRepository();
export default adminRepository;
