import React from 'react';
import { Header, Footer } from '../';
import { Outlet } from 'react-router';

const UserLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;
