import React, { useState } from 'react';

const useNavbarController = () => {
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);

  const toggleNavDrawer = () => {
    if (isOpenDrawer) {
      setIsOpenDrawer(prev => !prev);
    }

    setIsNavDrawerOpen(prev => !prev);
  };

  const toggleCartDrawer = () => {
    if (isNavDrawerOpen) {
      setIsNavDrawerOpen(prev => !prev);
    }

    setIsOpenDrawer(prev => !prev);
  };

  const navLinks = [
    { name: 'Men', slug: '/collections/all' },
    { name: 'Women', slug: '#' },
    { name: 'Top Wear', slug: '#' },
    { name: 'Bottom Wear', slug: '#' }
  ];

  return {
    isOpenDrawer,
    isNavDrawerOpen,
    toggleCartDrawer,
    toggleNavDrawer,
    navLinks
  };
};

export default useNavbarController;
