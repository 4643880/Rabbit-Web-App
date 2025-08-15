// import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { TEXTS } from '../../constants/texts';
import Input from '../common/Input';
import TextArea from '../common/TextArea';
import MyButton from '../common/Button';
const EditProduct = () => {
  // const { productData, setProductData } = useState({
  //   name: '',
  //   description: '',
  //   price: 0,
  //   countInStock: 0,
  //   sku: '',
  //   category: '',
  //   brand: '',
  //   sizes: [],
  //   colors: [],
  //   collections: '',
  //   material: '',
  //   gender: '',
  //   images: [
  //     { url: 'https://picsum.photos/500/500?random=1', altText: '' },
  //     { url: 'https://picsum.photos/500/500?random=2', altText: '' }
  //   ]
  // });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const imagesList = watch('images');

  const handleEditProduct = getProductData => {
    console.log(getProductData);
  };

  return (
    <div className='max-w-5xl mx-auto p-6 shadow-md rounded-md'>
      <h2 className='text-3xl font-bold mb-6'>{TEXTS.PAGES.EDIT_PRODUCT}</h2>
      <form onSubmit={handleSubmit(handleEditProduct)}>
        {/* Name */}
        <div className='mb-6 '>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_NAME}
            labelColor={'text-black'}
            labelClassName='block text-sm font-semibold mb-2'
            type='text'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_NAME_PLACEHOLDER}
            borderColor='text-black'
            className='w-full p-2 border border-gray-300 bg-white rounded-md '
            error={errors.productName?.message}
            {...register('productName', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_NAME_REQUIERD,
              minLength: {
                value: 2,
                message: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.NAME_MIN
              },
              validate: {
                noNumbers: value =>
                  /^[A-Za-z\s]+$/.test(value) ||
                  TEXTS.EDIT_PRODUCT.FORM.VALIDATION.NAME_NO_NUMBERS
              }
            })}
          />
        </div>

        {/* Description */}
        <div className='mb-6'>
          <TextArea
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_DESCRIPTION}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            placeholder={
              TEXTS.EDIT_PRODUCT.FORM.PRODUCT_DESCRIPTION_PLACEHOLDER
            }
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.productDesc?.message}
            {...register('productDesc', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_DESCRIPTION_REQUIRED,
              minLength: {
                value: 10,
                message: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.DESCRIPTION_MIN
              }
            })}
          />
        </div>

        {/* Price */}
        <div className='mb-6'>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_PRICE}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            type='number'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_PRICE_PLACEHOLDER}
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.productPrice?.message}
            step='0.1'
            min='0'
            {...register('productPrice', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_PRICE_REQUIRED,
              min: {
                value: 0.01,
                message: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRICE_MIN
              }
            })}
          />
        </div>

        {/* Count In Stock */}
        <div className='mb-6'>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.COUNT_IN_STOCK}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            type='number'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.COUNT_IN_STOCK_PLACEHOLDER}
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.countInStock?.message}
            min='0'
            {...register('countInStock', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.COUNT_IN_STOCK_REQUIRED,
              min: {
                value: 0,
                message: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.COUNT_MIN
              }
            })}
          />
        </div>

        {/* SKU */}
        <div className='mb-6'>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_SKU}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            type='text'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_SKU_PLACEHOLDER}
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.sku?.message}
            {...register('sku', {
              required: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_SKU_REQUIRED,
              pattern: {
                value: /^[A-Za-z0-9_-]+$/,
                message: TEXTS.EDIT_PRODUCT.FORM.VALIDATION.SKU_INVALID
              }
            })}
          />
        </div>

        {/* Sizes */}
        <div className='mb-6'>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_SIZES}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            type='text'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_SIZES_PLACEHOLDER}
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.sizes?.message}
            {...register('sizes', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_SIZES_REQUIRED,
              validate: value =>
                value
                  .split(',')
                  .map(s => s.trim())
                  .filter(Boolean).length > 0 ||
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.SIZES_INVALID
            })}
          />
        </div>

        {/* Colors */}
        <div className='mb-6'>
          <Input
            label={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_COLORS}
            labelColor='text-black'
            labelClassName='block text-sm font-semibold mb-2'
            type='text'
            placeholder={TEXTS.EDIT_PRODUCT.FORM.PRODUCT_COLORS_PLACEHOLDER}
            borderColor='border-gray-300'
            className='w-full p-2 bg-white rounded-md'
            error={errors.colors?.message}
            {...register('colors', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_COLORS_REQUIRED,
              validate: value =>
                value
                  .split(',')
                  .map(c => c.trim())
                  .filter(Boolean).length > 0 ||
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.COLORS_INVALID
            })}
          />
        </div>

        {/* Images */}
        <div className='mb-6'>
          <label className='block text-sm font-semibold mb-2 text-black'>
            {TEXTS.EDIT_PRODUCT.FORM.PRODUCT_IMAGES}
          </label>

          <div className='flex items-center gap-3'>
            <label
              htmlFor='images'
              className='cursor-pointer px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 transition duration-200 shadow-sm'
            >
              Select Images
            </label>
            <span
              id='file-chosen'
              className='text-gray-600 text-sm italic truncate max-w-xs'
            >
              No files selected
            </span>
          </div>

          <Input
            id='images'
            type='file'
            accept='image/*'
            multiple
            className='hidden'
            error={errors.images?.message}
            {...register('images', {
              required:
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.PRODUCT_IMAGES_REQUIRED,
              validate: files =>
                (files && files.length > 0) ||
                TEXTS.EDIT_PRODUCT.FORM.VALIDATION.IMAGES_INVALID
            })}
            onChange={e => {
              // NOTE: Call RHF's default onChange so watch() works
              register('images').onChange(e);

              const fileList = e.target.files;
              const fileNames = fileList.length
                ? Array.from(fileList)
                    .map(f => f.name)
                    .join(', ')
                : 'No files selected';
              document.getElementById('file-chosen').textContent = fileNames;
            }}
          />

          {/* Display Uploaded Images */}
          <div className='flex gap-4 mt-4 flex-wrap'>
            {imagesList &&
              imagesList.length > 0 &&
              Array.from(imagesList).map((file, idx) => (
                <div
                  key={idx}
                  className='w-20 h-20 border shadow-md border-gray-300 rounded-md overflow-hidden'
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className='object-cover w-full h-full'
                  />
                </div>
              ))}
          </div>
        </div>

        <MyButton
          className='w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors'
          type='submit'
        >
          Update Product
        </MyButton>
      </form>
    </div>
  );
};

export default EditProduct;
