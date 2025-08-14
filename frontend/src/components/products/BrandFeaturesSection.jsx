import React from 'react';
import { HiOutlineCreditCard, HiShoppingBag } from 'react-icons/hi';
import { HiArrowPathRoundedSquare } from 'react-icons/hi2';
import { TEXTS } from '../../constants/texts';

const ICON_MAP = {
  HiShoppingBag: HiShoppingBag,
  HiArrowPathRoundedSquare: HiArrowPathRoundedSquare,
  HiOutlineCreditCard: HiOutlineCreditCard
};

const BrandFeaturesSection = () => {
  return (
    <section className='py-16 px-4 bg-white'>
      <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>
        {TEXTS.BRAND_FEATURES.map((feature, idx) => {
          const IconComponent = ICON_MAP[feature.ICON];
          return (
            <div key={idx} className='flex flex-col items-center'>
              <div className='p-4 rounded-full mb-4'>
                <IconComponent className='text-xl' />
              </div>
              <h4 className='tracking-tighter mb-2 uppercase'>
                {feature.TITLE}
              </h4>
              <p className='text-gray-600 text-sm tracking-tighter'>
                {feature.DESCRIPTION}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BrandFeaturesSection;
