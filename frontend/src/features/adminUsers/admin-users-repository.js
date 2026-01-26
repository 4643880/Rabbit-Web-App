import adminService from './admin-users-service';

class AdminRepository {
  async fetchUsers() {
    const response = await adminService.fetchUsers();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Login failed');
    }

    return response.data;
  }

  async createUser({ email, password }) {
    const response = await adminService.createUser({ email, password });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'User creation failed');
    }

    return response.data;
  }

  async updateUser({ id, name, email, role }) {
    const response = await adminService.updateUser({ id, name, email, role });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not update user!');
    }

    return response.data;
  }

  async deleteUser({ id }) {
    const response = await adminService.deleteUser({ id });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete user!');
    }

    return response.data;
  }
}

const adminRepository = new AdminRepository();
export default adminRepository;
