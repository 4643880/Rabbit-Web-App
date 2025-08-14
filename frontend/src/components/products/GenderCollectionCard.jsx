import React from 'react';
import { Link } from 'react-router';
import { TEXTS } from '../../constants/texts';
const GenderCollectionCard = ({ imgLink, ShopNowUrl, title }) => {
  return (
    <div className='relative flex-1'>
      <img
        src={imgLink}
        alt='Women Collection'
        className='w-full h-[700px] object-cover'
      />
      <div className='absolute bottom-8 left-8 bg-white/90 p-4'>
        <h2 className='text-2xl font-bold text-gray-900 mb-3 '>{title}</h2>
        <Link to={ShopNowUrl} className='text-gray-900 underline'>
          {TEXTS.GENDER_COLLECTION.SHOP_NOW}
        </Link>
      </div>
    </div>
  );
};

export default GenderCollectionCard;
