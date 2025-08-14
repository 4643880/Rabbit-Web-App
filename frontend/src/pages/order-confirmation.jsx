import { TEXTS } from '../constants/texts';
import { checkout } from '..//data/checkout';
import React from 'react';

const OrderConfirmationPage = () => {
  const calculateEstimatedDelivery = createdAt => {
    const orderDate = new Date(createdAt);

    orderDate.setDate(orderDate.getDate() + 10); // Add ten days to order date

    return orderDate.toLocaleDateString();
  };

  return (
    <div className='max-w-4xl mx-auto p-6 bg-white'>
      <h1 className='text-4xl font-bold text-center text-emerald-700 mb-8 capitalize'>
        {TEXTS.ORDER_CONFIRMATION.TITLE}
      </h1>

      {checkout && (
        <div className='p-6 rounded-lg border'>
          <div className='flex justify-between mb-20'>
            {/* Order Id & Date */}
            <div>
              <h2 className='text-xl font-semibold'>
                {TEXTS.ORDER_CONFIRMATION.ORDER_ID_LABEL} {checkout._id}
              </h2>
              <p className='text-gray-500'>
                {TEXTS.ORDER_CONFIRMATION.ORDER_DATE_LABEL}{' '}
                {new Date(checkout.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Estimated Delivery */}
            <div className=''>
              <p className='text-emerald-700 text-sm'>
                {TEXTS.ORDER_CONFIRMATION.ESTIMATED_DELIVERY_LABEL}{' '}
                {calculateEstimatedDelivery(checkout.createdAt)}
              </p>
            </div>
          </div>

          {/* Ordered Items */}
          <div className='mb-20'>
            {checkout.checkoutItems.map((eachItem, idx) => {
              return (
                <div key={idx} className='flex items-center mb-4'>
                  <img
                    src={eachItem.image}
                    alt={eachItem.name}
                    className='w-16 h-16 rounded-md mr-4 object-cover'
                  />
                  <div className=''>
                    <h4 className='text-md font-semibold'>{eachItem.name}</h4>
                    <p className='text-sm text-gray-500'>
                      {eachItem.color} | {eachItem.size}
                    </p>
                  </div>
                  <div className='ml-auto text-right'>
                    <p className='text-md'>$ {eachItem.price}</p>
                    <p className='text-sm text-gray-500'>
                      {TEXTS.ORDER_CONFIRMATION.ITEM.QTY_LABEL}{' '}
                      {eachItem.quantity}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Payment Info & Delivery Info*/}
          <div className='grid grid-cols-2 gap-8'>
            {/* Payment Info */}
            <div className=''>
              <h4 className='text-lg font-semibold mb-2'>
                {TEXTS.ORDER_CONFIRMATION.PAYMENT_SECTION.TITLE}
              </h4>
              <p className='text-gray-600'>
                {TEXTS.ORDER_CONFIRMATION.PAYMENT_SECTION.METHOD_PAYPAL}
              </p>
            </div>

            {/* Delivery Info */}
            <div className=''>
              <h4 className='text-lg font-semibold mb-2'>
                {TEXTS.ORDER_CONFIRMATION.DELIVERY_SECTION.TITLE}
              </h4>
              <p className='text-gray-600'>
                {checkout.shippingAddress.address}
              </p>
              <p className='text-gray-600'>
                {checkout.shippingAddress.city},{' '}
                {checkout.shippingAddress.country}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmationPage;
