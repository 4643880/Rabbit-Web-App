
import React from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../features/auth/auth-selectors';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { ROUTES } from '../routes/routes';
import { logoutUser } from '../features/auth/auth-thunk';
import { clearCart } from '../features/cart/cart-slice';
import { removeItem } from '../utils/storage';
import { STORAGE_KEYS } from '../core/storage-keys';

const useProfileHook = () => {
    const user = useSelector(selectUser);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        if(!user){
            navigate(ROUTES.AUTH.LOGIN);
        }
    }, [user, navigate])

    const handleLogout = () => {
        dispatch(logoutUser());
        dispatch(clearCart());
        removeItem(STORAGE_KEYS.TOKEN);
        removeItem(STORAGE_KEYS.CART);
        navigate(ROUTES.AUTH.LOGIN);
    }

    return {
        user,
        handleLogout
    };
}

export default useProfileHook;
