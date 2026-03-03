import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen max-w-7xl mx-auto flex flex-col items-center justify-center">
      <h1 className="font-bold text-4xl">Next.Js Caching</h1>
      <p className="mt-4 max-w-3xl text-center">Next.js improves your application performance and reduces costs
        by caching rendering work and data requests. This page provides
        an in-depth look at Next.js caching mechanisms, the APIs you can
        use to configure them, and how they interact with each other</p>
    </div>
  );
}
