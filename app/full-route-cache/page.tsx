import { getData } from '@/lib/getData';
import { cookies, headers } from 'next/headers';
import Link from 'next/link';
import React from 'react';


// export const dynamic = 'force-dynamic';


const page = async () => {

  // const cookieData = cookies();
  // const headersData = headers();

  const products = await getData('http://localhost:5000/products', 'Static Page')

  // console.log(products)


  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <div className=''>
        <h1 className='text-3xl font-semibold'>Full Route Cache - Static page</h1>
        <p className='mt-2'> This page is statically rendered in{" "}
                <span className="text-blue-400">build time</span>. 3 components</p>
      </div>
      

      <div className='flex items-center gap-4 mt-8'>
        {products.map((item) => (
          <Link href={`/data-cache/${item.id}`} key={item.id} className='px-8 py-4 bg-gray-600 rounded-lg'>
            <p>{item.title}</p>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default page;