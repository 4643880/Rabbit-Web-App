import React from 'react';
import {
  BrandFeaturesSection,
  FeaturedCollection,
  GenderCollectionSection,
  Hero,
  NewArrivals,
  ProductDetails,
  ProductGrid
} from '../components';
import topWearsForWomenProducts from '../data/top-wears-for-women';
import { TEXTS } from '../constants/texts';

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />
      {/* Best Seller Section*/}
      <h2 className='text-3xl text-center font-bold mb-4 pt-8'>
        {TEXTS.HOME.BEST_SELLER}
      </h2>
      <ProductDetails />

      {/* Top Wears For Women */}
      <div className='container mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>
          {TEXTS.HOME.TOP_WOMEN_WEAR}
        </h2>
        <ProductGrid getSimilarProducts={topWearsForWomenProducts} />
      </div>

      {/* Featured Collection Section */}
      <FeaturedCollection />

      {/* Brand Features Section */}
      <BrandFeaturesSection />
    </div>
  );
};

export default Home;
