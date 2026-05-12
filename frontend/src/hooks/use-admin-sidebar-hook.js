import React from 'react';
import { ROUTES } from '../routes/routes';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/cart-slice';
import { logoutUser } from '../features/auth/auth-thunk';

const useAdminSidebarHook = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch (e) {
      console.log('logout error', e);
    }

    dispatch(clearCart());

    navigate(ROUTES.AUTH.LOGIN);
  };

  return { handleLogout };
};

export default useAdminSidebarHook;
