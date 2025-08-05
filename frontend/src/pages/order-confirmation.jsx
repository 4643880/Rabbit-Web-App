import { checkout } from '..//data/checkout';
import React from 'react';

const OrderConfirmationPage = () => {
  return (
    <div className='max-w-4xl mx-auto p-6 bg-white'>
      <h1 className='text-4xl font-bold text-center text-emerald-700 mb-8 capitalize'>
        Thank you for your order
      </h1>

      {checkout && (
        <div className='p-6 roundedlg border'>
          <div className='flex justify-between mb-20'>
            {/* Order Id & Date */}

            <div>
              <h2 className='text-xl font-semibold'>
                Order ID: {checkout._id}
              </h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmationPage;
