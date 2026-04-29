import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(url, key);

export type CosmicThought = {
  id: string;
  author: string;
  thought: string;
  coordinate: string;
  created_at: string;
};
