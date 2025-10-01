import StatusCodes from '../constants/status_codes.js';
import adminRepository from '../repositories/admin.repository.js';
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
}

const adminService = new AdminService();
export default adminService;
