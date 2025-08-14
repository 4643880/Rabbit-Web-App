// import React, { useState } from 'react';
import { TEXTS } from '../../constants/texts';
const EditProduct = () => {
  // const { productData, setProductData } = useState({
  //   name: '',
  //   description: '',
  //   price: 0,
  //   countInStock: 0,
  //   sku: '',
  //   category: '',
  //   brand: '',
  //   sizes: [],
  //   colors: [],
  //   collections: '',
  //   material: '',
  //   gender: '',
  //   images: [
  //     { url: 'https://picsum.photos/500/500?random=1', altText: '' },
  //     { url: 'https://picsum.photos/500/500?random=2', altText: '' }
  //   ]
  // });

  return (
    <div className='max-w-5xl mx-auto p-6 shadow-md rounded-md'>
      <h2 className='text-3xl font-bold mb-6'>{TEXTS.PAGES.EDIT_PRODUCT}</h2>
    </div>
  );
};

export default EditProduct;
