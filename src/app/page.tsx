import { Suspense } from 'react';
import HomeClient from '@/components/HomeClient';

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-pink-500">Loading love...</div>}>
        <HomeClient />
      </Suspense>
    </main>
  );
}
