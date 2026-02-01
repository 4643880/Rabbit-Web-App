// import similarProducts from '../../data/similar-products';
import { useNewArrivalHook } from '../../hooks/use-new-arrival-hook';
import useProductDetailsHook from '../../hooks/use-product-details-hook';
import ProductGrid from './ProductGrid';
import { TEXTS } from '../../constants/texts';
import LoadingSpinner from '../common/LoadingSpinner';

const ProductDetails = () => {
  const {
    scrollRef,
    isDragging,
    handleOnMouseDown,
    handleOnMouseMove,
    handleOnMouseUpOrLeave
  } = useNewArrivalHook();

  const {
    selectedImage,
    selectedSize,
    selectedColor,
    quantity,
    isFading,
    isButtonDisabled,
    updateQuantity,
    handleAddToCart,
    updateColor,
    updateSize,
    updateImage,
    bestSellerProduct,
    similarProductsList
  } = useProductDetailsHook();

  if (!bestSellerProduct) {
    return <LoadingSpinner color='black' />;
  }

  return (
    <div className='p-6'>
      <div className='max-w-6xl mx-auto bg-white  p-8 rounded-lg'>
        <div className='flex flex-col md:flex-row'>
          {/* Left Thumbnails */}
          <div className='hidden md:flex flex-col space-y-4 mr-6'>
            {bestSellerProduct['images']?.map((img, idx) => {
              return (
                <button key={idx} onClick={() => updateImage(img)}>
                  <img
                    src={img.url}
                    alt={img.altText || bestSellerProduct.name}
                    className={` w-20 h-20 object-cover rounded-lg cursor-pointer ${selectedImage.url == img.url ? 'border border-black' : 'border border-gray-300'} `}
                  />
                </button>
              );
            })}
          </div>

          {/* Main Image */}
          <div className='md:w-1/2'>
            <div className='mb-4'>
              {selectedImage?.url && (
                <img
                  src={selectedImage.url}
                  alt={selectedImage.altText}
                  className={`w-full object-cover h-auto rounded-lg  transition-opacity duration-500 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'} `}
                />
              )}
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
            {bestSellerProduct['images']?.map((img, idx) => {
              return (
                <button key={idx} onClick={() => updateImage(img)}>
                  <img
                    draggable='false'
                    src={img.url}
                    alt={img.altText}
                    className={` w-20 h-20 object-cover rounded-lg cursor-pointer ${selectedImage.url == img.url ? 'border border-black' : 'border border-gray-300'} `}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Side */}
          <div className='md:w-1/2 md:ml-10'>
            <h1 className='text-2xl md:text-3xl font-semibold mb-2'>
              {bestSellerProduct['name']}
            </h1>

            <p className='text-lg text-gray-600 mb-1 line-through'>
              {`${bestSellerProduct.price && bestSellerProduct.price}`}
            </p>

            <p className='text-xl text-gray-500 mb-2'>
              {bestSellerProduct.discountPrice &&
                bestSellerProduct.discountPrice}
            </p>

            <p className='text-gray-600 mb-4'>
              {bestSellerProduct.description && bestSellerProduct.description}
            </p>

            {/* Colors */}
            <div className='mb-4'>
              <p className='text-gray-700'>
                {TEXTS.PRODUCT_DETAILS.COLORS_LABEL}{' '}
              </p>
              <div className='flex gap-2 mt-2'>
                {bestSellerProduct.colors.map((color, idx) => {
                  return (
                    <button
                      onClick={() => updateColor(color)}
                      key={idx}
                      className={`w-8 h-8 rounded-full border ${selectedColor == color ? 'border-black border-4' : 'border-gray-300'}`}
                      style={{
                        backgroundColor: color.toLocaleLowerCase(),
                        filter: 'brightness(0.7)'
                      }}
                    ></button>
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div className='mb-4 '>
              <p className='text-gray-700 '>
                {TEXTS.PRODUCT_DETAILS.SIZE_LABEL}{' '}
              </p>
              <div className='flex gap-2 mt-2'>
                {bestSellerProduct.sizes.map((size, idx) => {
                  return (
                    <button
                      onClick={() => updateSize(size)}
                      key={idx}
                      className={`px-4 py-2 rounded border ${selectedSize == size ? 'bg-black text-white' : 'border-gray-300'}`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}

            <div className='mb-6 '>
              <p className='text-gray-700'>
                {TEXTS.PRODUCT_DETAILS.QUANTITY_LABEL}{' '}
              </p>
              <div className='flex  items-center space-x-4 mt-2'>
                <button
                  className='w-8 h-8 px-2 py-1 bg-gray-200 rounded text-lg'
                  onClick={() => updateQuantity('-')}
                >
                  -
                </button>
                <span className='text-lg'>{quantity}</span>
                <button
                  className='w-8 h-8 px-2 py-1 bg-gray-200 rounded text-lg'
                  onClick={() => {
                    updateQuantity('+');
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`${isButtonDisabled ? 'cursor-not-allowed opacity-50 capitalize' : 'hover:bg-gray-900 uppercase'} bg-black text-white py-2 px-6 rounded w-full`}
            >
              {isButtonDisabled
                ? TEXTS.PRODUCT_DETAILS.ADDING_TO_CART
                : TEXTS.PRODUCT_DETAILS.ADD_TO_CART}
            </button>

            {/* Characteristics */}
            <div className='mt-10 text-gray-700'>
              <h3 className='text-xl font-bold mb-4'>
                {TEXTS.PRODUCT_DETAILS.CHARACTERISTICS_TITLE}
              </h3>

              <table className='w-full text-left text-sm text-gray-600'>
                <tbody>
                  <tr>
                    <td className='py-1'>
                      {TEXTS.PRODUCT_DETAILS.CHARACTERISTICS.BRAND}
                    </td>
                    <td className='py-1'>{bestSellerProduct.brand}</td>
                  </tr>
                  <tr>
                    <td className='py-1'>
                      {TEXTS.PRODUCT_DETAILS.CHARACTERISTICS.MATERIAL}
                    </td>
                    <td className='py-1'>{bestSellerProduct.material}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* You May Also Like Section */}
        <div className='mt-20'>
          <h2 className='text-2xl text-center font-medium mb-4'>
            {TEXTS.PRODUCT_DETAILS.YOU_MAY_ALSO_LIKE}
          </h2>
          {!similarProductsList.length > 0 ? (
            <LoadingSpinner color='black' />
          ) : (
            <ProductGrid getSimilarProducts={similarProductsList} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
