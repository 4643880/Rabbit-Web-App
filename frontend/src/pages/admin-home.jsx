import { BiShoppingBag } from 'react-icons/bi';
import { DashboardCard, LoadingSpinner } from '../components';
import React from 'react';
import { ROUTES } from '../routes/routes';
import { TEXTS } from '../constants/texts';
import useAdminHomeHook from '../hooks/use-admin-home-hook';

const AdminHome = () => {
  const {
    totalSales,
    adminOrdersList,
    adminOrderLoading,
    orderLength,
    adminProductCount
  } = useAdminHomeHook();

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h1 className='text-3xl font-bold mb-6'>{TEXTS.ADMIN_HOME.TITLE}</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        <DashboardCard
          title={TEXTS.ADMIN_HOME.REVENUE}
          subtitle={totalSales.toFixed(2)}
        />
        <DashboardCard
          title={TEXTS.ADMIN_HOME.TOTAL_ORDERS}
          subtitle={orderLength}
          getLinkName={TEXTS.ADMIN_HOME.MANAGE_ORDERS}
          getSlug={ROUTES.ADMIN.ORDERS}
        />
        <DashboardCard
          title={TEXTS.ADMIN_HOME.MANAGE_ORDERS}
          subtitle={adminProductCount}
          getLinkName={TEXTS.ADMIN_HOME.MANAGE_PRODUCTS}
          getSlug={ROUTES.ADMIN.PRODUCTS}
        />
      </div>

      {/* Recent Orders Table */}
      <div className='mt-6'>
        <h2 className='text-2xl font-bold mb-4'>
          {TEXTS.ADMIN_HOME.RECENT_ORDERS}
        </h2>
        {adminOrderLoading ? (
          <LoadingSpinner color='black' />
        ) : (
          <div className='overflow-x-auto'>
            {adminOrdersList.length > 0 ? (
              <table className='min-w-full text-left text-gray-500 whitespace-nowrap'>
                <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
                  <tr className=''>
                    <th className='py-3 px-4'>
                      {TEXTS.ADMIN_HOME.TABLE_HEADERS.ORDER_ID}
                    </th>
                    <th className='py-3 px-4'>
                      {TEXTS.ADMIN_HOME.TABLE_HEADERS.USER}
                    </th>
                    <th className='py-3 px-4'>
                      {TEXTS.ADMIN_HOME.TABLE_HEADERS.TOTAL_PRICE}
                    </th>
                    <th className='py-3 px-4'>
                      {TEXTS.ADMIN_HOME.TABLE_HEADERS.STATUS}
                    </th>
                  </tr>
                </thead>
                <tbody className=''>
                  {adminOrdersList.length > 0 ? (
                    adminOrdersList.map((eachOrder, idx) => (
                      <tr
                        key={idx}
                        className='border-b hover:bg-gray-50 cursor-pointer'
                      >
                        <td className='p-4'>{eachOrder._id}</td>
                        <td className='p-4'>{eachOrder.userRef.name}</td>
                        <td className='p-4'>
                          {eachOrder.totalPrice.toFixed(2)}
                        </td>
                        <td className='p-4'>{eachOrder.status}</td>
                      </tr>
                    ))
                  ) : (
                    <div></div>
                  )}
                </tbody>
              </table>
            ) : (
              <div className='flex flex-col items-center justify-center py-16 px-4 text-center'>
                <BiShoppingBag size={64} className='text-gray-300 mb-4' />
                <h3 className='text-xl font-semibold text-gray-700'>
                  {TEXTS.ADMIN_HOME.NO_ORDERS.TITLE}
                </h3>
                <p className='text-gray-500 mt-2'>
                  {TEXTS.ADMIN_HOME.NO_ORDERS.MESSAGE}
                </p>
                <a
                  href='/admin/products'
                  className='mt-6 inline-block bg-red-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition'
                >
                  {TEXTS.ADMIN_HOME.NO_ORDERS.ADD_PRODUCT}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHome;
