import { getData } from '@/lib/getData';
import { revalidateTag } from 'next/cache';
import React from 'react';

const page = async ({params}) => {
  const idd = (await params);
  console.log((idd));
  const id = idd.id;
  console.log(id) 

  const products = await getData('http://localhost:5000/products', 'Dynamic-page', {
    cache: 'force-cache',
    next: {
      tags: ['products']
    }
  })


  const product = await getData(`http://localhost:5000/products/${id}`, 'Dynamic-page', {
    cache: 'force-cache',
  })

  const otherProducts = products.filter((pro) => pro.id !== id)


  async function onRevalidateTag() {
    'use server';
    const tag = 'products';
    console.log(`attempting to revalidate tag: '${tag}'`);
    revalidateTag(tag);
    console.log(`revalidate tag action ('${tag}') called.`);
  }



  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold'>Data Cache - Dynamic page</h1>
      <p className='mt-2'>This page is dynamically rendered in <span>run time but uses Data cache</span></p>
      <div className='mt-4 w-2xl bg-zinc-800 py-8 text-center'>
        <p className=''>{product.title} <span className='px-4'>${product.price}</span></p>
      </div>
      <p className='mt-8'>Other products</p>
      <div className='mt-4 flex items-center gap-8'>
        {
          otherProducts.map((item) => (
            <div key={item.id} className='p-8 bg-zinc-800 rounded'>
              {item.title}
            </div>
          ))
        }
      </div>
      <form action={onRevalidateTag} className='mt-16 max-w-2xl bg-red-000 text-right'>
          <button className='px-4 py-1 bg-zinc-900 rounded'>
            Revalidate
          </button>
      </form>
    </div>
  );
};

export default page;