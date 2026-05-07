import { useDispatch, useSelector } from 'react-redux';
import {
  selectAuth,
  selectGuestId,
  selectUser
} from '../features/auth/auth-selectors';
import { loginUser, registerUser } from '../features/auth/auth-thunk';
import { toast } from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../routes/routes';
import { useEffect } from 'react';
import { selectCartProductsList } from '../features/cart/cart-selectors';
import { mergeGuestCartIntoUserCart } from '../features/cart/cart-thunk';

export const useAuthHook = () => {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);

  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector(selectUser);
  const guestId = useSelector(selectGuestId);
  const productsList = useSelector(selectCartProductsList);

  // Get Redirect Parameter and check if its checkout or something else
  const redirect =
    new URLSearchParams(location.search).get('redirect') || ROUTES.HOME;
  const isCheckoutRedirect = redirect.includes('checkout');

  useEffect(() => {
    if (user) {
      if (guestId && productsList) {
        console.log('reached hree', user._id);
        console.log('reached hree', guestId);
        dispatch(
          mergeGuestCartIntoUserCart({ guestId: guestId, userId: user._id })
        ).then(() => {
          if (isCheckoutRedirect) {
            navigate(ROUTES.USER.CHECKOUT);
          } else {
            navigate(ROUTES.HOME);
          }
        });
      }
    }
  }, [user, guestId, productsList, dispatch, isCheckoutRedirect, navigate]);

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
