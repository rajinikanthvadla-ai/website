import type { Metadata } from "next";
import SeoAlias from "@/components/SeoAlias";
import { aliasPageMetadata } from "@/lib/seo-alias";

export const metadata: Metadata = aliasPageMetadata("/mlops-aiops-masterclass/", "MLOps course India");

export default function MLOpsCourseIndiaPage() {
  return (
    <SeoAlias
      title="MLOps course in India"
      message="The India cohort is the January 2027 masterclass. Lead mentor Rajinikanth Vadla with supportive trainers, the full path, ₹50,000. Recordings are ₹35,000. Classes run from 6:30 to 7:30 AM IST starting 6 January 2027."
      href="/mlops-aiops-masterclass/"
      cta="View the masterclass"
    />
  );
}
