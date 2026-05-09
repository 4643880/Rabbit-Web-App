import { useDispatch, useSelector } from 'react-redux';
import { selectAuth } from '../features/auth/auth-selectors';

import { loginUser, registerUser } from '../features/auth/auth-thunk';
import { toast } from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../routes/routes';

import { mergeGuestCartIntoUserCart } from '../features/cart/cart-thunk';
import { setCart } from '../features/cart/cart-slice';
import { useRef } from 'react';
import { selectCart } from '../features/cart/cart-selectors';

export const useAuthHook = () => {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);

  const navigate = useNavigate();
  const location = useLocation();

  const hasMerged = useRef(false);
  const cart = useSelector(selectCart);

  const redirect =
    new URLSearchParams(location.search).get('redirect') || ROUTES.HOME;

  // const isCheckoutRedirect = redirect.includes('checkout');

  // ======================
  // SHARED AUTH SUCCESS LOGIC
  // ======================
  const handleAuthSuccess = async userData => {
    const myUserId = userData?.data?.user?._id;
    if (myUserId && cart?.data?.items?.length > 0) {
      if (hasMerged.current) {
        return;
      }

      hasMerged.current = true;

      dispatch(
        mergeGuestCartIntoUserCart({
          userId: myUserId,
          items: cart.data.items
        })
      )
        .unwrap()
        .catch(err => {
          console.log('Cart merge failed:', err);
        })
        .then(() => {
          // clear local storage AFTER merge

          dispatch(
            setCart({
              data: { items: [], totalItems: 0, totalPrice: 0 }
            })
          );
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
      toast.error(err.message || 'Login Failed!');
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
      toast.error(err.message || 'Register Failed!');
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
