import { PaypalButton } from '../components';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const Checkout = () => {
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
    navigate('/order-confirmation');
  };

  return (
    <div className='bg-amber-300 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter'>
      {/* Left Part */}
      <div className='bg-white rounded-lg p-6'>
        <h2 className='text-2xl uppercase mb-6'>Checkout</h2>
        <form onSubmit={handleCreateCheckout}>
          <h3 className='text-lg mb-4'>Contact Details</h3>

          {/* Email Address */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Email
            </label>
            <input
              type='email'
              value={'example@gmail.com'}
              className='w-full p-2 border rounded'
              disabled={true}
            />
          </div>

          <h3 className='text-lg mb-4'>Delivery</h3>
          <div className='mb-4 grid grid-cols-2 gap-4'>
            {/* First Name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                First Name
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.firstName}
                name='firstName'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                Last Name
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.lastName}
                name='lastName'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>
          </div>

          {/* Address */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Address
            </label>
            <input
              type='text'
              value={shippingDetails.address}
              name='address'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          <div className='mb-4 grid grid-cols-2 gap-4'>
            {/* City */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                City
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.city}
                name='city'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>

            {/* Postal Code */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                Postal Code
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.postalCode}
                name='postalCode'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>
          </div>

          {/* Country */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Country
            </label>
            <input
              type='text'
              value={shippingDetails.country}
              name='country'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          {/* Phone Number */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              Phone Number
            </label>
            <input
              type='tel'
              value={shippingDetails.phoneNumber}
              name='phoneNumber'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          <div className='mt-6'>
            {!checkoutId ? (
              <button
                type='submit'
                className='w-full bg-black text-white py-3 rounded'
              >
                Continue to Payment
              </button>
            ) : (
              <div className=''>
                <h3 className='text-lg mb-4'>Pay with Paypal</h3>
                <PaypalButton
                  getAmount={100}
                  getOnSuccessFunc={handlePaymentSuccess}
                  getOnErrorFunc={err =>
                    alert('Payment Failed. Try again.', err)
                  }
                />
              </div>
            )}
          </div>
        </form>
      </div>
      {/* Right Part */}
    </div>
  );
};

export default Checkout;
