import User from '../models/user.model.js';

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
}

const adminRepository = new AdminRepository();
export default adminRepository;
