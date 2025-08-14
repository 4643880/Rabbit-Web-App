import useFilterSidebarHook from '../../hooks/use-filter-sidebar-hook';
import { TEXTS } from '../../constants/texts';
import {
  BRAND_OPTIONS,
  CATEGORY_OPTIONS,
  COLOR_OPTIONS,
  GENDER_OPTIONS,
  MATERIAL_OPTIONS,
  SIZE_OPTIONS
} from '../../constants/filters';

const FilterSideBar = () => {
  const { filters, priceRange, handleFilterChange, handlePriceChange } =
    useFilterSidebarHook();

  return (
    <div className={`p-4`}>
      <div className='text-xl font-medium text-gray-800 mb-4'>
        {TEXTS.FILTER_SIDEBAR.TITLE}
      </div>
      {/* Category Filter */}
      <div className='mb-6 '>
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.CATEGORY}
        </p>
        {CATEGORY_OPTIONS.map((category, idx) => (
          <div key={idx} className='flex items-center mb-'>
            <input
              type='radio'
              name='category'
              value={category}
              checked={filters.category == category}
              onChange={handleFilterChange}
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
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.GENDER}
        </p>
        {GENDER_OPTIONS.map((gender, idx) => (
          <div key={idx} className='flex items-center mb-'>
            <input
              type='radio'
              name='gender'
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'
              id={gender}
            />
            <label htmlFor={gender} className='text-gray-700'>
              {gender}
            </label>
          </div>
        ))}
      </div>

      {/* Color Filter */}
      <div className='mb-6 '>
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.COLOR}
        </p>
        <div className='flex flex-wrap gap-2'>
          {COLOR_OPTIONS.map(color => (
            <button
              key={color}
              name='color'
              value={color}
              onClick={handleFilterChange}
              className={`w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105 ${filters.color === color ? 'ring-2 ring-blue-500' : ''}`}
              style={{ backgroundColor: color.toLowerCase() }}
            ></button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className='mb-6'>
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.SIZE}
        </p>
        {SIZE_OPTIONS.map(size => (
          <div key={size} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='size'
              id={size}
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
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
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.MATERIAL}
        </p>
        {MATERIAL_OPTIONS.map(material => (
          <div key={material} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='material'
              id={material}
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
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
        <p className='block text-gray-600 font-medium mb-2'>
          {TEXTS.FILTER_SIDEBAR.BRAND}
        </p>
        {BRAND_OPTIONS.map(brand => (
          <div key={brand} className='flex item-center mb-1'>
            <input
              type='checkbox'
              name='brand'
              id={brand}
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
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
          {TEXTS.FILTER_SIDEBAR.PRICE_RANGE}
        </label>
        <input
          type='range'
          name='priceRange'
          value={priceRange[1]}
          onChange={handlePriceChange}
          min={0}
          max={100}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer'
        />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>{TEXTS.FILTER_SIDEBAR.PRICE_MIN}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSideBar;
