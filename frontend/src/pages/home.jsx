import React from 'react';
import {
  GenderCollectionSection,
  Hero,
  NewArrivals,
  ProductDetails
} from '../components';

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />

      {/* Best Seller */}
      <h2 className='text-3xl text-center font-bold mb-4'> Best Seller</h2>
      <ProductDetails />
    </div>
  );
};

export default Home;
