import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router';
import { useNewArrivalHook } from '../../hooks/use-new-arrival-hook';
import { TEXTS } from '../../constants/texts';
import LoadingSpinner from '../common/LoadingSpinner';

const NewArrivals = () => {
  const {
    scrollRef,
    isDragging,
    handleOnMouseDown,
    handleOnMouseMove,
    handleOnMouseUpOrLeave,
    scrollFunc,
    canScrollLeft,
    canScrollRight,
    newArrivalsList
  } = useNewArrivalHook();

  return (
    <section className='py-8 px-4 lg:px-0'>
      <div className='relative container mx-auto text-center mb-10'>
        <h2 className='text-3xl font-bold mb-4'>{TEXTS.NEW_ARRIVALS.TITLE}</h2>
        <p className='text-lg text-gray-600 mb-8'>
          {TEXTS.NEW_ARRIVALS.DESCRIPTION}
        </p>

        {/* Scroll Buttons */}
        <div className='absolute right-0 bottom-[-30px] space-x-2'>
          <button
            onClick={() => scrollFunc('left')}
            disabled={!canScrollLeft}
            className={`${!canScrollLeft ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-black'} hover:shadow-lg transition-all duration-300 rounded border`}
          >
            <FiChevronLeft className='size-6 text-black' />
          </button>
          <button
            onClick={() => scrollFunc('right')}
            disabled={!canScrollRight}
            className={`${!canScrollRight ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-black'} hover:shadow-lg transition-all duration-300 rounded border`}
          >
            <FiChevronRight className='size-6 text-black' />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      {!newArrivalsList.length > 0 ? (
        <LoadingSpinner color='black' />
      ) : (
        <div
          ref={scrollRef}
          onMouseDown={handleOnMouseDown}
          onMouseMove={handleOnMouseMove}
          onMouseUp={handleOnMouseUpOrLeave}
          onMouseLeave={handleOnMouseUpOrLeave}
          className={`${isDragging ? 'cursor-grabbing' : 'cursor-grab'} custom-scroll-hide no- container mx-auto overflow-x-scroll flex space-x-6 relative px-2`}
        >
          {newArrivalsList.map((item, idx) => (
            <div
              key={idx}
              className='min-w-[100%] sm:min-w-[50%] lg:min-w-[30%] relative'
            >
              <img
                src={item.images[0].url}
                alt={item.images[0].altText}
                draggable='false'
                className='w-full h-[500px] object-cover rounded-lg'
              />
              <div className='absolute bottom-0 right-0 left-0 backdrop-blur-sm text-white p-4 rounded-b-lg'>
                <Link to={`/product/${item._id}`} className='block'>
                  <h4 className='font-medium'>{item.name}</h4>
                  <p className='mt-1'>$ {item.price}</p>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default NewArrivals;
