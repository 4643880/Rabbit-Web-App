import { useDispatch, useSelector } from 'react-redux';
import { selectAuth } from '../features/auth/auth-selectors';
import { loginUser } from '../features/auth/auth-thunk';
import { toast } from 'react-hot-toast';
import { setItem } from '../utils/storage';

export const useAuthHook = () => {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);

  const loginFunc = async formData => {
    try {
      const userData = await dispatch(loginUser(formData)).unwrap();

      if (userData.success) {
        toast.success(`${userData.message}`);
        setItem('userInfo', userData);
      }

      return userData;
    } catch (err) {
      toast.error(err);
      throw err;
    }
  };

  return {
    ...auth,
    loginFunc
  };
};
