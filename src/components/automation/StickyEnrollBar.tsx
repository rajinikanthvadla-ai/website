"use client";

import { LINKS } from "@/lib/constants";
import { AI_AUTOMATION_PRICE } from "@/lib/ai-automation-content";

export default function StickyEnrollBar() {
  return (
    <div data-sticky-cta="lg" className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex gap-2 max-w-lg mx-auto items-center">
        <span className="text-slate-900 font-bold text-sm shrink-0">{AI_AUTOMATION_PRICE}</span>
        <a
          href="#enroll"
          className="flex-1 text-center bg-[#603be3] text-white py-3 rounded-lg text-sm font-bold"
        >
          Enroll
        </a>
        <a
          href={LINKS.whatsappAutomation}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center bg-[#15803d] text-white py-3 rounded-lg text-sm font-bold"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
