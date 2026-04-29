import { IoMdClose, IoMdRocket } from 'react-icons/io';
import { CartContent, MyButton } from '../index';
import { ROUTES } from '../../routes/routes';
import { TEXTS } from '../../constants/texts';
import useCheckoutHook from '../../hooks/use-checkout-hook';
import { useSelector } from 'react-redux';
import { selectCartProductsList } from '../../features/cart/cart-selectors';

const CartDrawer = ({ isOpenDrawer, toggleCartDrawerFunc }) => {
  const { handleCheckout } = useCheckoutHook(toggleCartDrawerFunc);
  const cartProducts = useSelector(selectCartProductsList);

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
          bgColor={cartProducts.length === 0 ? 'bg-gray-400' : 'bg-black'}
          textColor={cartProducts.length === 0 ? 'text-gray-700' : 'text-white'}
          className={`py-3 rounded-lg font-semibold transition duration-300 w-full ${
            cartProducts.length === 0
              ? 'cursor-not-allowed'
              : 'hover:bg-gray-800'
          }`}
          onClick={handleCheckout}
          disabled={cartProducts.length === 0}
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
