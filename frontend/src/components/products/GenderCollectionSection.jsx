// @ts-nocheck
import React from 'react';
import { Link } from 'react-router';

import menCollectionImage from '../../assets/mens-collection.webp';
import womenCollectionImage from '../../assets/womens-collection.webp';
import GenderCollectionCard from './GenderCollectionCard';

const GenderCollectionSection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className='container mx-auto flex flex-col md:flex-row gap-8'>
        <GenderCollectionCard
          imgLink={womenCollectionImage}
          ShopNowUrl={'/collections/all?gender=Women'}
        />
        <GenderCollectionCard
          imgLink={menCollectionImage}
          ShopNowUrl={'/collections/all?gender=Men'}
        />
      </div>
    </section>
  );
};

export default GenderCollectionSection;
