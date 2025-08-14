import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import AdminSidebar from './AdminSidebar';
import { Outlet } from 'react-router';
import { TEXTS } from '../../constants/texts';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };
  return (
    <div className='min-h-screen flex flex-col md:flex-row relative'>
      {/* Mobile Toggle Button */}
      <div className='flex md:hidden p-4 bg-gray-900 text-white z-20'>
        <button onClick={toggleSidebar}>
          <FaBars size={24} />
        </button>
        <h1 className='ml-4 text-xl font-medium'>
          {TEXTS.ADMIN_DASHBOARD_TITLE}
        </h1>
      </div>

      {/* Overlay For Mobile Sidebar */}
      {isSidebarOpen && (
        <div
          className='absolute inset-0 z-20 bg-black opacity-50 md:hidden'
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}

      <div
        className={`absolute md:translate-x-0 md:static md:block z-20 inset-y-0  min-h-screen w-64 bg-gray-900 transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} `}
      >
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className='flex-grow p-6 overflow-auto'>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
