import React, { useEffect, useState } from 'react';
import { allProducts as productList } from '../data/all-products';

const useProductManagement = () => {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    setInterval(() => {
      setAllProducts(productList);
    }, 1000);
  }, []);

  const handleDeleteProduct = getProductId => {
    if (window.confirm('Are you sure you want to delete this product.')) {
      console.log('Product has been deleted with Id: ', getProductId);
    }
  };

  return {
    allProducts,
    handleDeleteProduct
  };
};

export default useProductManagement;
