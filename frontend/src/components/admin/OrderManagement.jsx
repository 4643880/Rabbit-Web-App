import { allOrders as ordersList } from '../../data/all-orders';
import { TEXTS } from '../../constants/texts';
import React, { useEffect, useState } from 'react';

const OrderManagement = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    setInterval(() => {
      setAllOrders(ordersList);
    }, 1000);
  }, []);

  const handleStatusChange = (getOrderId, getStatusValue) => {
    console.log(getOrderId, getStatusValue);
  };

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>
        {TEXTS.ORDER_MANAGEMENT.TITLE}
      </h2>

      <div className='overflow-x-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left whitespace-nowrap text-gray-500'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>
                {TEXTS.ORDER_MANAGEMENT.TABLE.ORDER_ID}
              </th>
              <th className='py-3 px-4'>
                {TEXTS.ORDER_MANAGEMENT.TABLE.CUSTOMER}
              </th>
              <th className='py-3 px-4'>
                {TEXTS.ORDER_MANAGEMENT.TABLE.TOTAL_PRICE}
              </th>
              <th className='py-3 px-4'>
                {TEXTS.ORDER_MANAGEMENT.TABLE.STATUS}
              </th>
              <th className='py-3 px-4'>
                {TEXTS.ORDER_MANAGEMENT.TABLE.ACTIONS}
              </th>
            </tr>
          </thead>
          <tbody>
            {allOrders.length > 0 ? (
              allOrders?.map((eachOrder, idx) => (
                <tr
                  className='border-b hover:bg-gray-50 cursor-pointer'
                  key={idx}
                >
                  <td className='py-4 px-4 font-medium text-gray-900 whitespace-nowrap'>
                    #{eachOrder._id}
                  </td>
                  <td className='p-4'>{eachOrder.user.name}</td>
                  <td className='p-4'>{eachOrder.totalPrice}</td>
                  <td className='p-4'>
                    <select
                      name=''
                      id=''
                      value={eachOrder.status}
                      onChange={e =>
                        handleStatusChange(eachOrder._id, e.target.value)
                      }
                      className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-gray-500 block p-2.5 focus:outline-none'
                    >
                      <option
                        value={
                          TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS
                            .PROCESSING
                        }
                      >
                        {
                          TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS
                            .PROCESSING
                        }
                      </option>
                      <option
                        value={
                          TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.DELIVERED
                        }
                      >
                        {TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.DELIVERED}
                      </option>
                      <option
                        value={
                          TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.SHIPPED
                        }
                      >
                        {TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.SHIPPED}
                      </option>
                      <option
                        value={
                          TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.CANCELLED
                        }
                      >
                        {TEXTS.ORDER_MANAGEMENT.TABLE.DELIVERY_STATUS.CANCELLED}
                      </option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        handleStatusChange(eachOrder._id, 'Delivered');
                      }}
                      className='bg-green-500 text-white px-4 py-2 rouned hover:bg-green-600'
                    >
                      {TEXTS.ORDER_MANAGEMENT.TABLE.MARK_BUTTON}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                {' '}
                <td colSpan={5} className='p-4 text-center text-gray-500'>
                  {TEXTS.ORDER_MANAGEMENT.TABLE.NO_ORDERS_FOUND}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;
