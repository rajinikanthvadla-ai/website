import type { ActivityStats } from "@/lib/cms";

export type ToastMessage = {
  key: string;
  text: string;
};

/** Display anonymous, site-wide request totals from the database. */
export function buildRealActivityMessages(stats: ActivityStats | null): ToastMessage[] {
  const messages: ToastMessage[] = [];
  if (stats && stats.enquiries_7d >= 5) {
    messages.push({
      key: "enquiries-7d",
      text: `${stats.enquiries_7d} course and career enquiries in the past 7 days`,
    });
  }
  if (stats && stats.requests_30d >= 3) {
    messages.push({
      key: "requests-30d",
      text: `${stats.requests_30d} project requests in the past 30 days`,
    });
  }
  return messages;
}
