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

const useCartHook = () => {
  const dispatch = useDispatch();

  const user = useSelector(selectUser);
  const guestId = useSelector(selectGuestId);

  const userId = user?._id;

  useEffect(() => {
    if (!userId && !guestId) return;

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
  }, [dispatch, userId, guestId]);

  const handleUpdateQuantity = async ({ productId, quantity }) => {
    try {
      await dispatch(
        updateQuantity({ productId, quantity, guestId, userId })
      ).unwrap();

      await dispatch(
        fetchCartItemsListById({
          userId,
          guestId
        })
      ).unwrap();
    } catch (error) {
      toast.error(error.message || 'Could not update quantity');
    }
  };

  const handleDeleteFromCart = async ({ productId, color, size }) => {
    if (!userId && !guestId) return;

    try {
      await dispatch(
        removeItemFromCart({
          productId,
          color,
          size,
          guestId,
          userId
        })
      ).unwrap();

      // refetch AFTER delete completes
      await dispatch(
        fetchCartItemsListById({
          userId,
          guestId
        })
      ).unwrap();
    } catch (error) {
      toast.error(error.message || 'Failed to remove item');
    }
  };

  return { handleDeleteFromCart, handleUpdateQuantity };
};

export default useCartHook;
