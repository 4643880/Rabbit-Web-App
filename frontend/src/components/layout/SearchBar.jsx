import React from 'react';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { Input } from '../index';
import { HiMiniXMark } from 'react-icons/hi2';
import useSearchBarHook from '../../hooks/use-searchbar-hook';

const SearchBar = () => {
  const { searchTerm, setSearchTerm, isOpen, openCloseSearchBar, searchFunc } =
    useSearchBarHook();

  return (
    <div
      className={`${isOpen ? 'flex bg-white absolute top-0 left-0 h-24 w-full' : 'w-auto'}`}
    >
      {isOpen ? (
        <form
          onSubmit={searchFunc}
          className='relative flex items-center justify-center space-x-4 flex-grow'
        >
          <div className='w-1/2 relative h-auto flex items-center'>
            <Input
              placeholder={'Search'}
              value={searchTerm}
              backgroundColor={'bg-gray-100'}
              className={'h-full pr-9'}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <button type='submit' className=''>
              <HiMagnifyingGlass className='absolute top-1/2 right-2 tranform -translate-y-1/2 text-gray-700 size-6 hover:text-black ' />
            </button>
          </div>
          <button className='' onClick={openCloseSearchBar}>
            <HiMiniXMark className='absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-700 size-8 hover:text-black ' />
          </button>
        </form>
      ) : (
        <button className='' onClick={openCloseSearchBar}>
          <HiMagnifyingGlass className='text-gray-700 size-6 hover:text-black ' />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
