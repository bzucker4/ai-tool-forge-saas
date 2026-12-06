// Simple in-memory usage tracker (replace with Redis/Supabase in production)
const usage = new Map<string, number>();

export function getUsage(identifier: string): number {
  return usage.get(identifier) || 0;
}

export function incrementUsage(identifier: string): number {
  const current = getUsage(identifier);
  usage.set(identifier, current + 1);
  return current + 1;
}

export const FREE_LIMIT = 3;
