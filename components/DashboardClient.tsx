'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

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
  const [toast, setToast] = useState('');
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setToast('Welcome to Pro! Unlimited generations unlocked.');
      setTimeout(() => setToast(''), 5000);
      window.history.replaceState({}, '', '/dashboard');
    }
  }, [searchParams]);

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    setToast('Copied to clipboard');
    setTimeout(() => setToast(''), 2000);
  }

  function downloadResult(g: Generation) {
    const content = `# AI Tool Concept\n\n## Idea\n${g.idea}\n\n## Result\n${g.result}\n\nGenerated: ${new Date(g.created_at).toLocaleString()}`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-tool-forge-${g.id.slice(0, 8)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setToast('Downloaded');
    setTimeout(() => setToast(''), 2000);
  }

  return (
    <>
      {toast && (
        <div className="fixed top-4 right-4 bg-black text-white px-4 py-3 rounded-xl shadow-lg z-50 text-sm">
          {toast}
        </div>
      )}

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
            href="/upgrade"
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

      {generations.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-2xl">
          <p className="text-4xl mb-4">✨</p>
          <h3 className="text-lg font-medium">No generations yet</h3>
          <p className="mt-2 text-neutral-500 max-w-sm mx-auto">
            Your forged concepts will appear here. Start with a rough idea and get a full spec in seconds.
          </p>
          <Link
            href="/#forge"
            className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-xl font-medium"
          >
            Forge your first tool
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {generations.map((g) => (
            <div key={g.id} className="p-4 bg-white border rounded-xl flex justify-between items-start gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-neutral-500">{new Date(g.created_at).toLocaleString()}</p>
                <p className="font-medium mt-1 truncate">{g.idea}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => copyToClipboard(g.result)} className="text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50">
                  Copy
                </button>
                <button onClick={() => downloadResult(g)} className="text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50">
                  Download
                </button>
                <button onClick={() => setSelected(g)} className="text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b flex justify-between items-center">
              <div>
                <p className="text-xs text-neutral-500">{new Date(selected.created_at).toLocaleString()}</p>
                <h3 className="font-semibold mt-1">Full Result</h3>
              </div>
              <div className="flex gap-2">
                <button onClick={() => copyToClipboard(selected.result)} className="text-sm px-3 py-1.5 border rounded-lg">Copy</button>
                <button onClick={() => downloadResult(selected)} className="text-sm px-3 py-1.5 border rounded-lg">Download</button>
                <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-black text-xl px-2">×</button>
              </div>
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
