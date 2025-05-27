import React, { useState } from 'react';
import { Link } from 'react-router';
import { HiOutlineUser } from 'react-icons/hi';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { HiBars3BottomRight } from 'react-icons/hi2';
import { CartDrawer, SearchBar } from '../index';

const Navbar = () => {
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  const toggleCartDrawer = () => {
    setIsOpenDrawer(prev => !prev);
  };

  return (
    <>
      <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
        {/* Left -> Logo */}
        <div>
          <Link to={'/'} className='text-2xl font-medium'>
            Rabbit
          </Link>
        </div>

        {/* Center -> Navigation Links */}
        <div className='hidden md:flex space-x-6'>
          <Link className='text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Men
          </Link>
          <Link className='text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Women
          </Link>
          <Link className='text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Top Wear
          </Link>
          <Link className='text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Bottom Wear
          </Link>
        </div>

        {/* Right Icons */}
        <div className='flex justify-center items-center space-x-4'>
          <Link to={'/profile'}>
            <HiOutlineUser className='text-gray-700 size-6 hover:text-black' />
          </Link>
          <button
            className='relative hover:text-black'
            onClick={toggleCartDrawer}
          >
            <HiOutlineShoppingBag className='text-gray-700 size-6 hover:text-black' />
            <span className='absolute left-4 -top-1 bg-rabbit-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center px-2 py-2'>
              41
            </span>
          </button>
          {/* Search Icon  */}
          <SearchBar />

          <button className='laptop:hidden'>
            <HiBars3BottomRight className='text-gray-700 size-6 hover:text-black ' />
          </button>
        </div>
      </nav>
      <CartDrawer
        isOpenDrawer={isOpenDrawer}
        toggleCartDrawerFunc={toggleCartDrawer}
      />
    </>
  );
};

export default Navbar;
