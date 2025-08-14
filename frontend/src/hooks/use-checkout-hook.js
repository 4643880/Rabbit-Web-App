import { ROUTES } from '../routes/routes';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const useCheckoutHook = () => {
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

  return {
    checkoutId,
    shippingDetails,
    updateShippingDetails,
    handleCreateCheckout,
    handlePaymentSuccess
  };
};

export default useCheckoutHook;
