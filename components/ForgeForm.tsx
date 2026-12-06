'use client';

import { useState } from 'react';

export default function ForgeForm() {
  const [idea, setIdea] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight">AI Tool Forge</h1>
        <p className="mt-3 text-lg text-neutral-600">
          Paste a rough idea. Get a clear niche, MVP spec, system prompt, and validation plan.
        </p>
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
          {loading ? 'Forging your tool...' : 'Forge My AI Tool'}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>
      )}

      {result && (
        <div className="mt-10 p-6 bg-white border border-neutral-200 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Your Forged Concept</h2>
          <div className="prose prose-neutral max-w-none whitespace-pre-wrap text-sm leading-relaxed">
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
