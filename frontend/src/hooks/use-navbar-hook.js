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
    {
      name: 'Men',
      filters: { gender: 'Men' }
    },
    {
      name: 'Women',
      filters: { gender: 'Women' }
    },
    {
      name: 'Top Wear',
      filters: { category: 'Top Wear' }
    },
    {
      name: 'Bottom Wear',
      filters: { category: 'Bottom Wear' }
    }
  ];

  const buildUrl = filters => {
    const params = new URLSearchParams(filters).toString();
    return `/collections/all?${params}`;
  };

  return {
    isOpenDrawer,
    isNavDrawerOpen,
    toggleCartDrawer,
    toggleNavDrawer,
    navLinks,
    buildUrl
  };
};

export default useNavbarController;
