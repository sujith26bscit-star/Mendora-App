import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const hasValidCredentials =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl!.includes('your-project-id') &&
  !supabaseAnonKey!.includes('your-supabase-anon-key');

export const isSupabaseConfigured = hasValidCredentials;

export const supabase: SupabaseClient | null = hasValidCredentials
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;
