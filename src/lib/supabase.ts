import { createClient, SupabaseClient } from '@supabase/supabase-js';

// User provided Supabase Credentials
export const SUPABASE_PROJECT_ID = 'peccugdaoatnlbzfixln';
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || `https://${SUPABASE_PROJECT_ID}.supabase.co`;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_fbI19b7gIoNlHKtpGCJisQ_839eSbFP';

let supabaseClient: SupabaseClient | null = null;

export const getSupabase = (): SupabaseClient | null => {
  if (!supabaseClient) {
    try {
      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true
          }
        });
      }
    } catch (error) {
      console.error('Failed to initialize Supabase client:', error);
    }
  }
  return supabaseClient;
};

export const checkSupabaseConnection = async (): Promise<{ connected: boolean; error?: string }> => {
  const client = getSupabase();
  if (!client) {
    return { connected: false, error: 'Supabase client not initialized' };
  }

  try {
    // Try pinging or selecting from a generic table or system endpoint
    const { data, error } = await client.from('products').select('count', { count: 'exact', head: true });
    if (error && error.code !== 'PGRST116' && error.code !== '42P01') {
      // 42P01 is table does not exist, which still means connection is working!
      console.warn('Supabase query status:', error.message);
    }
    return { connected: true };
  } catch (err: any) {
    return { connected: false, error: err?.message || 'Connection error' };
  }
};
