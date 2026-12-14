-- Optional hardening for student_testimonials. Run once in Supabase -> SQL Editor.
-- Enforces the same limits as the form on the database side, so a bot that
-- skips the website and calls the API directly still cannot insert junk.
-- Safe to re-run. Existing rows that break a rule will make that ALTER fail:
-- fix or delete those rows first.

alter table public.student_testimonials
  drop constraint if exists st_name_len,
  drop constraint if exists st_quote_len,
  drop constraint if exists st_fields_len;

alter table public.student_testimonials
  add constraint st_name_len check (char_length(btrim(name)) between 2 and 80),
  add constraint st_quote_len check (char_length(btrim(quote)) between 40 and 1200),
  add constraint st_fields_len check (
    char_length(role_title) <= 120
    and char_length(city) <= 80
    and char_length(course) <= 120
    and char_length(linkedin_url) <= 300
  );

-- Re-assert: public inserts can only ever be pending (never auto-published).
drop policy if exists "Students insert pending testimonials" on public.student_testimonials;
create policy "Students insert pending testimonials"
  on public.student_testimonials
  for insert
  to anon, authenticated
  with check (approved = false and approved_at is null);
