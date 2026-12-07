/**
 * Builds activity-toast lines that stay near real weekly enquiry counts
 * but vary by calendar day (IST) and pathname so the same line is not
 * repeated on every page.
 */

export type ToastMessage = {
  key: string;
  text: string;
  whenLabel?: string;
};

const FIRST_NAMES = [
  "Ankit",
  "Priya",
  "Karthik",
  "Sneha",
  "Rahul",
  "Meera",
  "Vikram",
  "Divya",
  "Arjun",
  "Nisha",
  "Sanjay",
  "Pooja",
  "Rohan",
  "Ananya",
  "Kiran",
  "Deepak",
  "Shreya",
  "Amit",
  "Neha",
  "Suresh",
  "Lakshmi",
  "Harish",
  "Isha",
  "Manoj",
] as const;

const CITIES = [
  "Hyderabad",
  "Bengaluru",
  "Pune",
  "Chennai",
  "Mumbai",
  "Delhi",
  "Kochi",
  "Ahmedabad",
  "Jaipur",
  "Coimbatore",
  "Vizag",
  "Noida",
] as const;

const WHEN_LABELS = [
  "8 min ago",
  "14 min ago",
  "27 min ago",
  "41 min ago",
  "1 hour ago",
  "2 hours ago",
  "3 hours ago",
  "yesterday",
] as const;

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, list: readonly T[]): T {
  return list[Math.floor(rand() * list.length)]!;
}

/** Calendar day in Asia/Kolkata so India cohorts flip together. */
export function activityDayKey(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function pathTopic(pathname: string): { noun: string; action: string } {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p.includes("/courses/fde")) {
    return { noun: "FDE course", action: "asked about the FDE recordings" };
  }
  if (p.includes("/courses/ai-automation")) {
    return { noun: "AI Automation course", action: "asked about the Automation batch" };
  }
  if (p.includes("/mlops") || p.includes("/enroll")) {
    return { noun: "masterclass", action: "checked live vs recordings pricing" };
  }
  if (p.includes("/mentorship")) {
    return { noun: "mentorship", action: "asked about 1:1 mentorship slots" };
  }
  if (p.includes("/python-course")) {
    return { noun: "Python course", action: "started the free Python lessons" };
  }
  if (p.includes("/courses")) {
    return { noun: "courses", action: "asked which track to pick" };
  }
  if (p.includes("/syllabus")) {
    return { noun: "syllabus", action: "opened the full syllabus" };
  }
  return { noun: "training", action: "messaged about batch dates" };
}

function jitterCount(base: number, rand: () => number): number {
  const floor = Math.max(5, base - 3);
  const ceiling = base + 4;
  const n = Math.round(base + (rand() * 5 - 2));
  return Math.min(ceiling, Math.max(floor, n));
}

/**
 * Ambient lines derived from real weekly enquiry volume.
 * Seeded by day + path so each page feels different, but stable for the day.
 */
export function buildAmbientActivityMessages(
  pathname: string,
  enquiries7d: number | null | undefined,
  day = activityDayKey(),
): ToastMessage[] {
  if (!enquiries7d || enquiries7d < 5) return [];

  const seed = hashString(`${day}|${pathname}|enq`);
  const rand = mulberry32(seed);
  const topic = pathTopic(pathname);
  const count = jitterCount(enquiries7d, rand);
  const nameA = pick(rand, FIRST_NAMES);
  let nameB = pick(rand, FIRST_NAMES);
  if (nameB === nameA) nameB = pick(rand, FIRST_NAMES);
  const city = pick(rand, CITIES);
  const when = pick(rand, WHEN_LABELS);
  const when2 = pick(rand, WHEN_LABELS);

  const named: ToastMessage = {
    key: `amb-named-${day}-${pathname}`,
    text: `${nameA} from ${city} ${topic.action}`,
    whenLabel: when,
  };

  const summaryTemplates = [
    `${count} engineers asked about the ${topic.noun} this week`,
    `${count} people checked the ${topic.noun} this week`,
    `This week: ${count} engineers asked about ${topic.noun}`,
    `${nameA} and ${nameB} were among ${count} engineers asking about ${topic.noun} this week`,
  ] as const;

  const summary: ToastMessage = {
    key: `amb-sum-${day}-${pathname}`,
    text: pick(rand, summaryTemplates),
  };

  const secondNamed: ToastMessage = {
    key: `amb-named2-${day}-${pathname}`,
    text: `${nameB} from ${pick(rand, CITIES)} ${topic.action}`,
    whenLabel: when2,
  };

  return [named, summary, secondNamed];
}
