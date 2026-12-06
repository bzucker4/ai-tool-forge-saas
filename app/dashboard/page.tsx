import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getGenerations, getUsage, FREE_LIMIT } from '@/lib/usage';
import Link from 'next/link';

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
        <Link href="/" className="text-sm underline">Back to Forge</Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Plan</p>
          <p className="text-2xl font-semibold">{isPro ? 'Pro' : 'Free'}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Generations used</p>
          <p className="text-2xl font-semibold">{isPro ? usage : `${usage} / ${FREE_LIMIT}`}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Status</p>
          <p className="text-2xl font-semibold">{isPro ? 'Unlimited' : `${FREE_LIMIT - usage} left`}</p>
        </div>
      </div>

      {!isPro && (
        <div className="mb-10 p-6 bg-black text-white rounded-2xl text-center">
          <p className="text-lg">Upgrade to Pro for unlimited generations</p>
          <Link href="/api/stripe/checkout" className="mt-4 inline-block bg-white text-black px-6 py-3 rounded-xl font-medium">
            Upgrade — $19/mo
          </Link>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-4">Recent Generations</h2>
      <div className="space-y-4">
        {generations.length === 0 && <p className="text-neutral-500">No generations yet.</p>}
        {generations.map((g: any) => (
          <div key={g.id} className="p-4 bg-white border rounded-xl">
            <p className="text-sm text-neutral-500">{new Date(g.created_at).toLocaleDateString()}</p>
            <p className="font-medium mt-1">{g.idea.slice(0, 120)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}
