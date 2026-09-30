-- Run this LAST, after: schema.sql, `publish_supabase.py --db`, the new site + Worker are deployed, and payments pass testing.
-- It closes the `questions` table to the public key. From then on the public can only read `questions_public` (locked rows are stubs).
-- Running it earlier blanks the previously deployed site, which reads `questions` directly.
-- Afterwards run `python3 tools/publish_supabase.py --verify`: it tests, with the public key, that nothing locked leaks.
-- Rollback (reopens everything): create policy "public read" on questions for select using (true);
drop policy if exists "public read" on questions;
