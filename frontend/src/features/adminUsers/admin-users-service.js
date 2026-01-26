import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminService {
  fetchUsers = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.USERS.ALL_USERS);
    return response;
  };

  createUser = async ({ email, password }) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.USERS.CREATE_USER, {
      email,
      password
    });
    return response;
  };
}

const adminService = new AdminService();
export default adminService;
