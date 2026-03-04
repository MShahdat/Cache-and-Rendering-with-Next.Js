import React from 'react';
import { getData } from '@/lib/getData';


const TotPrice = async () => {
    const products = await getData('http://localhost:8000/products', 'TotPrice Component', {
      cache: 'force-cache',
    })
  
    const price = products.reduce((tot, pro) => tot + pro.price, 0)

  
  return (
    <div className='max-w-7xl mt-8'>
      <p>total price  ${price}</p>
    </div>
  );
};

export default TotPrice;