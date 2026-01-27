import adminUsersService from './admin-users-service';

class AdminUsersRepository {
  async fetchUsers() {
    const response = await adminUsersService.fetchUsers();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Login failed');
    }

    return response.data;
  }

  async createUser({ email, password }) {
    const response = await adminUsersService.createUser({ email, password });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'User creation failed');
    }

    return response.data;
  }

  async updateUser({ id, name, email, role }) {
    const response = await adminUsersService.updateUser({
      id,
      name,
      email,
      role
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not update user!');
    }

    return response.data;
  }

  async deleteUser({ id }) {
    const response = await adminUsersService.deleteUser({ id });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete user!');
    }

    return response.data;
  }
}

const adminUsersRepository = new AdminUsersRepository();
export default adminUsersRepository;
