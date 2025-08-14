import { TEXTS } from '../../constants/texts';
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
        <option value='default'>{TEXTS.SORT_OPTIONS.DEFAULT}</option>
        <option value='priceAsc'>{TEXTS.SORT_OPTIONS.PRICE_ASC}</option>
        <option value='priceDesc'>{TEXTS.SORT_OPTIONS.PRICE_DESC}</option>
        <option value='popularity'>{TEXTS.SORT_OPTIONS.POPULARITY}</option>
      </select>
    </div>
  );
};

export default SortOptions;
