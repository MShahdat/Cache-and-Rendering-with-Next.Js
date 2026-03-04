import { getData } from '@/lib/getData';
import React from 'react';

const ProductCount = async () => {

  const products = await getData('http://localhost:8000/products', 'ProductCount Component', {
    cache: 'force-cache',
  })

  // console.log(products)

  return (
    <div className='max-w-7xl pt-8'>
      <p>{products.length} products</p>
    </div>
  );
};

export default ProductCount;