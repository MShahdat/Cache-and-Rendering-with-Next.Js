import React from 'react';
import {getData} from '@/lib/getData'
import ProductCount from '@/components/ProductCount';
import TotPrice from '@/components/TotPrice';


export async function generateMetadata() {

  const data = await getData('http://localhost:5000/products', 'generateMetadata()', {
  })

  // return {
  //   title: data.reduce((title, product) => title + (title && ', ') + product?.title, ''),
  //   description: 'Apple iPhone 16 products',
  // }

}

const page = async () => {

  const products = await getData('http://localhost:5000/products', 'page')

  // console.log(products)


  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <div className=''>
        <h1 className='text-3xl font-semibold'>Request Memoization</h1>
        <p className='mt-2'> This page is statically rendered in{" "}
                <span className="text-blue-400">build time</span>. 3 components
                below do the same fetch call and deduped. Thanks to Request
                Memoization. </p>
      </div>
      
      <ProductCount/>

      <div className='flex items-center gap-4 mt-8'>
        {products.map((item) => (
          <div key={item.id} className='px-8 py-4 bg-gray-600 rounded-lg'>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <TotPrice/>

    </div>
  );
};

export default page;