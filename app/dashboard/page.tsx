import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getGenerations, getUsage, FREE_LIMIT } from '@/lib/usage';
import DashboardClient from '@/components/DashboardClient';
import Link from 'next/link';
import { Suspense } from 'react';

export default async function Dashboard() {
  const { userId } = auth();
  if (!userId) redirect('/sign-in');

  const user = await currentUser();
  const isPro = user?.publicMetadata?.isPro === true;
  const usage = await getUsage(userId);
  const generations = await getGenerations(userId);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex gap-4 text-sm">
          <Link href="/#forge" className="underline">New generation</Link>
          <Link href="/" className="underline">Home</Link>
        </div>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <DashboardClient
          isPro={isPro}
          usage={usage}
          freeLimit={FREE_LIMIT}
          generations={generations}
        />
      </Suspense>
    </div>
  );
}
