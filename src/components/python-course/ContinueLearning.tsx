"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CourseWeek } from "@/lib/python-course/weeks";
import { getContinueLesson } from "@/lib/python-course/code-storage";
import { readCourseProgress } from "@/lib/python-course/progress";

type Today = { slug: string; title: string; minutes: number; week: CourseWeek; done: number; started: boolean };

function pickToday(weeks: CourseWeek[]): Today {
  const completed = new Set(readCourseProgress().completed);
  const all = weeks.flatMap((week) => week.lessons.map((lesson) => ({ ...lesson, week })));
  const saved = getContinueLesson();
  const lesson =
    all.find((item) => item.slug === saved?.slug && !completed.has(item.slug)) ??
    all.find((item) => !completed.has(item.slug)) ??
    all[all.length - 1];
  return {
    slug: lesson.slug,
    title: lesson.title,
    minutes: lesson.minutes,
    week: lesson.week,
    done: lesson.week.lessons.filter((item) => completed.has(item.slug)).length,
    started: completed.size > 0 || Boolean(saved),
  };
}

/** "Today" card: which week you are in and the one lesson to do now. */
export default function ContinueLearning({ weeks }: { weeks: CourseWeek[] }) {
  const first = weeks[0].lessons[0];
  const [today, setToday] = useState<Today>({ ...first, week: weeks[0], done: 0, started: false });

  useEffect(() => setToday(pickToday(weeks)), [weeks]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-[13px] font-semibold text-slate-600">
        Week {today.week.number} · {today.done} of {today.week.lessons.length} done
      </p>
      <p className="mt-1 text-[16px] font-bold leading-snug text-slate-900">
        {today.started ? "Today" : "Start here"}: {today.title} · {today.minutes} min
      </p>
      <Link
        href={`/python-course/${today.slug}/`}
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-[#c2410c] px-4 text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(194,65,12,0.28)] hover:bg-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
      >
        {today.started ? "Continue" : "Start lesson 1"} &rarr;
      </Link>
      <p className="mt-3 text-[13px] text-slate-600">
        No signup. Your place saves on this device.{" "}
        <Link href="/python-course/certificate/" className="font-semibold text-blue-700 hover:underline">
          Certificate
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/python-course/challenge/" className="font-semibold text-blue-700 hover:underline">
          Daily practice
        </Link>
      </p>
    </div>
  );
}
