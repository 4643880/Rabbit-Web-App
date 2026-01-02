import { useDispatch, useSelector } from 'react-redux';
import { selectAuth } from '../features/auth/auth-selectors';
import { loginUser, registerUser } from '../features/auth/auth-thunk';
import { toast } from 'react-hot-toast';

export const useAuthHook = () => {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);

  const loginFunc = async formData => {
    try {
      const userData = await dispatch(loginUser(formData)).unwrap();

      if (userData.success) {
        toast.success(`${userData.message}`);
      }

      return userData;
    } catch (err) {
      toast.error(err);
      return null;
    }
  };

  const registerFunc = async formData => {
    try {
      const userData = await dispatch(registerUser(formData)).unwrap();

      if (userData.success) {
        toast.success(`${userData.message}`);
      }

      return userData;
    } catch (err) {
      toast.error(err);
      return null;
    }
  };

  return {
    ...auth,
    loginFunc,
    registerFunc
  };
};
