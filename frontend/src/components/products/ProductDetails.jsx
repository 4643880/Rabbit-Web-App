import { selectedProduct } from '../../data/selected-product';
import { useNewArrivalHook } from '../../hooks/use-new-arrival-hook';
import React from 'react';

const ProductDetails = () => {
  const {
    scrollRef,
    isDragging,
    handleOnMouseDown,
    handleOnMouseMove,
    handleOnMouseUpOrLeave
  } = useNewArrivalHook();

  return (
    <div className='p-6'>
      <div className='max-w-6xl mx-auto bg-white  p-8 rounded-lg'>
        <div className='flex flex-col md:flex-row justify-center'>
          {/* Left Thumbnails */}
          <div className='hidden md:flex flex-col space-y-4 mr-6'>
            {selectedProduct['images']?.map((img, idx) => {
              return (
                <img
                  key={idx}
                  src={img.url}
                  alt={img.altText}
                  className='w-20 h-20 object-cover rounded-lg cursor-pointer border'
                />
              );
            })}
          </div>

          {/* Main Image */}
          <div className='md:w-1/2'>
            <div className='mb-4'>
              <img
                src={selectedProduct['images'][0].url}
                alt={selectedProduct['images'][0].altText}
                className='w-full object-cover h-auto rounded-lg'
              />
            </div>
          </div>

          {/* Mobile Thumbnails */}
          <div
            ref={scrollRef}
            onMouseDown={handleOnMouseDown}
            onMouseMove={handleOnMouseMove}
            onMouseUp={handleOnMouseUpOrLeave}
            onMouseLeave={handleOnMouseUpOrLeave}
            className={`${isDragging ? 'cursor-grabbing' : 'cursor-grab'} md:hidden flex flex-row space-x-4 mb-4 custom-scroll-hide overflow-x-scroll`}
          >
            {selectedProduct['images']?.map((img, idx) => {
              return (
                <img
                  draggable='false'
                  key={idx}
                  src={img.url}
                  alt={img.altText}
                  className='w-20 h-20 object-cover rounded-lg border'
                />
              );
            })}
          </div>

          {/* Right Side */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
