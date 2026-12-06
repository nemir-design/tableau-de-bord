import { createClient } from '@supabase/supabase-js';

const supabaseUrl = ((import.meta as any).env?.VITE_SUPABASE_URL as string) || 'https://dyuentaixnymeygfuxwm.supabase.co';
const supabaseAnonKey = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) || 'sb_publishable_CPn49QT9fMJvBiCKjKwAJg_FU_GI03L';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
