import { ROUTES } from '../routes/routes';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { selectUser } from '../features/auth/auth-selectors';

const useCheckoutHook = toggleCartDrawerFunc => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [checkoutId, setCheckoutId] = useState(null);
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phoneNumber: ''
  });

  const updateShippingDetails = e => {
    const { name, value } = e.target;
    // console.log({ name, value, checked, type });

    setShippingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateCheckout = e => {
    e.preventDefault();
    setCheckoutId(1234);
  };

  const handlePaymentSuccess = getOrderDetails => {
    console.log('Payment Successful.', getOrderDetails);
    navigate(ROUTES.USER.ORDER_CONFIRMATION);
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

  return {
    checkoutId,
    shippingDetails,
    updateShippingDetails,
    handleCreateCheckout,
    handlePaymentSuccess,
    handleCheckout
  };
};

export default useCheckoutHook;
