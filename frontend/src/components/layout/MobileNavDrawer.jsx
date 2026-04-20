import React from 'react';
import { IoMdClose } from 'react-icons/io';
import { Link } from 'react-router';
import useNavbarController from '../../hooks/use-navbar-hook';
import { TEXTS } from '../../constants/texts';

const MobileNavDrawer = ({ toggleNavDrawer, isNavDrawerOpen }) => {
  const { navLinks, buildUrl } = useNavbarController();

  return (
    <div
      className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-all duration-300 z-50 ${
        isNavDrawerOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className='flex justify-end p-4'>
        <button onClick={toggleNavDrawer}>
          <IoMdClose className='h-6 w-6 text-gray-600' />
        </button>
      </div>

      <div className='p-4'>
        <h2 className='text-xl font-semibold mb-4'>{TEXTS.NAV.MENU_TITLE}</h2>
        <nav className='space-y-4'>
          {navLinks.map((eachLink, idx) => (
            <Link
              key={idx}
              to={buildUrl(eachLink.filters)}
              onClick={toggleNavDrawer}
              className={`${
                isNavDrawerOpen
                  ? 'transition-all duration-500 translate-x-0 block'
                  : '-translate-x-full'
              } text-gray-600 hover:text-black uppercase border-b-2 pb-4`}
            >
              {eachLink.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileNavDrawer;
