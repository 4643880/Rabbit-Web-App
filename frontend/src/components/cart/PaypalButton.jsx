import config from '../../config/env.config';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import React from 'react';

const PaypalButton = ({ getAmount, getOnSuccessFunc, getOnErrorFunc }) => {
  const createOrderFunc = (data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            value: getAmount.toString() // Replace with your actual amount
          }
        }
      ]
    });
  };

  const onApproveFunc = (data, actions) => {
    return actions.order.capture().then(getOnSuccessFunc);
  };

  const onErrorFunc = (data, actions) => {
    return actions.order.capture().then(getOnErrorFunc);
  };

  return (
    <PayPalScriptProvider options={{ clientId: config.paypalClientId }}>
      <PayPalButtons
        style={{ layout: 'vertical' }}
        createOrder={createOrderFunc}
        onApprove={onApproveFunc}
        onError={onErrorFunc}
      />
    </PayPalScriptProvider>
  );
};

export default PaypalButton;
