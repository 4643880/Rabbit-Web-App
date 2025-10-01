import StatusCodes from '../constants/status_codes.js';
import adminRepository from '../repositories/admin.users.repository.js';
import userRepository from '../repositories/user.repository.js';
import ApiError from '../utils/api_error_handler.js';

class AdminService {
  async getAllUsers() {
    const users = await adminRepository.getAllUsers();

    return users;
  }

  async addUser(userData) {
    const { name, email, password, role } = userData;

    const existingUser = await userRepository.findByEmail(email);

    if (existingUser) {
      throw new ApiError(
        StatusCodes.CONFLICT,
        'User already exists with given email.'
      );
    }

    const user = await adminRepository.addUser({
      name,
      email,
      password,
      role
    });

    return user;
  }

  async updateUser(userData, userId) {
    const { name, email, role } = userData;

    const existingUser = await userRepository.findUserById(userId);

    if (!existingUser) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'User does not exists.');
    }

    return await adminRepository.updateUser({ name, email, role }, userId);
  }

  async deleteUser(userId) {
    const existingUser = await userRepository.findUserById(userId);

    if (!existingUser) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'User does not exists.');
    }

    const result = await adminRepository.deleteUser(userId);

    if (result.deletedCount === 0) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Could not delete user!');
    }

    return result;
  }
}

const adminService = new AdminService();
export default adminService;
