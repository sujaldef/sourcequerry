// src/config/env.ts
import 'dotenv/config';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),

  supabaseUrl: process.env.SUPABASE_URL!,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY!,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY!,

  jwtSecret: process.env.JWT_SECRET!,
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  openaiKey: process.env.OPENAI_API_KEY ?? '',
};

// Runtime safety check
if (!env.supabaseUrl || !env.supabaseAnonKey || !env.supabaseServiceRoleKey || !env.jwtSecret) {
  throw new Error(
    'Missing required env vars (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, JWT_SECRET)'
  );
}