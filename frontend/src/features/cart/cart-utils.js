import { CATEGORY_OPTIONS } from '../../constants/filters';
import { STORAGE_KEYS } from '../../core/storage-keys';
import { getItem, setItem } from '../../utils/storage';

const calculateCartTotals = items => {
  const totalItems = items?.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const totalPrice = items?.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return {
    totalItems,
    totalPrice: Number(totalPrice?.toFixed(2))
  };
};

const loadCartFromLocalStorage = () => {
  try {
    const cart = getItem(STORAGE_KEYS.CART);

    if (!cart) {
      return {
        status: 'success',
        statusCode: 200,
        success: true,
        message: 'Cart loaded from local storage',
        data: {
          items: [],
          totalItems: 0,
          totalPrice: 0
        }
      };
    }

    return cart;
  } catch (error) {
    return {
      status: 'success',
      statusCode: 200,
      success: true,
      message: 'Cart loaded from local storage',
      data: {
        items: [],
        totalItems: 0,
        totalPrice: 0
      }
    };
  }
};

const saveCartToLocalStorage = cartItemsList => {
  setItem(STORAGE_KEYS.CART, cartItemsList);
};

export {
  loadCartFromLocalStorage,
  saveCartToLocalStorage,
  calculateCartTotals
};
