import React from 'react';
import { useDispatch } from 'react-redux';
import { getAllProducts } from '../features/adminProduct/admin-product-thunk';
import { useSelector } from 'react-redux';
import {
  selectAdminProductError,
  selectAdminProductLoading,
  selectAdminProductsCount,
  selectAdminProductState
} from '../features/adminProduct/admin-product-selectors';
import { useEffect } from 'react';
import { fetchAllOrders } from '../features/adminOrder/admin-order-thunk';
import {
  selectAdminOrderError,
  selectAdminOrderLoading,
  selectAdminOrdersList,
  selectOrdersLength,
  selectTotalSales
} from '../features/adminOrder/admin-order-selectors';

const useAdminHomeHook = () => {
  const dispatch = useDispatch();
  const adminProductsList = useSelector(selectAdminProductState);
  const productsLoading = useSelector(selectAdminProductLoading);
  const productsError = useSelector(selectAdminProductError);
  const adminProductCount = useSelector(selectAdminProductsCount);

  const adminOrdersList = useSelector(selectAdminOrdersList);
  const adminOrderLoading = useSelector(selectAdminOrderLoading);
  const adminOrderError = useSelector(selectAdminOrderError);
  const totalSales = useSelector(selectTotalSales);
  const orderLength = useSelector(selectOrdersLength);

  useEffect(() => {
    dispatch(fetchAllOrders());
    dispatch(getAllProducts());
  }, [dispatch]);

  return {
    adminProductsList,
    productsLoading,
    productsError,
    totalSales,
    adminOrdersList,
    adminOrderLoading,
    adminOrderError,
    orderLength,
    adminProductCount
  };
};

export default useAdminHomeHook;
