import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { setFilters } from '../features/products/products-slice';
import { fetchProducts } from '../features/products/products-thunk';
import { ROUTES } from '../routes/routes';

const useSearchBarHook = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openCloseSearchBar = () => {
    setSearchTerm('');
    setIsOpen(prev => !prev);
  };

  const searchFunc = e => {
    e.preventDefault();
    console.log(searchTerm);

    const query = (searchTerm || '').toString().trim();

    dispatch(setFilters({ search: query }));
    dispatch(fetchProducts({ search: query }));
    navigate(ROUTES.USER.COLLECTIONS.FILTER({ search: query }));

    setSearchTerm('');
    setIsOpen(false);
  };

  return {
    searchTerm,
    setSearchTerm,
    isOpen,
    openCloseSearchBar,
    searchFunc
  };
};

export default useSearchBarHook;
