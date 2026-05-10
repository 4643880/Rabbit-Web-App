import React from 'react';
import { RiDeleteBin3Line } from 'react-icons/ri';
import { TEXTS } from '../../constants/texts';
import useCartHook from '../../hooks/use-cart-hook';
import { useSelector } from 'react-redux';
import { selectCartProductsList } from '../../features/cart/cart-selectors';

const CartContent = () => {
  const { handleDeleteFromCart, handleUpdateQuantity } = useCartHook();
  const cartProducts = useSelector(selectCartProductsList);

  return (
    <>
      {cartProducts?.map((item, idx) => {
        return (
          <div
            key={idx}
            className='flex items-start justify-between py-4 border-b'
          >
            <div className='flex items-start justify-between w-full'>
              <img
                className='w-20 h-24 mr-4 rounded-lg'
                src={item?.image}
                alt={item.name}
              />
              <div className='flex-grow'>
                <h3 className=''>{item.name}</h3>
                <p className='text-sm text-gray-500 truncate w-40'>
                  {TEXTS.CART.LABELS.SIZE}: {item?.size} |{' '}
                  {TEXTS.CART.LABELS.COLOR}: {item?.color}
                </p>
                <div className='flex items-center mt-2 '>
                  <button
                    className='border rounded px-2 py-1 text-xl font-medium'
                    onClick={() => {
                      handleUpdateQuantity({
                        productId: item.productId,
                        quantity: -1,
                        color: item.color,
                        size: item.size
                      });
                    }}
                  >
                    {TEXTS.CART.LABELS.QUANTITY_DECREASE}
                  </button>
                  <span className='mx-4'>{item?.quantity}</span>
                  <button
                    className='border rounded px-2 py-1 text-xl font-medium'
                    onClick={() => {
                      handleUpdateQuantity({
                        productId: item.productId,
                        quantity: +1,
                        color: item.color,
                        size: item.size
                      });
                    }}
                  >
                    {TEXTS.CART.LABELS.QUANTITY_INCREASE}
                  </button>
                </div>
              </div>
              <div className=''>
                <p className=''>
                  {item?.price?.toLocaleString('ur-PK', {
                    style: 'currency',
                    currency: 'PKR'
                  })}
                </p>
                <button
                  aria-label={TEXTS.CART.BUTTONS.REMOVE_ITEM}
                  onClick={() => {
                    handleDeleteFromCart(
                      {
                        productId: item.productId,
                        color: item.color,
                        size: item.size,
                        quantity: item.quantity
                      },
                      item
                    );
                  }}
                >
                  <RiDeleteBin3Line className='h-6 w-6 mt-2 text-red-600' />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default CartContent;
