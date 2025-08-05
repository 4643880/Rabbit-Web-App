import React from 'react';

const usePaypalHook = ({ getAmount, getOnSuccessFunc, getOnErrorFunc }) => {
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

  return {
    createOrderFunc,
    onApproveFunc,
    onErrorFunc
  };
};

export default usePaypalHook;
