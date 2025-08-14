import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

interface UsageData {
  input: string;
  outputs: string[];
  timestamp: string;
  tool_name?: string;
  user_id?: string;
}

export async function trackUsage(data: UsageData) {
  if (!supabase) {
    console.log('Supabase not configured, skipping usage tracking');
    return;
  }

  try {
    const { error } = await supabase
      .from('usage_logs')
      .insert({
        ...data,
        tool_name: process.env.NEXT_PUBLIC_TOOL_NAME || 'unknown',
      });

    if (error) throw error;
  } catch (error) {
    console.error('Failed to track usage:', error);
  }
}

export async function getUsageStats() {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('usage_stats')
      .select('*')
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Failed to get usage stats:', error);
    return null;
  }
}