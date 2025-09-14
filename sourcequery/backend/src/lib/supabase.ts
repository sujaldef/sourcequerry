// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';

// Public client (anon key) – for safe queries
export const supabasePublic = createClient(
  env.supabaseUrl,
  env.supabaseAnonKey
);

// Admin client (service role key) – for auth & privileged ops
export const supabaseAdmin = createClient(
  env.supabaseUrl,
  env.supabaseServiceRoleKey
);