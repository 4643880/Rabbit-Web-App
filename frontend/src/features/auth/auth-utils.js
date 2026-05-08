import { STORAGE_KEYS } from '../../core/storage-keys';
import { getItem, setItem } from '../../utils/storage';

export const getOrCreateGuestId = () => {
  let guestId = getItem(STORAGE_KEYS.GUEST_ID);

  if (!guestId) {
    guestId = `guest_${Date.now()}`;
    setItem(STORAGE_KEYS.GUEST_ID, guestId);
  }

  return guestId;
};
