"use client";

import { usePathname } from "next/navigation";
import { LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname.startsWith("/python-course") || pathname.startsWith("/whiteboard")) return null;
  // These pages have their own fixed pay bar on phones.
  const hasPayBar = pathname.startsWith("/mlops-aiops-masterclass") || pathname.startsWith("/enroll");

  return (
    <a
      href={LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-600 rounded-2xl items-center justify-center text-white shadow-lg hover:bg-emerald-700 transition-colors ${hasPayBar ? "hidden lg:flex" : "flex"}`}
      title="Chat on WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
