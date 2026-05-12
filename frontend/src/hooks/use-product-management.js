import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import {
  selectAdminProductError,
  selectAdminProductLoading,
  selectAdminProductsList
} from '../features/adminProduct/admin-product-selectors';
import {
  deleteProduct,
  getAllProducts
} from '../features/adminProduct/admin-product-thunk';
import { toast } from 'sonner';

const useProductManagement = () => {
  const dispatch = useDispatch();
  const loading = useSelector(selectAdminProductLoading);
  const error = useSelector(selectAdminProductError);
  const productsList = useSelector(selectAdminProductsList);

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const handleDeleteProduct = async getProductId => {
    if (!window.confirm('Are you sure you want to delete this product?'))
      return;

    console.log(getProductId);

    try {
      await dispatch(deleteProduct({ id: getProductId })).unwrap();

      toast.success('Product deleted successfully');
      dispatch(getAllProducts());
    } catch (error) {
      toast.error(error || error?.message || 'Failed to delete product');
    }
  };

  return {
    productsList,
    loading,
    error,
    handleDeleteProduct
  };
};

export default useProductManagement;
