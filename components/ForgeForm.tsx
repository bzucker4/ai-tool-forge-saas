'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

export default function ForgeForm() {
  const { isSignedIn } = useUser();
  const [idea, setIdea] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [upgradeNeeded, setUpgradeNeeded] = useState(false);
  const [toast, setToast] = useState('');

  function copyResult() {
    navigator.clipboard.writeText(result);
    setToast('Copied to clipboard');
    setTimeout(() => setToast(''), 2000);
  }

  function downloadResult() {
    const content = `# AI Tool Concept\n\n## Idea\n${idea}\n\n## Result\n${result}`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-tool-forge-result.md';
    a.click();
    URL.revokeObjectURL(url);
    setToast('Downloaded');
    setTimeout(() => setToast(''), 2000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isSignedIn) {
      setError('Please sign in to generate.');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');
    setUpgradeNeeded(false);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });

      const data = await res.json();
      if (res.status === 402) {
        setUpgradeNeeded(true);
        setError(data.error);
        return;
      }
      if (!res.ok) throw new Error(data.error || 'Failed');
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 relative">
      {toast && (
        <div className="fixed top-4 right-4 bg-black text-white px-4 py-3 rounded-xl shadow-lg z-50 text-sm">
          {toast}
        </div>
      )}

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">Forge a new tool</h2>
        <p className="mt-2 text-neutral-600">Paste a rough idea and get a complete concept.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Example: An AI tool that turns client call transcripts into proposals for freelance developers..."
          className="w-full h-40 p-4 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black resize-none"
          required
        />
        <button
          type="submit"
          disabled={loading || idea.length < 10}
          className="w-full bg-black text-white py-4 rounded-xl font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-800 transition"
        >
          {loading ? 'Forging...' : 'Forge My AI Tool'}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl">
          {error}
          {upgradeNeeded && (
            <Link href="/upgrade" className="block mt-3 font-medium underline">
              Upgrade to Pro →
            </Link>
          )}
        </div>
      )}

      {result && (
        <div className="mt-10 p-6 bg-white border border-neutral-200 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Your Forged Concept</h3>
            <div className="flex gap-2">
              <button onClick={copyResult} className="text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50">
                Copy
              </button>
              <button onClick={downloadResult} className="text-sm px-3 py-1.5 border rounded-lg hover:bg-neutral-50">
                Download
              </button>
            </div>
          </div>
          <div className="prose prose-neutral max-w-none whitespace-pre-wrap text-sm leading-relaxed">
            {result}
          </div>
          <Link href="/dashboard" className="mt-6 inline-block text-sm underline">
            View in dashboard →
          </Link>
        </div>
      )}
    </div>
  );
}
