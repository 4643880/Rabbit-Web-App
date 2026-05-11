import { useDispatch } from 'react-redux';
import { ROUTES } from '../routes/routes';
import {
  selectOrderError,
  selectOrderList,
  selectOrderLoading
} from '../features/order/order-selectors';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchOrders } from '../features/order/order-thunk';
import { useNavigate } from 'react-router';

const useMyOrdersHook = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const loading = useSelector(selectOrderLoading);
  const error = useSelector(selectOrderError);
  const ordersList = useSelector(selectOrderList);

  const handleRowClick = getOrderId => {
    navigation(ROUTES.USER.ORDER_DETAILS(getOrderId));
  };

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return {
    handleRowClick,
    loading,
    error,
    ordersList
  };
};

export default useMyOrdersHook;
