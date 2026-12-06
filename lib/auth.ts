// Auth stub — integrate Clerk, NextAuth, or Supabase
// Example with Clerk:
// import { auth } from '@clerk/nextjs/server';
// export async function getUser() {
//   const { userId } = auth();
//   return userId;
// }

export async function getUserId(): Promise<string | null> {
  // Replace with real auth
  return null;
}

export function isPro(userId: string | null): boolean {
  // Check subscription status in your DB
  return false;
}
