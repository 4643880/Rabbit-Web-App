import React from 'react';
import { TbBrandMeta } from 'react-icons/tb';
import { IoLogoInstagram } from 'react-icons/io';
import { RiTwitterXLine } from 'react-icons/ri';
import { TEXTS } from '../../constants/texts';

const Topbar = () => {
  return (
    <div className='bg-rabbit-red text-white w-full'>
      <div className='container mx-auto flex justify-between items-center py-3 px-4'>
        <div className='hidden laptop:flex items-center space-x-4'>
          <a href='#' className='hover:text-gray-300'>
            <TbBrandMeta className='h-5 w-5' />
          </a>
          <a href='#' className='hover:text-gray-300'>
            <IoLogoInstagram className='h-5 w-5' />
          </a>
          <a href='#' className='hover:text-gray-300'>
            <RiTwitterXLine className='h-4 w-4' />
          </a>
        </div>
        <div className='text-sm text-center flex-grow'>
          <span> {TEXTS.TOPBAR.MESSAGE}</span>
        </div>
        <div className='hidden laptop:block text-sm hover:text-gray-300'>
          <a href='tel:+92123456789'>{TEXTS.TOPBAR.PHONE}</a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
