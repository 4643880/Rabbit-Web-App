import { ROUTES } from '../routes/routes';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { selectUser } from '../features/auth/auth-selectors';
import {
  selectCart,
  selectCartLoading,
  selectCartProductsList
} from '../features/cart/cart-selectors';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  createCheckout,
  finalizeCheckout,
  updateCheckout
} from '../features/checkout/checkout-thunk';

const useCheckoutHook = toggleCartDrawerFunc => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [checkoutId, setCheckoutId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('paypal');
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phoneNumber: ''
  });

  const cartProducts = useSelector(selectCartProductsList);
  const cart = useSelector(selectCart);

  const updateShippingDetails = e => {
    const { name, value } = e.target;
    // console.log({ name, value, checked, type });

    setShippingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateCheckout = async e => {
    e.preventDefault();

    try {
      if (cartProducts && cartProducts.length > 0) {
        const response = await dispatch(
          createCheckout({
            checkoutItems: cartProducts,
            shippingAddress: {
              address: shippingDetails.address,
              city: shippingDetails.city,
              postalCode: shippingDetails.postalCode,
              country: shippingDetails.country
            },
            paymentMethod: paymentMethod,
            totalPrice: cart?.data?.totalPrice,
            paymentDetails: 'testing'
          })
        ).unwrap();
        if (response && response.data._id) {
          setCheckoutId(response.data._id);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handlePaymentSuccess = async getPaymentDetails => {
    try {
      const isCOD = getPaymentDetails?.paymentGateway === 'cash_on_delivery';

      const payload = {
        id: checkoutId,
        paymentDetails: isCOD
          ? {
              paymentGateway: 'cash_on_delivery',
              amount: cart.data.totalPrice,
              transactionId: `COD_${Date.now()}`
            }
          : getPaymentDetails,

        paymentStatus: isCOD ? 'pending' : 'paid'
      };

      const result = await dispatch(updateCheckout(payload)).unwrap();

      console.log('Checkout Updated:', result);

      if (result?.success) {
        console.log(3);
        await handleFinalizeCheckout(checkoutId);
      }

      console.log('Payment processed successfully');
    } catch (error) {
      console.log('Payment update failed:', error);
    }
  };

  const handleFinalizeCheckout = async checkoutId => {
    try {
      const response = await dispatch(finalizeCheckout(checkoutId)).unwrap();
      if (response.status) {
        navigate(ROUTES.USER.ORDER_CONFIRMATION);
      } else {
        navigate(ROUTES.HOME, { replace: true });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleCheckout = () => {
    toggleCartDrawerFunc();

    if (!user) {
      navigate(
        `${ROUTES.AUTH.LOGIN}?redirect=${encodeURIComponent(ROUTES.USER.CHECKOUT)}`
      );
    } else {
      navigate(ROUTES.USER.CHECKOUT);
    }
  };

  const loading = useSelector(selectCartLoading);
  const location = useLocation();
  const [isCartReady, setIsCartReady] = useState(false);

  useEffect(() => {
    if (loading) return;

    setIsCartReady(true);
  }, [loading]);

  useEffect(() => {
    if (!isCartReady) return;

    const timer = setTimeout(() => {
      const isCheckoutPage = location.pathname === ROUTES.USER.CHECKOUT;

      if (isCheckoutPage && cartProducts?.length === 0) {
        navigate(ROUTES.HOME, { replace: true });
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [cartProducts, isCartReady, location.pathname]);

  return {
    checkoutId,
    shippingDetails,
    updateShippingDetails,
    handleCreateCheckout,
    handlePaymentSuccess,
    handleCheckout,
    cartProducts,
    setPaymentMethod,
    paymentMethod
  };
};

export default useCheckoutHook;
