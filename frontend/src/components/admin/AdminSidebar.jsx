/* eslint-disable no-unused-vars */
import { TEXTS } from '../../constants/texts';
import { ROUTES } from '../../routes/routes';
import React from 'react';
import {
  FaBoxOpen,
  FaClipboardList,
  FaSignOutAlt,
  FaStore,
  FaUser
} from 'react-icons/fa';
import { Link, NavLink, useNavigate } from 'react-router';
import useAdminSidebarHook from '../../hooks/use-admin-sidebar-hook';

const AdminSidebar = () => {
  const { handleLogout } = useAdminSidebarHook();
  const adminMenuItems = [
    { name: 'Users', slug: '/admin/users', iconName: FaUser },
    { name: 'Products', slug: '/admin/products', iconName: FaBoxOpen },
    { name: 'Orders', slug: '/admin/orders', iconName: FaClipboardList },
    { name: 'Shop', slug: '/', iconName: FaStore }
  ];

  return (
    <div className='p-6 text-white'>
      <div className='mb-6'>
        <Link
          to={ROUTES.ADMIN.DASHBOARD}
          className='text-2xl font-medium text-white'
        >
          {TEXTS.BRAND_NAME}
        </Link>
      </div>

      <h2 className='text-xl font-medium mb-6 text-center'>
        {TEXTS.ADMIN_DASHBOARD_TITLE}
      </h2>

      <nav className='flex flex-col space-y-2'>
        {adminMenuItems.map(({ name, slug, iconName: Icon }, idx) => (
          <NavLink
            key={idx}
            to={slug}
            className={({ isActive }) =>
              isActive
                ? 'bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2'
            }
          >
            <Icon />
            <span className=''>{name}</span>
          </NavLink>
        ))}
      </nav>
      <div className='mt-6'>
        <button
          className='w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2'
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          <span>{TEXTS.BUTTONS.LOGOUT}</span>
        </button>
      </div>

      <div className='fixed bottom-0 right-0 text-center p-2 w-full text-sm bg-gray-900 text-gray-400'>
        {TEXTS.FOOTER_CREDIT}
      </div>
    </div>
  );
};

export default AdminSidebar;
