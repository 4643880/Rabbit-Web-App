import { ROUTES } from '../../routes/routes';
import React from 'react';
import { Link } from 'react-router';
import LoadingSpinner from '../common/LoadingSpinner';

const ProductGrid = ({ getSimilarProducts }) => {
  if (getSimilarProducts.length === 0) {
    return <LoadingSpinner color='black' />;
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2'>
      {getSimilarProducts.map((product, idx) => {
        return (
          <Link key={idx} to={ROUTES.USER.PRODUCT(product._id)} className=''>
            <div className='bg-white p-4 rounded-lg'>
              <div className='w-full h-96 mb-4'>
                <img
                  src={product.images[0].url}
                  alt={product.images[0].altText || product.name}
                  className='w-full h-full object-cover rounded-lg'
                />
              </div>
              <h3 className='text-sm mb-2'>{product.name}</h3>
              <p className='text-gray-500 font-medium text-sm tracking-tighter'>
                $ {product.price}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductGrid;
