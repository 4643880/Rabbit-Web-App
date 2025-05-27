import React from 'react';
import { Navbar, Topbar } from '../index.js';

const Header = () => {
  return (
    <>
      <header className='border-b border-gray-200'>
        {/* Top Bar */}
        <Topbar />
        {/* Navbar */}
        <Navbar />
        {/* Cart Drawer */}
      </header>
    </>
  );
};

export default Header;
