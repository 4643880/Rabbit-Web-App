import { IoMdClose, IoMdRocket } from 'react-icons/io';
import { MyButton } from '../index';

const CartDrawer = ({ isOpenDrawer, toggleCartDrawerFunc }) => {
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-1/4 shadow-lg h-full bg-white transform transition-transform duration-300 flex flex-col z-50 ${isOpenDrawer ? 'translate-x-0' : 'translate-x-full'}`}
    >
      {/* Close Button */}

      <div className='flex justify-end p-4'>
        <button onClick={toggleCartDrawerFunc}>
          <IoMdClose className='size-6 text-gray-600' />
        </button>
      </div>

      {/* Cart Content with Scrollable Area */}
      <div className='flex-grow p-4 overflow-y-auto'>
        <h1 className='text-xl font-semibold mb-4'>Your Cart</h1>
        {/* Cart Content Will Display Here as List View */}
        <h1 className='h-96 w-4 bg-amber-500 m-6'>testing 1</h1>
        <h1 className='h-96 w-4 bg-amber-500 m-6'>testing 2</h1>
        <h1 className='h-96 w-4 bg-amber-500 m-6'>testing</h1>
      </div>

      {/* Checkout Button */}
      <div className='p-4 sticky bottom-0 bg-white shadow-2xl z-10'>
        <MyButton
          bgColor={'bg-black'}
          textColor='text-white'
          className='py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-300 w-full'
        />
        <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>
          Shipping, Taxes, and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
