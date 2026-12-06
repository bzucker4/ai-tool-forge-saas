import { supabase } from './supabase';

export async function trackEvent(userId: string | null, event: string, metadata: Record<string, any> = {}) {
  try {
    await supabase.from('events').insert({
      user_id: userId,
      event,
      metadata,
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    console.error('Analytics error', e);
  }
}
