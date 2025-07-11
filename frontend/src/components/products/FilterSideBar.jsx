import {
  BRAND_OPTIONS,
  CATEGORY_OPTIONS,
  COLOR_OPTIONS,
  GENDER_OPTIONS,
  MATERIAL_OPTIONS,
  SIZE_OPTIONS
} from '../../constants/filters';
import React, { useState } from 'react';
// import { useSearchParams } from 'react-router';

const FilterSideBar = () => {
  // const [searchParams, setSearchParams] = useSearchParams();
  // const [filters, setFilters] = useState({
  //   category: '',
  //   gender: '',
  //   color: '',
  //   size: [],
  //   material: [],
  //   brand: [],
  //   minPrice: 0,
  //   maxPrice: 100
  // });
  const [priceRange] = useState([0, 100]);

  // useEffect(() => {
  //   const getParams = Object.fromEntries([...searchParams]);

  //   setFilters({
  //     category: getParams.category || '',
  //     gender: getParams.gender || '',
  //     color: getParams.color || '',
  //     size: getParams.size ? getParams.split(',') : [],
  //     material: getParams.material ? getParams.split(',') : [],
  //     brand: getParams.brand ? getParams.split(',') : [],
  //     minPrice: getParams.minPrice || 0,
  //     maxPrice: getParams.maxPrice || 100
  //   });

  //   setPriceRange([0, getParams.maxPrice || 100]);
  // }, [searchParams]);

  return (
    <div className={`p-4`}>
      <div className='text-xl font-medium text-gray-800 mb-4'>Filter</div>
      {/* Category Filter */}
      <div className='mb-6 '>
        <p className='block text-gray-600 font-medium mb-2'>Category</p>
        {CATEGORY_OPTIONS.map((category, idx) => (
          <div key={idx} className='flex items-center mb-'>
            <input
              type='radio'
              name='category'
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
              id={category}
            />
            <label htmlFor={category} className='text-gray-700'>
              {category}
            </label>
          </div>
        ))}
      </div>

      {/* Gender Filter */}
      <div className='mb-6'>
        <p className='block text-gray-600 font-medium mb-2'>Gender</p>
        {GENDER_OPTIONS.map((category, idx) => (
          <div key={idx} className='flex items-center mb-'>
            <input
              type='radio'
              name='category'
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
              id={category}
            />
            <label htmlFor={category} className='text-gray-700'>
              {category}
            </label>
          </div>
        ))}
      </div>

      {/* Color Filter */}
      <div className='mb-6 '>
        <p className='block text-gray-600 font-medium mb-2'>Color</p>
        <div className='flex flex-wrap gap-2'>
          {COLOR_OPTIONS.map(color => (
            <button
              key={color}
              name='color'
              className='w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105'
              style={{ backgroundColor: color.toLowerCase() }}
            ></button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className='mb-6'>
        <p className='block text-gray-600 font-medium mb-2'>Size</p>
        {SIZE_OPTIONS.map(size => (
          <div key={size} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='size'
              id={size}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <label htmlFor={size} className='text-gray-700'>
              {size}
            </label>
          </div>
        ))}
      </div>

      {/* Material Filter */}
      <div className='mb-6'>
        <p className='block text-gray-600 font-medium mb-2'>Material</p>
        {MATERIAL_OPTIONS.map(material => (
          <div key={material} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='material'
              id={material}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <label htmlFor={material} className='text-gray-700'>
              {material}
            </label>
          </div>
        ))}
      </div>

      {/* Brand Filter */}
      <div className='mb-6'>
        <p className='block text-gray-600 font-medium mb-2'>Brand</p>
        {BRAND_OPTIONS.map(brand => (
          <div key={brand} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='brand'
              id={brand}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
            />
            <label htmlFor={brand} className='text-gray-700'>
              {brand}
            </label>
          </div>
        ))}
      </div>

      {/* Price Range Slider */}
      <div className='mb-8'>
        <label htmlFor='' className='block text-gray-600 font-medium mb-2'>
          Price Range
        </label>
        <input
          type='range'
          name='priceRange'
          min={0}
          max={100}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer'
        />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSideBar;
