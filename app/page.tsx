import ForgeForm from '@/components/ForgeForm';
import AuthButtons from '@/components/AuthButtons';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="flex justify-between items-center px-6 py-4 border-b bg-white">
        <span className="font-bold text-lg">AI Tool Forge</span>
        <AuthButtons />
      </header>

      <section className="px-4 pt-20 pb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          Turn rough ideas into<br />shippable AI tools
        </h1>
        <p className="mt-6 text-xl text-neutral-600 max-w-2xl mx-auto">
          Paste an idea. Get a refined niche, MVP spec, system prompt, and 90-day validation plan — in seconds.
        </p>
        <div className="mt-8">
          <a href="#forge" className="inline-block bg-black text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-neutral-800">
            Forge Your Tool Free
          </a>
        </div>
      </section>

      <section className="px-4 py-16 bg-white border-y">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-lg">Niche & Buyer Clarity</h3>
            <p className="mt-2 text-neutral-600">Stop guessing. Get a specific buyer and pain point.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">MVP Spec</h3>
            <p className="mt-2 text-neutral-600">3 features max so you can actually ship.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Ready System Prompt</h3>
            <p className="mt-2 text-neutral-600">Drop-in prompt for your main feature.</p>
          </div>
        </div>
      </section>

      <section id="forge" className="px-4 py-16">
        <ForgeForm />
      </section>

      <section className="px-4 py-16 bg-white border-t">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Simple Pricing</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="p-8 border rounded-2xl">
              <h3 className="text-2xl font-semibold">Free</h3>
              <p className="mt-2 text-4xl font-bold">$0</p>
              <p className="mt-4 text-neutral-600">3 generations</p>
            </div>
            <div className="p-8 border-2 border-black rounded-2xl">
              <h3 className="text-2xl font-semibold">Pro</h3>
              <p className="mt-2 text-4xl font-bold">$19<span className="text-lg">/mo</span></p>
              <p className="mt-4 text-neutral-600">Unlimited generations + saved projects</p>
              <Link href="/api/stripe/checkout" className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-xl">
                Upgrade
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
