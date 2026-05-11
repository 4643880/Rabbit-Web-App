import { Link } from 'react-router';
import { HiOutlineUser } from 'react-icons/hi';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { HiBars3BottomRight } from 'react-icons/hi2';
import { CartDrawer, MobileNavDrawer, SearchBar } from '../index';
import useNavbarController from '../../hooks/use-navbar-hook';
import { TEXTS } from '../../constants/texts';
import { useSelector } from 'react-redux';
import { selectCartProductsList } from '../../features/cart/cart-selectors';
import { ROUTES } from '../../routes/routes';
import { selectUser } from '../../features/auth/auth-selectors';

const Navbar = () => {
  const {
    navLinks,
    isOpenDrawer,
    isNavDrawerOpen,
    toggleCartDrawer,
    toggleNavDrawer,
    buildUrl
  } = useNavbarController();

  const user = useSelector(selectUser);
  const productsList = useSelector(selectCartProductsList);
  const cartItemsQuantity =
    productsList?.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <>
      <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
        {/* Left -> Logo */}
        <div>
          <Link to='/' className='text-2xl font-medium'>
            {TEXTS.BRAND_NAME}
          </Link>
        </div>

        {/* Center -> Navigation Links */}
        <div className='hidden md:flex space-x-6'>
          {navLinks.map((eachLink, idx) => (
            <Link
              key={idx}
              to={buildUrl(eachLink.filters)}
              className='text-gray-700 hover:text-black text-sm font-medium uppercase'
            >
              {eachLink.name}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className='flex justify-center items-center space-x-4'>
          {user && user.role === 'admin' && (
            <Link to={ROUTES.ADMIN.DASHBOARD}>
              <span className='block bg-black px-2 rounded text-sm text-white py-0.5'>
                {TEXTS.NAV.ADMIN}
              </span>
            </Link>
          )}
          <Link to='/profile'>
            <HiOutlineUser className='text-gray-700 size-6 hover:text-black' />
          </Link>
          <button
            className='relative hover:text-black'
            onClick={toggleCartDrawer}
          >
            <HiOutlineShoppingBag className='text-gray-700 size-6 hover:text-black' />
            <span className='absolute left-4 -top-1 bg-rabbit-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center px-2 py-2'>
              {cartItemsQuantity || 0}
            </span>
          </button>

          {/* Search Icon */}
          <SearchBar />

          <button onClick={toggleNavDrawer} className='laptop:hidden'>
            <HiBars3BottomRight className='text-gray-700 size-6 hover:text-black' />
          </button>
        </div>
      </nav>

      {/* Drawers */}
      <CartDrawer
        isOpenDrawer={isOpenDrawer}
        toggleCartDrawerFunc={toggleCartDrawer}
      />
      <MobileNavDrawer
        toggleNavDrawer={toggleNavDrawer}
        isNavDrawerOpen={isNavDrawerOpen}
      />
    </>
  );
};

export default Navbar;
