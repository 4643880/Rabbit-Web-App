import React from 'react';
import { Header, Footer } from '../';
import { Outlet } from 'react-router';

const UserLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <h1 className='h-96 w-96 bg-amber-500 m-6'>aizaz</h1>
      <h1 className='h-96 w-96 bg-amber-500 m-6'>aizaz</h1>
      <h1 className='h-96 w-96 bg-amber-500 m-6'>aizaz</h1>
      <Footer />
    </>
  );
};

export default UserLayout;
