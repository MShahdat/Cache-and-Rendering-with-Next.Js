
export const dynamic = 'force-dynamic';


const page = () => {
  return (
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <h1 className='text-3xl font-bold'>Client Side Router Cache - Dynamic Page</h1>
        <p className="mt-2">This page is dynamically rendered in <span className="text-blue-600">run time</span></p>
        <p className='mt-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cupiditate dolore molestiae nam animi itaque impedit voluptate praesentium ab ea magnam.</p>
      </div>
    );
};

export default page;