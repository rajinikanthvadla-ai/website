"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { ActivityStats } from "@/lib/cms";
import { buildRealActivityMessages, type ToastMessage } from "@/lib/activity-display";

/**
 * Bottom-left activity card.
 * Shows aggregate counts from the database. Hides when there is no data.
 */

const FIRST_DELAY = 9000;
const SHOW_FOR = 6000;
const GAP = 10000;
const MAX_PER_VISIT = 6;
const DISMISS_KEY = "rv_activity_off";

export default function ActivityToast({
  stats,
}: {
  stats: ActivityStats | null;
}) {
  const pathname = usePathname() || "/";
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [off, setOff] = useState(true);
  // Hidden only on private/admin and form pages.
  const quietPath = /^\/(admin|student-feedback|whiteboard)(\/|$)/.test(pathname);

  const messages = useMemo<ToastMessage[]>(
    () => buildRealActivityMessages(stats),
    [stats],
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
    if (quietPath || off || !messages.length) return;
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
  }, [quietPath, off, messages]);

  if (off || index < 0) return null;
  const m = messages[index];
  if (!m) return null;

  return (
    <div className={`activity-toast${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <span className="activity-toast-dot" aria-hidden />
      <p className="activity-toast-text">
        {m.text}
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
