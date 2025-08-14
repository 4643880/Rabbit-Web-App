import React from 'react';
import { Link } from 'react-router';
import { shopLinks, supportLinks } from '../../data/shop-links';
import { TbBrandMeta } from 'react-icons/tb';
import { IoLogoInstagram } from 'react-icons/io';
import { RiTwitterXLine } from 'react-icons/ri';
import { FiPhoneCall } from 'react-icons/fi';
import { TEXTS } from '../../constants/texts';

const Footer = () => {
  return (
    <footer className='border-t py-12'>
      <div className='container mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8'>
        <div className=''>
          <h3 className='text-lg text-gray-800 mb-4'>
            {TEXTS.FOOTER.NEWSLETTER.TITLE}
          </h3>
          <p className='text-gray-500 mb-4'>
            {TEXTS.FOOTER.NEWSLETTER.DESCRIPTION}
          </p>
          <p className='font-medium text-sm text-gray-600 mb-6'>
            {TEXTS.FOOTER.NEWSLETTER.OFFER}
          </p>
          <form className='flex flex-wrap sm:flex-nowrap'>
            <input
              type='email'
              className='sm:w-auto flex-1 p-3 text-sm border border-gray-300 rounded-md sm:rounded-l-md sm:rounded-r-none focus:outline-none focus:border-gray-500 transition-all'
              required
              placeholder={TEXTS.FOOTER.NEWSLETTER.PLACEHOLDER_EMAIL}
            />
            <button
              type='submit'
              className='w-full sm:w-auto mt-2 sm:mt-0 bg-black text-white px-6 py-3 text-sm rounded-md sm:rounded-l-none sm:rounded-r-md hover:bg-gray-800 duration-300 transition-all'
            >
              {TEXTS.FOOTER.NEWSLETTER.BUTTON_SUBSCRIBE}
            </button>
          </form>
        </div>
        {/* Shop Links */}
        <div>
          <h3 className='text-lg text-gray-800 mb-4'>{TEXTS.FOOTER.SHOP}</h3>
          <ul className='space-y-2 text-gray-400'>
            {shopLinks.map(({ name, slug }) => (
              <li key={name} className='hover:text-gray-600 transition-all'>
                <Link to={slug}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Support Links */}
        <div>
          <h3 className='text-lg text-gray-800 mb-4'>{TEXTS.FOOTER.SUPPORT}</h3>
          <ul className='space-y-2 text-gray-400'>
            {supportLinks.map(({ name, slug }) => (
              <li key={name} className='hover:text-gray-600 transition-all'>
                <Link to={slug}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us  */}
        <div className=''>
          <h3 className='text-lg text-gray-800 mb-4'>
            {TEXTS.FOOTER.FOLLOW_US}
          </h3>
          <div className='flex items-center space-x-4 mb-6 '>
            <a href='#' target='_blank' className='hover:text-gray-500'>
              <TbBrandMeta className='h-5 w-5' />
            </a>
            <a href='#' target='_blank' className='hover:text-gray-500'>
              <IoLogoInstagram className='h-5 w-5' />
            </a>
            <a href='#' target='_blank' className='hover:text-gray-500'>
              <RiTwitterXLine className='h-4 w-4' />
            </a>
          </div>
          <p className='text-gray-500'>{TEXTS.FOOTER.CALL_US}</p>
          <p className=''>
            <FiPhoneCall className='inline-block mr-2' />
            {TEXTS.FOOTER.PHONE_NUMBER}
          </p>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className='container border-t border-gray-200 mx-auto mt-12 px-4 pt-6 lg:px-0'>
        <p className='text-gray-500 text-sm tracking-tighter text-center'>
          {TEXTS.FOOTER.COPYRIGHT(new Date().getFullYear())}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
