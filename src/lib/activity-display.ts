import type { ActivityCounts, ActivityItem, ActivityStats } from "@/lib/cms";

export type ToastMessage = {
  key: string;
  text: string;
};

/**
 * Every message here comes from real data:
 * - counts from public_activity_stats() (leads + site_events, counts only)
 * - named entries from /admin > Activity, added only for real students who agreed to be shown
 * Nothing is invented. Small numbers are hidden so the card never looks empty or forced.
 */

type PageKey = Exclude<keyof ActivityCounts, "site">;

const MIN_ENQUIRIES = 2;
const MIN_PAGE_VISITORS = 15;
const MIN_SITE_VISITORS = 50;

const PAGE_GROUPS: { key: PageKey; match: RegExp }[] = [
  { key: "mentorship", match: /^\/(mentorship|free-career-call|resume-prep|work-with-me)(\/|$)/ },
  { key: "fde", match: /^\/(courses\/fde|agentic-fde|ai-agents-course|courses\/ai-agents-genai)(\/|$)/ },
  { key: "automation", match: /^\/courses\/ai-automation(\/|$)/ },
  {
    key: "masterclass",
    match: /^\/(mlops-aiops-masterclass|syllabus|enroll|courses\/mlops-masterclass|mlops-course|mlops-course-india|mlops-training|aiops-training|global-training)(\/|$)/,
  },
];

const ENQUIRY_TEXT: Record<PageKey, (n: number) => string> = {
  masterclass: (n) => `${n} engineers asked about the AI Platform Engineering masterclass this week`,
  mentorship: (n) => `${n} people asked about 1:1 mentorship this week`,
  fde: (n) => `${n} people asked about the FDE and AI agents course this week`,
  automation: (n) => `${n} people asked about the AI Automation course this week`,
};

const VISITOR_TEXT: Record<PageKey, (n: number) => string> = {
  masterclass: (n) => `${n} engineers looked at the masterclass this week`,
  mentorship: (n) => `${n} people looked at mentorship this week`,
  fde: (n) => `${n} people looked at the FDE course this week`,
  automation: (n) => `${n} people looked at the AI Automation course this week`,
};

export function pageKeyFor(pathname: string): PageKey | null {
  return PAGE_GROUPS.find((g) => g.match.test(pathname))?.key ?? null;
}

function ago(iso: string, now: number): string {
  const days = Math.floor((now - Date.parse(iso)) / 86400000);
  if (!Number.isFinite(days) || days < 0) return "";
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

/** Which course an admin-written action is about, so the matching page shows it first. */
function actionKey(action: string): PageKey | null {
  const a = action.toLowerCase();
  if (/mentor|career call|resume|interview/.test(a)) return "mentorship";
  if (/fde|agent/.test(a)) return "fde";
  if (/automation/.test(a)) return "automation";
  if (/masterclass|course|cohort|recording|capstone|placed|batch/.test(a)) return "masterclass";
  return null;
}

export function buildRealActivityMessages(
  stats: ActivityStats | null,
  activity: ActivityItem[] = [],
  pathname = "/",
  now = Date.now(),
): ToastMessage[] {
  const page = pageKeyFor(pathname);
  const onPage: ToastMessage[] = [];
  const rest: ToastMessage[] = [];

  if (stats && page) {
    const asked = stats.interest_7d?.[page] ?? 0;
    if (asked >= MIN_ENQUIRIES) onPage.push({ key: `ask-${page}`, text: ENQUIRY_TEXT[page](asked) });
    const seen = stats.visitors_7d?.[page] ?? 0;
    if (seen >= MIN_PAGE_VISITORS) onPage.push({ key: `seen-${page}`, text: VISITOR_TEXT[page](seen) });
  }

  // Real people, first name only (no location), newest first.
  for (const item of activity) {
    const when = ago(item.happened_at, now);
    const name = String(item.first_name || "").trim().split(/\s+/)[0];
    const action = String(item.action || "").trim();
    if (!name || !action) continue;
    const msg = { key: `act-${item.id}`, text: `${name} ${action}${when ? ` · ${when}` : ""}` };
    (page && actionKey(action) === page ? onPage : rest).push(msg);
  }

  if (stats && stats.enquiries_7d >= 5) {
    rest.push({ key: "enquiries-7d", text: `${stats.enquiries_7d} course and career enquiries in the past 7 days` });
  }
  if (stats && stats.requests_30d >= 3) {
    rest.push({ key: "requests-30d", text: `${stats.requests_30d} project requests in the past 30 days` });
  }
  const siteVisitors = stats?.visitors_7d?.site ?? 0;
  if (siteVisitors >= MIN_SITE_VISITORS) {
    rest.push({ key: "site-visitors", text: `${siteVisitors} engineers visited this site this week` });
  }

  return [...onPage, ...rest];
}
