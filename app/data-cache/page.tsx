import { getData } from '@/lib/getData';
import { revalidatePath, revalidateTag } from 'next/cache';
import Link from 'next/link';


const page = async () => {
  const data = await getData('http://localhost:5000/products', 'Static Page', {
    cache: 'force-cache',
    next: {
      tags: ['products'],
    }
  });
  // console.log(data)


  async function onRevalidatePath() {
    'use server';
    const path = '/data-cache';
    console.log(`attempting to revalidate path : ${path}`)
    revalidatePath(path);
    console.log(`revalide path ${path} action called`)
  }


  async function onRevalidateTag() {
    'use server';
    const tag = 'products';
    console.log(`attempting to revalidate tag: '${tag}'`);
    revalidateTag(tag);
    console.log(`revalidate tag action ('${tag}') called`)
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold'>Data Cache - Static Page</h1>
      <p className='mt-2'>The page is statically rendered in <span className='text-blue-500'>build time</span></p>

      <div className='flex items-center gap-4 mt-8'>
        {data.map((item) => (
          <Link href={`/data-cache/${item.id}`} key={item.id} className='px-8 py-4 bg-gray-600 rounded-lg'>
            <p>{item.title}</p>
          </Link>
        ))}
      </div>

      <div className='mt-16 flex items-center gap-8'>
        <Link href={'/data-cache/opt-out'} className='px-4 py-1 bg-zinc-900 rounded-lg'>opt-out-demo</Link>
        <Link href={'/data-cache/time-based-revalidation'} className='px-4 py-1 bg-zinc-900 rounded-lg'>Time-based revalidation demo</Link>

        <form action={onRevalidatePath} className='px-4 py-1 bg-zinc-900 rounded-lg'>
          <button>
            Revalidate path
          </button>
        </form>
        <form action={onRevalidateTag} className='px-4 py-1 bg-zinc-900 rounded-lg'>
          <button>
            Revalidate tag
          </button>
        </form>
      </div>
    </div>
  );
};

export default page;