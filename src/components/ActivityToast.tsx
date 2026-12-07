"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { ActivityItem, ActivityStats } from "@/lib/cms";
import {
  activityDayKey,
  buildAmbientActivityMessages,
  type ToastMessage,
} from "@/lib/activity-display";

/**
 * Bottom-left activity card.
 * Prefers real /admin > Activity rows, then ambient lines seeded by
 * calendar day (IST) + pathname so pages and days do not look identical.
 */

const FIRST_DELAY = 9000;
const SHOW_FOR = 6000;
const GAP = 10000;
const MAX_PER_VISIT = 6;
const DISMISS_KEY = "rv_activity_off";

function ago(iso: string) {
  const mins = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

export default function ActivityToast({
  items,
  stats,
}: {
  items: ActivityItem[];
  stats: ActivityStats | null;
}) {
  const pathname = usePathname() || "/";
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [off, setOff] = useState(true);
  const [global, setGlobal] = useState(false);

  // Outside India: no invented Indian names. Only real rows and the real weekly count are shown.
  useEffect(() => {
    setGlobal(document.documentElement.getAttribute("data-zone") === "A");
  }, []);

  const messages = useMemo<ToastMessage[]>(() => {
    const real: ToastMessage[] = items.map((i) => ({
      key: i.id,
      text: `${i.first_name}${i.city ? ` from ${i.city}` : ""} ${i.action}`,
      whenLabel: ago(i.happened_at),
    }));

    const ambient = buildAmbientActivityMessages(
      pathname,
      stats?.enquiries_7d,
      activityDayKey(),
    ).filter((m) => !global || !m.whenLabel);

    // Real rows first; ambient fills gaps and varies by page/day.
    const merged = [...real];
    for (const msg of ambient) {
      if (merged.length >= 8) break;
      if (!merged.some((m) => m.text === msg.text)) merged.push(msg);
    }

    if (stats && stats.requests_30d >= 3) {
      merged.push({
        key: `req-${activityDayKey()}`,
        text: `${stats.requests_30d} companies sent project requests this month`,
      });
    }

    return merged;
  }, [items, stats, pathname, global]);

  useEffect(() => {
    if (!messages.length) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* ignore */
    }
    setOff(false);
  }, [messages.length]);

  useEffect(() => {
    if (off || !messages.length) return;
    let shown = 0;
    let i = -1;
    let timer: number;
    const next = () => {
      if (shown >= MAX_PER_VISIT) return;
      i = (i + 1) % messages.length;
      shown += 1;
      setIndex(i);
      setVisible(true);
      timer = window.setTimeout(() => {
        setVisible(false);
        timer = window.setTimeout(next, GAP);
      }, SHOW_FOR);
    };
    timer = window.setTimeout(next, FIRST_DELAY);
    return () => window.clearTimeout(timer);
  }, [off, messages]);

  if (off || index < 0) return null;
  const m = messages[index];
  if (!m) return null;

  return (
    <div className={`activity-toast${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <span className="activity-toast-dot" aria-hidden />
      <p className="activity-toast-text">
        {m.text}
        {m.whenLabel ? <span className="activity-toast-when">{m.whenLabel}</span> : null}
      </p>
      <button
        type="button"
        className="activity-toast-close"
        aria-label="Hide these updates"
        tabIndex={visible ? 0 : -1}
        onClick={() => {
          setOff(true);
          try {
            sessionStorage.setItem(DISMISS_KEY, "1");
          } catch {
            /* ignore */
          }
        }}
      >
        ×
      </button>
    </div>
  );
}
