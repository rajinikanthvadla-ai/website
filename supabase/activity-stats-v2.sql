-- Run once in Supabase > SQL Editor (Dec 2026).
-- Upgrades public_activity_stats() so each course page can show its own REAL numbers:
-- enquiries per course (from leads) and visitors per page (from site_events), last 7 days.
-- Counts only. No names, emails, phone numbers or locations leave the database.

-- Real totals for the site (counts only, never names): "12 engineers asked about the course this week".
-- Per-course enquiry counts and page visitors let each page show its own real numbers.
create or replace function public.public_activity_stats()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  with recent_leads as (
    select lower(interest) i from public.leads
    where created_at >= now() - interval '7 days' and status <> 'spam'
  ),
  views as (
    select path, session_id from public.site_events
    where type = 'pageview' and created_at >= now() - interval '7 days'
  )
  select jsonb_build_object(
    'enquiries_7d', (select count(*) from recent_leads),
    'requests_30d', (select count(*) from public.consult_requests where created_at >= now() - interval '30 days' and status <> 'spam'),
    'joined_30d', (select count(*) from public.site_activity where published and happened_at >= now() - interval '30 days'),
    'interest_7d', jsonb_build_object(
      'masterclass', (select count(*) from recent_leads where i like '%masterclass%'),
      'mentorship', (select count(*) from recent_leads where i like '%mentor%' or i like '%career call%' or i like '%resume%'),
      'fde', (select count(*) from recent_leads where i like '%fde%' or i like '%agent%'),
      'automation', (select count(*) from recent_leads where i like '%automation%')
    ),
    'visitors_7d', jsonb_build_object(
      'site', (select count(distinct session_id) from views),
      'masterclass', (select count(distinct session_id) from views where path like '/mlops-aiops-masterclass%' or path like '/syllabus%' or path like '/enroll%'),
      'mentorship', (select count(distinct session_id) from views where path like '/mentorship%' or path like '/free-career-call%' or path like '/resume-prep%'),
      'fde', (select count(distinct session_id) from views where path like '/courses/fde%'),
      'automation', (select count(distinct session_id) from views where path like '/courses/ai-automation%')
    )
  );
$$;
grant execute on function public.public_activity_stats() to anon, authenticated;
