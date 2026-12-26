/**
 * Supabase public client config for live cloud settings + real admin login.
 *
 * How to enable:
 * 1. Create a free project at https://supabase.com
 * 2. Run supabase/schema.sql in SQL Editor
 * 3. Create your admin user in Authentication → Users
 * 4. Add that email to public.admin_users table
 * 5. Paste your Project URL and anon (publishable) key below.
 *
 * Note: The anon key is safe to expose in frontend code because
 * PostgreSQL Row Level Security (RLS) restricts writes to admin_users only.
 */
window.SCORPION81_SUPABASE = {
  url: "https://eviannazuokdwtnmvdiw.supabase.co",       // e.g. "https://xxxxxxxxxxxx.supabase.co"
  anonKey: "sb_publishable_WNfFFkgNMcc3rjR3cGZgjg_W52dAgus",   // e.g. "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  table: "site_config",
  rowId: "default",
};
