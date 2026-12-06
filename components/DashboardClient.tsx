'use client';

import { useState } from 'react';
import Link from 'next/link';

type Generation = {
  id: string;
  idea: string;
  result: string;
  created_at: string;
};

export default function DashboardClient({
  isPro,
  usage,
  freeLimit,
  generations,
}: {
  isPro: boolean;
  usage: number;
  freeLimit: number;
  generations: Generation[];
}) {
  const [selected, setSelected] = useState<Generation | null>(null);

  return (
    <>
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Plan</p>
          <p className="text-2xl font-semibold">{isPro ? 'Pro' : 'Free'}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Generations used</p>
          <p className="text-2xl font-semibold">{isPro ? usage : `${usage} / ${freeLimit}`}</p>
        </div>
        <div className="p-6 bg-white border rounded-2xl">
          <p className="text-sm text-neutral-500">Remaining</p>
          <p className="text-2xl font-semibold">{isPro ? 'Unlimited' : Math.max(0, freeLimit - usage)}</p>
        </div>
      </div>

      {!isPro && (
        <div className="mb-10 p-8 bg-gradient-to-br from-black to-neutral-800 text-white rounded-2xl">
          <h2 className="text-2xl font-bold">Upgrade to Pro</h2>
          <p className="mt-2 text-neutral-300">Unlimited generations, saved history, and priority support.</p>
          <ul className="mt-4 space-y-1 text-sm text-neutral-200">
            <li>✓ Unlimited AI tool concepts</li>
            <li>✓ Full generation history</li>
            <li>✓ Export & reuse prompts</li>
          </ul>
          <Link
            href="/api/stripe/checkout"
            className="mt-6 inline-block bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-neutral-100"
          >
            Upgrade now — $19/mo
          </Link>
        </div>
      )}

      {isPro && (
        <div className="mb-10 p-6 bg-green-50 border border-green-200 rounded-2xl text-green-800">
          You’re on Pro. Unlimited generations unlocked.
        </div>
      )}

      <h2 className="text-xl font-semibold mb-4">Recent Generations</h2>
      <div className="space-y-3">
        {generations.length === 0 && (
          <p className="text-neutral-500">No generations yet. <Link href="/#forge" className="underline">Create one</Link></p>
        )}
        {generations.map((g) => (
          <div key={g.id} className="p-4 bg-white border rounded-xl flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-neutral-500">{new Date(g.created_at).toLocaleString()}</p>
              <p className="font-medium mt-1 truncate">{g.idea}</p>
            </div>
            <button
              onClick={() => setSelected(g)}
              className="shrink-0 text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50"
            >
              View full
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelected(null)}>
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b flex justify-between items-start">
              <div>
                <p className="text-xs text-neutral-500">{new Date(selected.created_at).toLocaleString()}</p>
                <h3 className="font-semibold mt-1">Full Result</h3>
              </div>
              <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-black text-xl">
                ×
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <p className="text-sm font-medium text-neutral-500 mb-2">Idea</p>
              <p className="mb-6">{selected.idea}</p>
              <p className="text-sm font-medium text-neutral-500 mb-2">Result</p>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{selected.result}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
