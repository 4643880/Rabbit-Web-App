import { FaFilter } from 'react-icons/fa';
import { newArrivalsList } from '../data/new-arrivals-list';
import React, { useEffect, useRef, useState } from 'react';
import { FilterSideBar, ProductGrid, SortOptions } from '../components';

const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const sideBarRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  const toggleSidebar = () => {
    // if(!isSideBarOpen){
    //   setIsSideBarOpen(true);
    // }
    setIsSideBarOpen(prev => !prev);
  };

  const handleClickOutside = getEvent => {
    // Close SideBar if Clicked Outside
    if (
      sideBarRef.current &&
      !sideBarRef.current.contains(getEvent.target) &&
      mobileButtonRef.current &&
      !mobileButtonRef.current.contains(getEvent.target)
    ) {
      setIsSideBarOpen(false);
    }
  };

  useEffect(() => {
    // Event Listner For Outside Click
    document.addEventListener('mousedown', event => {
      // On Which div i am clicking check that is this part of my sidebar
      // console.log(event.target);
      handleClickOutside(event);
    });

    return () => {
      document.removeEventListener('mousedown', event => {
        handleClickOutside(event);
      });
    };
  });

  useEffect(() => {
    setTimeout(() => {
      setProducts(newArrivalsList);
    }, 1000);
  });

  return (
    <div className='flex flex-col lg:flex-row'>
      {/* Mobile Filter Button */}
      <button
        ref={mobileButtonRef}
        onClick={toggleSidebar}
        className='lg:hidden border p-2 flex justify-center items-center'
      >
        <FaFilter className='mr-2' />
      </button>
      {/* Filter Sidebar */}
      <div
        ref={sideBarRef}
        className={`${isSideBarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 z-50 left-0 w-72 bg-white overflow-y-auto transition-all duration-300 lg:static lg:translate-x-0`}
      >
        <FilterSideBar />
      </div>
      <div className='flex-grow p-4'>
        <h2 className='text-2xl uppercase mb-4'>All Collection</h2>
        {/* Sort Options */}
        <SortOptions />
        <ProductGrid getSimilarProducts={products} />
      </div>
    </div>
  );
};

export default CollectionPage;
