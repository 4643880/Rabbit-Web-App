import usePaypalHook from '../../hooks/use-paypal-hook';
import config from '../../config/env.config';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import React from 'react';
import { TEXTS } from '../../constants/texts';

const PaypalButton = ({ getAmount, getOnSuccessFunc, getOnErrorFunc }) => {
  const { createOrderFunc, onApproveFunc, onErrorFunc } = usePaypalHook({
    getAmount: getAmount,
    getOnSuccessFunc: getOnSuccessFunc,
    onErrorFunc: getOnErrorFunc
  });

  return (
    <PayPalScriptProvider options={{ clientId: config.paypalClientId }}>
      <PayPalButtons
        style={{ layout: TEXTS.PAYPAL.STYLE.LAYOUT }}
        createOrder={createOrderFunc}
        onApprove={onApproveFunc}
        onError={onErrorFunc}
      />
    </PayPalScriptProvider>
  );
};

export default PaypalButton;
