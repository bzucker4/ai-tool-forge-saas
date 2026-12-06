import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim());

export default async function AdminPage() {
  const { userId } = auth();
  if (!userId) redirect('/sign-in');

  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress || '';
  const isAdmin = ADMIN_EMAILS.includes(email) || user?.publicMetadata?.role === 'admin';

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto py-20 text-center">
        <h1 className="text-2xl font-bold">Access denied</h1>
        <p className="mt-2 text-neutral-500">Admin only.</p>
        <Link href="/dashboard" className="mt-4 inline-block underline">Back</Link>
      </div>
    );
  }

  // Fetch analytics
  const { data: events } = await supabase
    .from('events')
    .select('event, created_at')
    .order('created_at', { ascending: false })
    .limit(500);

  const { count: totalGenerations } = await supabase
    .from('generations')
    .select('*', { count: 'exact', head: true });

  const { count: totalUsers } = await supabase
    .from('usage')
    .select('*', { count: 'exact', head: true });

  const eventCounts: Record<string, number> = {};
  (events || []).forEach((e: any) => {
    eventCounts[e.event] = (eventCounts[e.event] || 0) + 1;
  });

  const recentEvents = (events || []).slice(0, 20);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Analytics</h1>
        <Link href="/dashboard" className="text-sm underline">Dashboard</Link>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-10">
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Total generations</p>
          <p className="text-3xl font-bold">{totalGenerations || 0}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Users</p>
          <p className="text-3xl font-bold">{totalUsers || 0}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Upgrades</p>
          <p className="text-3xl font-bold">{eventCounts['upgraded_to_pro'] || 0}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Limit hits</p>
          <p className="text-3xl font-bold">{eventCounts['limit_reached'] || 0}</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Event breakdown</h2>
      <div className="grid md:grid-cols-3 gap-3 mb-10">
        {Object.entries(eventCounts).map(([event, count]) => (
          <div key={event} className="p-4 bg-white border rounded-xl flex justify-between">
            <span className="font-medium">{event}</span>
            <span>{count}</span>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Recent events</h2>
      <div className="space-y-2">
        {recentEvents.map((e: any, i: number) => (
          <div key={i} className="p-3 bg-white border rounded-lg text-sm flex justify-between">
            <span>{e.event}</span>
            <span className="text-neutral-500">{new Date(e.created_at).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
