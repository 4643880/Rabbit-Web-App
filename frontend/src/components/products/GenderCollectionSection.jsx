// @ts-nocheck
import React from 'react';
import { Link } from 'react-router';

import menCollectionImage from '../../assets/mens-collection.webp';
import womenCollectionImage from '../../assets/womens-collection.webp';
import GenderCollectionCard from './GenderCollectionCard';
import { ROUTES } from '../../routes/routes';
import { TEXTS } from '../../constants/texts';

const GenderCollectionSection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className='container mx-auto flex flex-col md:flex-row gap-8 px-8'>
        <GenderCollectionCard
          imgLink={womenCollectionImage}
          ShopNowUrl={ROUTES.USER.COLLECTIONS.FILTER({ gender: 'Women' })}
          title={TEXTS.GENDER_COLLECTION.WOMEN_TITLE}
        />
        <GenderCollectionCard
          imgLink={menCollectionImage}
          ShopNowUrl={ROUTES.USER.COLLECTIONS.FILTER({ gender: 'Men' })}
          title={TEXTS.GENDER_COLLECTION.MEN_TITLE}
        />
      </div>
    </section>
  );
};

export default GenderCollectionSection;
