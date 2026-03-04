import { getData } from '@/lib/getData';
import React from 'react';


const revalidateTime = 10;

const page = async () => {

  const data = await getData('http://localhost:5000/products', 'Time-based', {
    next: {
      revalidate: revalidateTime,
    }
  })

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
       <h1 className='text-3xl font-bold'>Data Cache - Time based revalidation demo</h1>
      <p className='mt-2'>The page is statically rendered in <span className='text-blue-500'>build time but supporst time based revalidation (ISR)</span></p>

      <div className='flex items-center gap-4 mt-8'>
        {data.map((item) => (
          <div key={item.id} className='px-8 py-4 bg-gray-600 rounded-lg'>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;