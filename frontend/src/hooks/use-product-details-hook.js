import { toast } from 'sonner';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  selectBestSellerProduct,
  selectProductList,
  selectSelectedProduct,
  selectSimilarProducts
} from '../features/products/products-selectors';
import { useDispatch } from 'react-redux';
import {
  fetchBestSeller,
  fetchProducts,
  fetchSimilarProducts,
  fetchSingleProductById
} from '../features/products/products-thunk';
import { useParams } from 'react-router';
// import { selectGuestId, selectUser } from '../features/auth/auth-selectors';
import { setSelectedProduct } from '../features/products/products-slice';
import { addItemToCart } from '../features/cart/cart-thunk';
import { selectGuestId, selectUser } from '../features/auth/auth-selectors';
import { STORAGE_KEYS } from '../core/storage-keys';

const useProductDetailsHook = () => {
  const [selectedImage, setSelectedImage] = useState({
    url: '',
    altText: ''
  });

  const dispatch = useDispatch();
  const similarProductsList = useSelector(selectSimilarProducts);
  const bestSellerProduct = useSelector(selectBestSellerProduct);
  const productsListWithFilters = useSelector(selectProductList);

  const { getProductId } = useParams();
  const myUser = useSelector(selectUser);
  const guestId = useSelector(selectGuestId);
  const selectedProduct = useSelector(selectSelectedProduct);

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

      const payload = {
        guestId,
        productId: getProductId,
        quantity,
        color: selectedColor,
        size: selectedSize
      };

      if (myUser?._id) {
        payload.userId = myUser._id;
      }

      const myPromise = dispatch(addItemToCart(payload)).unwrap();

      toast.promise(myPromise, {
        loading: 'Adding To Cart...',
        success: 'Product has been added',
        error: err => err || 'Failed to add product.'
      });

      myPromise.finally(() => {
        setIsButtonDisabled(false);
      });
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
    if (getProductId) {
      dispatch(fetchSingleProductById(getProductId));
      dispatch(fetchSimilarProducts(getProductId));
    } else {
      dispatch(fetchBestSeller());
    }
  }, [dispatch, getProductId]);

  useEffect(() => {
    if (!getProductId && bestSellerProduct) {
      dispatch(setSelectedProduct(bestSellerProduct));
    }
  }, [bestSellerProduct, dispatch, getProductId]);

  useEffect(() => {
    const productFilters = {
      category: 'Top Wear',
      gender: 'Women',
      limit: 8
    };

    dispatch(fetchProducts(productFilters));
  }, [dispatch]);

  useEffect(() => {
    if (bestSellerProduct?._id) {
      dispatch(fetchSimilarProducts(bestSellerProduct._id));
    }

    if (bestSellerProduct && bestSellerProduct.images?.length > 0) {
      setSelectedImage(bestSellerProduct.images[0]);
    }
  }, [bestSellerProduct, dispatch]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
    productsListWithFilters,
    selectedProduct
  };
};

export default useProductDetailsHook;
