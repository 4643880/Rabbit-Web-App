import authService from './auth-service';
import { removeItem, setItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../core/storage-keys';

class AuthRepository {
  async login(userData) {
    const response = await authService.login(userData);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Login failed');
    }

    const { accessToken, user } = payload.data;

    setItem(STORAGE_KEYS.TOKEN, accessToken);
    setItem(STORAGE_KEYS.USER, user);

    return payload.data;
  }

  async logout() {
    setItem('guestId', `_guest_${Date.now()}`); // save new guest on storage

    removeItem('userInfo');
    removeItem(STORAGE_KEYS.TOKEN);
  }

  async register(userData) {
    const response = await authService.register(userData);
    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Register failed');
    }

    const { accessToken, user } = payload.data;

    setItem(STORAGE_KEYS.TOKEN, accessToken);
    setItem(STORAGE_KEYS.USER, user);

    return payload.data;
  }

  async generateGuestId() {
    const guestId = `_guest_${Date.now()}`;
    setItem('guestId', guestId);
    return guestId;
  }
}

const authRepository = new AuthRepository();
export default authRepository;
