import { CATEGORY_OPTIONS } from '../../constants/filters';
import { STORAGE_KEYS } from '../../core/storage-keys';
import { getItem, setItem } from '../../utils/storage';

const loadCartFromLocalStorage = () => {
  const storedCartItems = getItem(STORAGE_KEYS.CART);

  return storedCartItems ? JSON.parse(storedCartItems) : { products: [] };
};

const saveCartToLocalStorage = cartItemsList => {
  setItem(STORAGE_KEYS.CART, JSON.stringify(cartItemsList));
};

export { loadCartFromLocalStorage, saveCartToLocalStorage };
