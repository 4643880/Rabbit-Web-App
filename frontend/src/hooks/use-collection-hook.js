import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import {
  selectProductError,
  selectProductLoading
} from '../features/products/products-selectors';
import { fetchProducts } from '../features/products/products-thunk';

const useCollectionHook = () => {
  const sideBarRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  const { collection } = useParams();
  const [searchParms] = useSearchParams();
  const dispatch = useDispatch();
  const loading = useSelector(selectProductLoading);
  const error = useSelector(selectProductError);

  /* 
  // URL search params ko object me convert karta hai
  // Example:
  // searchParams = ?category=shoes&color=black&size=42
  // [...searchParams] => [['category','shoes'], ['color','black'], ['size','42']]
  // Object.fromEntries(...) => { category: 'shoes', color: 'black', size: '42' }

  const queryParams = Object.fromEntries([...(searchParms)]);
  */
  const queryParams = Object.fromEntries([...searchParms]);

  useEffect(() => {
    dispatch(fetchProducts({ collection, ...queryParams }));
  }, [dispatch, collection, JSON.stringify(queryParams)]);

  const toggleSidebar = () => {
    // if(!isSideBarOpen){
    //   setIsSideBarOpen(true);
    // }
    setIsSideBarOpen(prev => !prev);
  };

  const handleClickOutside = getEvent => {
    // Close SideBar if Clicked Outside
    if (
      sideBarRef.current &&
      !sideBarRef.current.contains(getEvent.target) &&
      mobileButtonRef.current &&
      !mobileButtonRef.current.contains(getEvent.target)
    ) {
      setIsSideBarOpen(false);
    }
  };

  useEffect(() => {
    // Event Listner For Outside Click
    document.addEventListener('mousedown', event => {
      // On Which div i am clicking check that is this part of my sidebar
      // console.log(event.target);
      handleClickOutside(event);
    });

    return () => {
      document.removeEventListener('mousedown', event => {
        handleClickOutside(event);
      });
    };
  });

  return {
    isSideBarOpen,
    toggleSidebar,
    sideBarRef,
    mobileButtonRef,
    loading,
    error
  };
};

export default useCollectionHook;
