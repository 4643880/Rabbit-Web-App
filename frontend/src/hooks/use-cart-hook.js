import React from 'react';
import { useEffect } from 'react';
import {
  fetchCartItemsListById,
  removeItemFromCart,
  updateQuantity
} from '../features/cart/cart-thunk';
import { useSelector } from 'react-redux';
import { selectGuestId, selectUser } from '../features/auth/auth-selectors';
import { STORAGE_KEYS } from '../core/storage-keys';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import {
  removeItemLocal,
  setCart,
  updateQuantityLocal
} from '../features/cart/cart-slice';
import { loadCartFromLocalStorage } from '../features/cart/cart-utils';

const useCartHook = () => {
  const dispatch = useDispatch();

  const user = useSelector(selectUser);
  const guestId = useSelector(selectGuestId);

  const userId = user?._id;

  useEffect(() => {
    if (!userId && !guestId) return;

    if (!user) {
      dispatch(setCart(loadCartFromLocalStorage(STORAGE_KEYS.CART)));
    } else {
      dispatch(
        fetchCartItemsListById({
          userId,
          guestId
        })
      )
        .unwrap()
        .catch(error => {
          if (
            typeof error === 'string' &&
            error.toLowerCase().includes('could not find')
          ) {
            return;
          }

          toast.error(error || 'Failed to load cart');
        });
    }
  }, [dispatch, userId, guestId, user]);

  const handleUpdateQuantity = async ({ productId, quantity, color, size }) => {
    // Prevent negative or zero quantity
    if (quantity < 1) {
      toast.error('Quantity cannot be less than 1');
      return;
    }

    try {
      // Guest User -> Local Redux
      if (!user) {
        dispatch(
          updateQuantityLocal({
            productId,
            color,
            size,
            quantity
          })
        );
      }

      // Logged In User -> Backend API
      else {
        await dispatch(
          updateQuantity({
            productId,
            quantity,
            color,
            size,
            guestId,
            userId
          })
        ).unwrap();
      }
    } catch (error) {
      toast.error(error.message || 'Could not update quantity');
    }
  };

  const handleDeleteFromCart = async ({ productId, color, size }, item) => {
    if (!userId && !guestId) return;

    try {
      if (!user) {
        // Agar logged in hai to Backend API wala thunk
        dispatch(removeItemLocal(item));
      } else {
        // Agar guest hai to Local Reducer
        await dispatch(
          removeItemFromCart({
            productId,
            color,
            size,
            guestId,
            userId
          })
        ).unwrap();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to remove item');
    }
  };

  return { handleDeleteFromCart, handleUpdateQuantity };
};

export default useCartHook;
