import { toast } from 'sonner';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  selectBestSellerProduct,
  selectProductList,
  selectSimilarProducts
} from '../features/products/products-selectors';
import { useDispatch } from 'react-redux';
import {
  fetchBestSeller,
  fetchProducts,
  fetchSimilarProducts
} from '../features/products/products-thunk';

const useProductDetailsHook = () => {
  const [selectedImage, setSelectedImage] = useState({
    url: '',
    altText: ''
  });

  const dispatch = useDispatch();
  const similarProductsList = useSelector(selectSimilarProducts);
  const bestSellerProduct = useSelector(selectBestSellerProduct);
  const productsListWithFilters = useSelector(selectProductList);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isFading, setIsFading] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const updateQuantity = getSymbol => {
    if (getSymbol == '+') {
      setQuantity(prev => prev + 1);
      return;
    }

    setQuantity(prev => {
      const newQty = prev - 1;

      if (newQty <= 1) {
        toast('Cant decrease Quantity', {
          description: 'Quantity must be greater than zero.'
        });

        return 1;
      }

      return newQty;
    });
  };

  const handleAddToCart = () => {
    if (!selectedColor) {
      toast('No Color Selected', {
        description: 'Please select color of the product.'
      });
      return;
    }

    if (!selectedSize) {
      toast('No Size Selected', {
        description: 'Please select size of the product.'
      });
      return;
    }

    if (!isButtonDisabled) {
      setIsButtonDisabled(true);
      setTimeout(() => {
        const promise = () =>
          new Promise(resolve => setTimeout(() => resolve(), 1000));

        toast.promise(promise, {
          loading: 'Adding To Cart...',
          success: () => {
            setIsButtonDisabled(false);
            return `product has been added`;
          },
          error: () => {
            setIsButtonDisabled(false);
            return 'Failed to add product.';
          }
        });
      }, 500);
    }
  };

  const updateColor = getColor => {
    setSelectedColor(getColor);
  };

  const updateSize = getSize => {
    setSelectedSize(getSize);
  };

  const updateImage = getImage => {
    setIsFading(true);

    setTimeout(() => {
      setSelectedImage(getImage);
      setIsFading(false);
    }, 150); // fade out quickly
  };

  useEffect(() => {
    dispatch(fetchBestSeller());
  }, [dispatch]);

  useEffect(() => {
    const productFilters = {
      category: "Top Wear",
      gender: "Women",
      limit: 8
    };

    dispatch(fetchProducts(productFilters));
  }, [
    dispatch
  ]);

  useEffect(() => {
    if (bestSellerProduct?._id) {
      dispatch(fetchSimilarProducts(bestSellerProduct._id));
    }

    if (bestSellerProduct && bestSellerProduct.images?.length > 0) {
      setSelectedImage(bestSellerProduct.images[0]);
    }
  }, [bestSellerProduct, dispatch]);

  return {
    selectedImage,
    selectedSize,
    selectedColor,
    quantity,
    isFading,
    isButtonDisabled,
    updateQuantity,
    handleAddToCart,
    updateColor,
    updateSize,
    updateImage,
    setSelectedColor,
    setSelectedSize,
    setQuantity,
    bestSellerProduct,
    similarProductsList,
    productsListWithFilters
  };
};

export default useProductDetailsHook;
