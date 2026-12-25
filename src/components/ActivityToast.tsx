"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { ActivityItem, ActivityStats } from "@/lib/cms";
import { buildRealActivityMessages, type ToastMessage } from "@/lib/activity-display";
import { getSupabaseBrowserClient } from "@/lib/supabase-client";

/**
 * Bottom-left activity card. Real data only:
 * - per-page enquiry and visitor counts (public_activity_stats, counts only)
 * - real students added in /admin > Activity with their OK (first name only, no location)
 * Build-time data shows first; the browser then refreshes it so new activity appears without a deploy.
 * Hides when there is nothing real to show.
 */

const FIRST_DELAY = 9000;
const SHOW_FOR = 6000;
const GAP = 12000;
const MAX_PER_SESSION = 6;
const DISMISS_KEY = "rv_activity_off";
const SHOWN_KEY = "rv_activity_shown";

function readShown(): number {
  try {
    return Number(sessionStorage.getItem(SHOWN_KEY)) || 0;
  } catch {
    return 0;
  }
}

function bumpShown() {
  try {
    sessionStorage.setItem(SHOWN_KEY, String(readShown() + 1));
  } catch {
    /* ignore */
  }
}

export default function ActivityToast({
  stats: initialStats,
  activity: initialActivity = [],
}: {
  stats: ActivityStats | null;
  activity?: ActivityItem[];
}) {
  const pathname = usePathname() || "/";
  const [stats, setStats] = useState<ActivityStats | null>(initialStats);
  const [activity, setActivity] = useState<ActivityItem[]>(initialActivity);
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [off, setOff] = useState(true);
  // Keep lesson reading and the enrollment controls clear of activity cards.
  const quietPath = /^\/(admin|student-feedback|whiteboard|syllabus|mlops-aiops-masterclass)(\/|$)/.test(pathname);

  // Live refresh once per page load. Read-only public data; failures keep the build-time data.
  useEffect(() => {
    if (quietPath) return;
    const db = getSupabaseBrowserClient();
    if (!db) return;
    let cancelled = false;
    const since = new Date(Date.now() - 30 * 86400000).toISOString();
    void Promise.all([
      db.rpc("public_activity_stats"),
      db
        .from("site_activity")
        .select("id, first_name, city, action, happened_at")
        .eq("published", true)
        .gte("happened_at", since)
        .lte("happened_at", new Date().toISOString())
        .order("happened_at", { ascending: false })
        .limit(12),
    ]).then(
      ([s, a]) => {
        if (cancelled) return;
        if (!s.error && s.data) setStats(s.data as ActivityStats);
        if (!a.error && Array.isArray(a.data)) setActivity(a.data as ActivityItem[]);
      },
      () => undefined,
    );
    return () => {
      cancelled = true;
    };
  }, [quietPath]);

  const messages = useMemo<ToastMessage[]>(
    () => buildRealActivityMessages(stats, activity, pathname),
    [stats, activity, pathname],
  );

  useEffect(() => {
    if (quietPath || !messages.length) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* ignore */
    }
    setOff(false);
  }, [messages.length, quietPath]);

  useEffect(() => {
    setIndex(-1);
    setVisible(false);
    if (quietPath || off || !messages.length) return;
    let i = -1;
    let timer: number;
    const next = () => {
      if (readShown() >= MAX_PER_SESSION) return;
      i = (i + 1) % messages.length;
      bumpShown();
      setIndex(i);
      setVisible(true);
      timer = window.setTimeout(() => {
        setVisible(false);
        timer = window.setTimeout(next, GAP);
      }, SHOW_FOR);
    };
    timer = window.setTimeout(next, FIRST_DELAY);
    return () => window.clearTimeout(timer);
  }, [quietPath, off, messages]);

  if (quietPath || off || index < 0) return null;
  const m = messages[index];
  if (!m) return null;

  return (
    <div className={`activity-toast${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <span className="activity-toast-dot" aria-hidden />
      <p className="activity-toast-text">{m.text}</p>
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
