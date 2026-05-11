import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { selectUser } from '../../features/auth/auth-selectors';
import { ROUTES } from '../../routes/routes';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const isAdmin = user?.role?.trim()?.toLowerCase() === 'admin';

  useEffect(() => {
    if (!user) {
      navigate(ROUTES.AUTH.LOGIN, { replace: true });
      return;
    }

    if (adminOnly && !isAdmin) {
      navigate(ROUTES.HOME, { replace: true });
    }
  }, [user, adminOnly, navigate, isAdmin]);
  // missing case jab adminonly true, user role === admin tab go to /admin
  return children;
};

export default ProtectedRoute;
