import React from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/cart-slice';

const useOrderConfirmationHook = () => {
  const dispatch = useDispatch();
  const calculateEstimatedDelivery = createdAt => {
    const orderDate = new Date(createdAt);

    orderDate.setDate(orderDate.getDate() + 10); // Add ten days to order date

    return orderDate.toLocaleDateString();
  };

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);
  return { calculateEstimatedDelivery };
};

export default useOrderConfirmationHook;
