import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AuthService {
  login = async userData => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, userData);
    return response;
  };

  register = async userData => {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    return response;
  };
}

const authService = new AuthService();
export default authService;
