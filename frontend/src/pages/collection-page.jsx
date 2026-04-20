import { FaFilter } from 'react-icons/fa';
import { FilterSideBar, ProductGrid, SortOptions } from '../components';
import useCollectionHook from '../hooks/use-collection-hook';
import { TEXTS } from '../constants/texts';
import { useSelector } from 'react-redux';
import { selectProductList } from '../features/products/products-selectors';

const CollectionPage = () => {
  const {
    isSideBarOpen,
    toggleSidebar,
    sideBarRef,
    mobileButtonRef,
    error,
    loading
  } = useCollectionHook();

  const products = useSelector(selectProductList);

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
        <h2 className='text-2xl uppercase mb-4'>
          {TEXTS.COLLECTION_PAGE.TITLE}
        </h2>
        {/* Sort Options */}
        <SortOptions />
        <ProductGrid loading={loading} error={error} productsList={products} />
      </div>
    </div>
  );
};

export default CollectionPage;
