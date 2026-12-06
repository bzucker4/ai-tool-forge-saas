'use client';

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';

export default function AuthButtons() {
  const { isSignedIn } = useUser();

  if (isSignedIn) {
    return <UserButton afterSignOutUrl="/" />;
  }

  return (
    <div className="flex gap-3">
      <SignInButton mode="modal">
        <button className="px-4 py-2 text-sm font-medium">Sign in</button>
      </SignInButton>
      <SignUpButton mode="modal">
        <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg">
          Sign up free
        </button>
      </SignUpButton>
    </div>
  );
}
