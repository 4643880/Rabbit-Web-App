import { API_ENDPOINTS } from '../config/api-endpoints';
import api from './api';

class AuthService {
  login = async userData => {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, userData);

      if (!response.data.success) {
        throw new Error(response.data.message || 'Login failed');
      }

      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong';
      throw new Error(message);
    }
  };

  register = async userData => {
    const response = await api.post('/api/v1/register', userData);
    return response;
  };
}

const authService = new AuthService();
export default authService;
