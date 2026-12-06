import { supabase } from './supabase';

export const FREE_LIMIT = 3;

export async function getUsage(userId: string): Promise<number> {
  const { data } = await supabase
    .from('usage')
    .select('count')
    .eq('user_id', userId)
    .single();

  return data?.count || 0;
}

export async function incrementUsage(userId: string): Promise<number> {
  const current = await getUsage(userId);
  const newCount = current + 1;

  await supabase
    .from('usage')
    .upsert({ user_id: userId, count: newCount, updated_at: new Date().toISOString() });

  return newCount;
}

export async function saveGeneration(userId: string, idea: string, result: string) {
  await supabase.from('generations').insert({
    user_id: userId,
    idea,
    result,
    created_at: new Date().toISOString(),
  });
}

export async function getGenerations(userId: string) {
  const { data } = await supabase
    .from('generations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);

  return data || [];
}
