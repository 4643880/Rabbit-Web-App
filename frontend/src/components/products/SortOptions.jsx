import useFilterSidebarHook from '../../hooks/use-filter-sidebar-hook';
import React from 'react';

const SortOptions = () => {
  const { handleSortChange, searchParams } = useFilterSidebarHook();

  return (
    <div className='mb-4 flex items-center justify-end'>
      <select
        name=''
        id='sort'
        value={searchParams.get('sortBy') || ''} // if url refreshes default value will get from url
        className='border p-2 rounded-md focus:outline-none'
        onChange={handleSortChange}
      >
        <option value='default'>Default</option>
        <option value='priceAsc'>Price: Low to High</option>
        <option value='priceDesc'>Price: High to Low</option>
        <option value='popularity'>Popularity</option>
      </select>
    </div>
  );
};

export default SortOptions;
