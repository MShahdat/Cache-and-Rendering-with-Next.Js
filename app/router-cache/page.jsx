import React from 'react';
import Link from 'next/link';


const page = () => {
  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold'>Client Side Router Cache</h1>
      <p className='mt-2'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cupiditate dolore molestiae nam animi itaque impedit voluptate praesentium ab ea magnam.</p>
      <div className='mt-16 flex items-center gap-16'>
        <Link href={'/router-cache/static-page'} className='px-4 py-1 border border-zinc-400 rounded'
        prefetch={true}
        >Go to static page</Link>
        <Link href={'/router-cache/dynamic-page'} className='px-4 py-1 border border-zinc-400 rounded'>Go to dynamic page</Link>
      </div>
    </div>
  );
};

export default page;