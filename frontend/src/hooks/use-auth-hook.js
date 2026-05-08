import { useDispatch, useSelector } from 'react-redux';
import { selectAuth, selectGuestId } from '../features/auth/auth-selectors';

import { loginUser, registerUser } from '../features/auth/auth-thunk';
import { toast } from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../routes/routes';

import { mergeGuestCartIntoUserCart } from '../features/cart/cart-thunk';

export const useAuthHook = () => {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);

  const navigate = useNavigate();
  const location = useLocation();

  const guestId = useSelector(selectGuestId);

  const redirect =
    new URLSearchParams(location.search).get('redirect') || ROUTES.HOME;

  // const isCheckoutRedirect = redirect.includes('checkout');

  // ======================
  // SHARED AUTH SUCCESS LOGIC
  // ======================
  const handleAuthSuccess = async userData => {
    const userId = userData?.user?._id;

    // run merge in background (DON'T block navigation)
    if (userId && guestId) {
      dispatch(
        mergeGuestCartIntoUserCart({
          guestId,
          userId
        })
      )
        .unwrap()
        .catch(err => {
          console.log('Cart merge failed:', err);
        });
    }

    // ALWAYS navigate immediately
    navigate(
      redirect.includes('checkout') ? ROUTES.USER.CHECKOUT : ROUTES.HOME
    );
  };

  // ======================
  // LOGIN
  // ======================
  const loginFunc = async formData => {
    try {
      const userData = await dispatch(loginUser(formData)).unwrap();
      console.log(userData);
      if (userData.success) {
        toast.success(userData.message);
        await handleAuthSuccess(userData);
      }

      return userData;
    } catch (err) {
      toast.error(err);
      return null;
    }
  };

  // ======================
  // REGISTER
  // ======================
  const registerFunc = async formData => {
    try {
      const userData = await dispatch(registerUser(formData)).unwrap();

      if (userData.success) {
        toast.success(userData.message);
        await handleAuthSuccess(userData);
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
    registerFunc,
    redirect
  };
};
