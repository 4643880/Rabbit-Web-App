import React from 'react';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { selectUser } from '../features/auth/auth-selectors';
import {
  selectAdminOrderError,
  selectAdminOrderLoading,
  selectAdminOrdersList
} from '../features/adminOrder/admin-order-selectors';
import { ROUTES } from '../routes/routes';
import {
  fetchAllOrders,
  updateOrderDeliveryStatus
} from '../features/adminOrder/admin-order-thunk';
import { toast } from 'sonner';

const useOrderManagementHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const allOrders = useSelector(selectAdminOrdersList);
  const error = useSelector(selectAdminOrderError);
  const loading = useSelector(selectAdminOrderLoading);

  useEffect(() => {
    if (!user) return;

    if (user.role !== 'admin') {
      navigate(ROUTES.HOME);
      return;
    }

    dispatch(fetchAllOrders());
  }, [dispatch, user, navigate]);

  const handleStatusChange = async (getOrderId, getStatusValue) => {
    try {
      await dispatch(
        updateOrderDeliveryStatus({
          id: getOrderId,
          orderStatus: getStatusValue.toLowerCase()
        })
      ).unwrap();

      toast.success('Order status updated successfully');

      await dispatch(fetchAllOrders()).unwrap();
    } catch (error) {
      toast.error(error?.message || 'Failed to update order status');
    }
  };

  return {
    allOrders,
    error,
    loading,
    handleStatusChange
  };
};

export default useOrderManagementHook;
