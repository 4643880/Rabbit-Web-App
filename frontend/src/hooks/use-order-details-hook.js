import React from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { findOrderById } from '../features/order/order-thunk';
import { useSelector } from 'react-redux';
import {
  selectOrderDetails,
  selectOrderLoading
} from '../features/order/order-selectors';
import { useParams } from 'react-router';

const useOrderDetailsHook = () => {
  const dispatch = useDispatch();
  const { orderId } = useParams();
  const orderDetails = useSelector(selectOrderDetails);
  const isLoading = useSelector(selectOrderLoading);

  useEffect(() => {
    dispatch(findOrderById(orderId));
  }, [dispatch, orderId]);

  return {
    orderDetails,
    isLoading
  };
};

export default useOrderDetailsHook;
