import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminUsersService {
  fetchUsers = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.USERS.ALL_USERS);
    return response;
  };

  createUser = async ({ name, email, password, role }) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.USERS.CREATE_USER, {
      name,
      email,
      password,
      role
    });
    return response;
  };

  updateUser = async ({ id, name, email, role }) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.USERS.UPDATE_USER(id), {
      name,
      email,
      role
    });
    return response;
  };

  deleteUser = async ({ id }) => {
    const response = await api.delete(
      API_ENDPOINTS.ADMIN.USERS.DELETE_USER(id)
    );
    return response;
  };
}

const adminUsersService = new AdminUsersService();
export default adminUsersService;
