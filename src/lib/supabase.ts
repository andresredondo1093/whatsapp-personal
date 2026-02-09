import postgres from 'postgres';

// Cliente de Postgres directo (bypassing RLS por ahora)
// Una vez tengamos auth, cambiaremos a @supabase/supabase-js con service role key
export const sql = postgres({
  host: process.env.DB_HOST!,
  port: parseInt(process.env.DB_PORT!),
  database: process.env.DB_NAME!,
  username: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  ssl: 'require',
});
