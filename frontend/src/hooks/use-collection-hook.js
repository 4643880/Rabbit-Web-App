import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { newArrivalsList } from '../data/new-arrivals-list';

const useCollectionHook = () => {
  const [products, setProducts] = useState([]);
  const sideBarRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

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

  useEffect(() => {
    setTimeout(() => {
      setProducts(newArrivalsList);
    }, 1000);
  });

  return {
    products,
    isSideBarOpen,
    toggleSidebar,
    sideBarRef,
    mobileButtonRef
  };
};

export default useCollectionHook;
