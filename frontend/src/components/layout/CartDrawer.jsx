import { IoMdClose, IoMdRocket } from 'react-icons/io';
import { CartContent, MyButton } from '../index';
import { useNavigate } from 'react-router';
import { ROUTES } from '../../routes/routes';
import { TEXTS } from '../../constants/texts';

const CartDrawer = ({ isOpenDrawer, toggleCartDrawerFunc }) => {
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(ROUTES.USER.CHECKOUT);
    toggleCartDrawerFunc();
  };
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[23rem] shadow-lg h-full bg-white transform transition-transform duration-300 flex flex-col z-50 ${isOpenDrawer ? 'translate-x-0' : 'translate-x-full'}`}
    >
      {/* Close Button */}

      <div className='flex justify-end p-4'>
        <button onClick={toggleCartDrawerFunc}>
          <IoMdClose className='size-6 text-gray-600' />
        </button>
      </div>

      {/* Cart Content with Scrollable Area */}
      <div className='flex-grow p-4 overflow-y-auto'>
        <h1 className='text-xl font-semibold mb-4'>
          {TEXTS.CART_DRAWER.TITLE}
        </h1>
        {/* Cart Content Will Display Here as List View */}
        <CartContent />
      </div>

      {/* Checkout Button */}
      <div className='p-4 sticky bottom-0 bg-white shadow-2xl z-10'>
        <MyButton
          bgColor={'bg-black'}
          textColor='text-white'
          className='py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-300 w-full'
          onClick={handleCheckout}
        >
          {TEXTS.CART_DRAWER.CHECKOUT_BUTTON}
        </MyButton>
        <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>
          {TEXTS.CART_DRAWER.CHECKOUT_NOTE}
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
