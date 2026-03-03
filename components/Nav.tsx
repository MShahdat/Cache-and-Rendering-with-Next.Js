'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Nav = () => {

  const nav = [
    {
      Link: 'Home', to: '/',
    },
    {
      Link: 'Request Memoization', to: '/memoization',
    },
    {
      Link: 'Data Cache', to: '/data-cache',
    },
    {
      Link: 'Full Route Cache', to: '/full-route-cache',
    },
    {
      Link: 'Router Cache', to: '/router-cache',
    }
  ]

  const pathname = usePathname()


  return (
    <div className='max-w-7xl mx-auto px-4 py-4'>
      <div className='flex items-center gap-8'>
        {
          nav.map((item, idx) => (
            <Link key={idx} href={`${item.to}`} className={`text-[17px] link ${pathname == item.to ? 'text-red-500 underline' : ''}`}>
              {item.Link}
            </Link>
          ))
        }
      </div>
    </div>
  );
};

export default Nav;