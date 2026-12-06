import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function UpgradePage() {
  const { userId } = auth();
  if (!userId) redirect('/sign-in');

  const user = await currentUser();
  if (user?.publicMetadata?.isPro) redirect('/dashboard');

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold">Upgrade to Pro</h1>
      <p className="mt-4 text-lg text-neutral-600">
        Unlimited generations and full history for $19/month.
      </p>

      <div className="mt-10 p-8 border-2 border-black rounded-2xl text-left">
        <p className="text-3xl font-bold">$19<span className="text-lg font-normal">/mo</span></p>
        <ul className="mt-6 space-y-3">
          <li className="flex gap-2"><span>✓</span> Unlimited AI tool concepts</li>
          <li className="flex gap-2"><span>✓</span> Full generation history</li>
          <li className="flex gap-2"><span>✓</span> Priority support</li>
          <li className="flex gap-2"><span>✓</span> Cancel anytime</li>
        </ul>
        <Link
          href="/api/stripe/checkout"
          className="mt-8 block w-full bg-black text-white text-center py-4 rounded-xl font-semibold hover:bg-neutral-800"
        >
          Continue to checkout
        </Link>
      </div>

      <Link href="/dashboard" className="mt-6 inline-block text-sm text-neutral-500 underline">
        Back to dashboard
      </Link>
    </div>
  );
}
