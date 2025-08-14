import { mockOrders } from '../data/mock-orders';
import React, { useEffect, useState } from 'react';
import noOrdersImg from '../assets/no-orders.png';
import { useNavigate } from 'react-router';
import { GridLoader } from 'react-spinners';
import { LoadingSpinner } from '../components';
import { ROUTES } from '../routes/routes';
import { TEXTS } from '../constants/texts';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const handleRowClick = getOrderId => {
    navigate(ROUTES.USER.ORDER_DETAILS(getOrderId));
  };

  useEffect(() => {
    setTimeout(() => {
      setOrders(mockOrders);
      setIsLoading(false);
    }, 1000);
  }, []);

  return isLoading ? (
    <LoadingSpinner
      loadingText={TEXTS.MY_ORDERS.LOADING_TEXT}
      overlay={true}
      fullScreen={true}
      loadingTextColor='text-white'
    />
  ) : (
    <div className='mx-auto p-4 sm:p-6 '>
      <h2 className='text-xl sm:text-2xl font-bold mb-6'>
        {TEXTS.MY_ORDERS.TITLE}
      </h2>
      <div className='relative shadow-md sm:rounded-lg overflow-x-auto'>
        <table className='min-w-full text-left text-gray-500'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700 whitespace-nowrap'>
            <tr className=''>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.IMAGE}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.ORDER_ID}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.CREATED}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.SHIPPING_ADDRESS}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.ITEMS}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.PRICE}
              </th>
              <th className='py-2 px-4 sm:py-3'>
                {TEXTS.MY_ORDERS.TABLE_HEADERS.STATUS}
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders?.map(eachOrder => (
                <tr
                  key={eachOrder._id}
                  onClick={() => {
                    handleRowClick(eachOrder._id);
                  }}
                  className='border-b hover:border-gray-50 cursor-pointer'
                >
                  <td className='py-2 px-2 sm:py-4 sm:px-4'>
                    <img
                      src={eachOrder.orderItems[0].image}
                      alt={eachOrder.orderItems[0].name}
                      className='w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg'
                    />
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4 font-medium text-gray-900 whitespace-nowrap'>
                    #{eachOrder._id}
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4 '>
                    {new Date(eachOrder.createdAt).toLocaleDateString()}{' '}
                    {new Date(eachOrder.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4'>
                    {eachOrder.shippingAddress
                      ? `${eachOrder.shippingAddress.city},
                    ${eachOrder.shippingAddress.country}`
                      : 'N/A'}
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4'>
                    {eachOrder.orderItems.length}
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4'>
                    {eachOrder.totalPrice}
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4'>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        eachOrder.isPaid
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      } px-3 py-1 rounded-full text-xs sm:text-sm font-medium`}
                    >
                      {eachOrder.isPaid ? (
                        <>
                          ✅ <span>{TEXTS.MY_ORDERS.STATUS.PAID}</span>
                        </>
                      ) : (
                        <>
                          ⚠️ <span>{TEXTS.MY_ORDERS.STATUS.PENDING}</span>
                        </>
                      )}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7}>
                  <div className='flex flex-col items-center justify-center py-12 text-center text-gray-500'>
                    <img
                      src={noOrdersImg}
                      alt='No orders'
                      className='w-24 h-24 mb-4 opacity-80'
                    />
                    <h3 className='text-lg font-semibold mb-1'>
                      {TEXTS.MY_ORDERS.EMPTY_STATE.TITLE}
                    </h3>
                    <p className='text-sm text-gray-400 mb-4'>
                      {TEXTS.MY_ORDERS.EMPTY_STATE.DESCRIPTION}
                    </p>
                    <button className='px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition'>
                      {TEXTS.MY_ORDERS.EMPTY_STATE.BUTTON_TEXT}
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrders;
