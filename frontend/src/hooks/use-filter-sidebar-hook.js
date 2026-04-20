import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

const useFilterSidebarHook = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState([0, 100]);

  const [filters, setFilters] = useState({
    category: '',
    gender: '',
    color: '',
    minPrice: 0,
    maxPrice: 100,
    size: [],
    material: [],
    brand: []
  });

  const handleSortChange = e => {
    console.log(e.target.value);

    const sortBy = e.target.value;
    searchParams.set('sortBy', sortBy);
    setSearchParams(searchParams);
  };

  const handleFilterChange = e => {
    const { name, value, checked, type } = e.target;
    // console.log({ name, value, checked, type });

    // Create Copy of Filter that exists in state
    let newFilter = { ...filters };

    if (type === 'checkbox') {
      if (checked) {
        // Spreading old array and at the last adding new item
        newFilter[name] = [...(newFilter[name] || []), value]; // e.g xl already exists then will add xxl
      } else {
        newFilter[name] = newFilter[name].filter(item => item !== value);
      }
    } else {
      // Rest of the properties
      newFilter[name] = value;
    }

    setFilters(newFilter);
    updateUrlParams(newFilter);
    // console.log(newFilter);
  };

  const updateUrlParams = getNewFilter => {
    // console.log(getNewFilter);

    const urlParams = new URLSearchParams(); // creating new url
    Object.keys(getNewFilter).forEach(eachKey => {
      // if value of key is in the form of array
      if (
        Array.isArray(getNewFilter[eachKey]) &&
        getNewFilter[eachKey].length > 0
      ) {
        urlParams.append(eachKey, getNewFilter[eachKey].join(',')); // e.g XS, XL
      } else {
        urlParams.append(eachKey, getNewFilter[eachKey]); // adding key, value
      }
    });

    setSearchParams(urlParams);
  };

  const handlePriceChange = e => {
    let newPrice = e.target.value;
    setPriceRange([0, newPrice]);

    let newFilter = { ...filters };
    newFilter.maxPrice = newPrice;
    setFilters(newFilter);
    updateUrlParams(newFilter);
  };

  useEffect(() => {
    /* 
      // URL search params ko object me convert karta hai
      // Example:
      // searchParams = ?category=shoes&color=black&size=42
      // [...searchParams] => [['category','shoes'], ['color','black'], ['size','42']]
      // Object.fromEntries(...) => { category: 'shoes', color: 'black', size: '42' }

      const queryParams = Object.fromEntries([...(searchParms)]);
      */
    const getParams = Object.fromEntries([...searchParams]);

    setFilters({
      category: getParams.category || '',
      gender: getParams.gender || '',
      color: getParams.color || '',
      size: getParams.size ? getParams.size.split(',') : [],
      material: getParams.material ? getParams.material.split(',') : [],
      brand: getParams.brand ? getParams.brand.split(',') : [],
      minPrice: getParams.minPrice || 0,
      maxPrice: getParams.maxPrice || 100
    });

    setPriceRange([0, getParams.maxPrice || 100]);
  }, [searchParams]);

  return {
    filters,
    priceRange,
    handleFilterChange,
    handlePriceChange,
    handleSortChange,
    searchParams
  };
};

export default useFilterSidebarHook;
