import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import noOrderDetails from '../assets/no-details.png';
import { ROUTES } from '../routes/routes';
import { TEXTS } from '../constants/texts';

const OrderDetails = () => {
  const { orderId } = useParams();
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    const mockOrderDetails = {
      _id: 'order002',
      createdAt: new Date(),
      shippingAddress: {
        address: '456 Park Lane',
        city: 'Karachi',
        postalCode: '75500',
        country: 'Pakistan'
      },
      orderItems: [
        {
          productId: '2',
          name: 'Denim Jeans',
          quantity: 2,
          price: 50,
          image: 'https://picsum.photos/500/500?random=2'
        },
        {
          productId: '5',
          name: 'T-Shirt',
          quantity: 1,
          price: 20,
          image: 'https://picsum.photos/500/500?random=3'
        }
      ],
      paymentMethod: 'PayPal',
      shippingMethod: 'Standard',
      totalPrice: 120,
      isPaid: true,
      paidAt: new Date('2025-06-17T10:00:00Z'),
      isDelivered: true,
      deliveredAt: new Date('2025-06-18T15:00:00Z')
    };

    setOrderDetails(mockOrderDetails);
  }, [orderId]);

  return (
    <div className='max-w-7xl mx-auto p-4 sm:p-6'>
      <h2 className='text-2xl md:text-3xl font-bold mb-6'>
        {TEXTS.ORDERS.DETAILS.TITLE}
      </h2>
      {orderDetails ? (
        <div className='p-4 sm:p-6 rounded-lg border'>
          {/* Order Info */}
          <div className='flex flex-col sm:flex-row justify-between mb-8'>
            <div className=''>
              <h3 className='text-lg md:text-xl font-semibold'>
                {TEXTS.ORDERS.DETAILS.ORDER_ID_PREFIX}
                {orderDetails._id}
              </h3>
              <p className='text-gray-600'>
                {new Date(orderDetails.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Delivery Status & Payment Status */}
          <div className='flex flex-col items-start sm:items-end mt-4'>
            <span
              className={`${orderDetails.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} px-3 py-1 rounded-full text-sm font-medium mb-2`}
            >
              {orderDetails.isPaid
                ? TEXTS.ORDERS.DETAILS.STATUS.APPROVED
                : TEXTS.ORDERS.DETAILS.STATUS.PENDING}
            </span>
            <span
              className={`${!orderDetails.isDelivered ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} px-3 py-1 rounded-full text-sm font-medium mb-2`}
            >
              {!orderDetails.isDelivered
                ? TEXTS.ORDERS.DETAILS.STATUS.DELIVERED
                : TEXTS.ORDERS.DETAILS.STATUS.PENDING_DELIVERY}
            </span>
          </div>

          {/* Customer Payment & Shipping Info */}

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8'>
            <div className=''>
              <h2 className='text-lg font-semibold mb-2'>
                {TEXTS.ORDERS.DETAILS.PAYMENT_INFO_TITLE}
              </h2>
              <p className=''>
                {TEXTS.ORDERS.DETAILS.PAYMENT_METHOD_PREFIX}
                {orderDetails.paymentMethod}
              </p>
              <p className=''>
                {TEXTS.ORDERS.DETAILS.PAYMENT_STATUS_PREFIX}
                {orderDetails.isPaid
                  ? TEXTS.ORDERS.DETAILS.STATUS.PAID
                  : TEXTS.ORDERS.DETAILS.STATUS.UNPAID}
              </p>
            </div>
            <div className=''>
              <h2 className='text-lg font-semibold mb-2'>
                {TEXTS.ORDERS.DETAILS.SHIPPING_INFO_TITLE}
              </h2>
              <p className=''>
                {TEXTS.ORDERS.DETAILS.SHIPPING_METHOD_PREFIX}
                {orderDetails.shippingMethod}
              </p>
              <p className=''>
                {TEXTS.ORDERS.DETAILS.SHIPPING_ADDRESS_PREFIX}
                {orderDetails.shippingAddress.city},{' '}
                {orderDetails.shippingAddress.country}
              </p>
            </div>
          </div>

          {/* Product List */}
          <div className='overflow-x-auto'>
            <h4 className='text-lg font-semibold mb-4'>
              {TEXTS.ORDERS.DETAILS.PRODUCTS_TITLE}
            </h4>
            <table className='min-w-full text-gray-600 mb-4'>
              <thead className='bg-gray-100 text-left'>
                <tr className=''>
                  <th className='py-2 px-4'>
                    {TEXTS.ORDERS.DETAILS.TABLE.NAME}
                  </th>
                  <th className='py-2 px-4'>
                    {TEXTS.ORDERS.DETAILS.TABLE.UNIT_PRICE}
                  </th>
                  <th className='py-2 px-4'>
                    {TEXTS.ORDERS.DETAILS.TABLE.QUANTITY}
                  </th>
                  <th className='py-2 px-4'>
                    {TEXTS.ORDERS.DETAILS.TABLE.TOTAL}
                  </th>
                </tr>
              </thead>
              <tbody className=''>
                {orderDetails.orderItems?.map((eachItem, idx) => {
                  return (
                    <tr key={idx} className='border-b'>
                      <td className='py-2 px-4 flex items-center'>
                        <img
                          src={eachItem.image}
                          alt={eachItem.name}
                          className='w-12 h-12 object-cover rounded-lg mr-4'
                        />

                        <Link
                          to={ROUTES.USER.PRODUCT(eachItem.productId)}
                          className='text-blue-500 hover:underline'
                        >
                          {eachItem.name}
                        </Link>
                      </td>

                      <td className='py-2 px-4'>{eachItem.price}</td>
                      <td className='py-2 px-4'>{eachItem.quantity}</td>
                      <td className='py-2 px-4'>
                        {eachItem.price * eachItem.quantity}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Back to Order Link */}
          <Link
            to={ROUTES.USER.MY_ORDERS}
            className='text-blue-500 hover:underline'
          >
            {TEXTS.ORDERS.DETAILS.BACK_TO_MY_ORDERS}
          </Link>
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center bg-white shadow-md rounded-xl p-8 text-center border border-gray-200'>
          <img
            src={noOrderDetails}
            alt='No Orders'
            className='w-28 h-28 mb-4 opacity-80'
          />
          <h3 className='text-xl font-semibold text-gray-800 mb-2'>
            {TEXTS.ORDERS.DETAILS.EMPTY.TITLE}
          </h3>
          <p className='text-gray-500 max-w-md mb-6'>
            {TEXTS.ORDERS.DETAILS.EMPTY.MESSAGE}
          </p>
          <button
            onClick={() => window.history.back()}
            className='px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200'
          >
            {TEXTS.ORDERS.DETAILS.EMPTY.GO_BACK}
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
