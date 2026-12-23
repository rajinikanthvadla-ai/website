import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import InternationalGuide from "@/components/InternationalGuide";

const en = SITE.url + "/global-training/";
const es = SITE.url + "/es/curso-ingenieria-ia/";
const title = "Online AI Platform Engineering Course | Local class times";
const description = "Deploy LLMs, build AI agents and practice MLOps with Rajinikanth Vadla. Check the January 2027 start in your city, try a lesson and compare live and recorded options.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: en, languages: { en, es, "x-default": en } },
  openGraph: { title, description, url: en, locale: "en_US", type: "website" },
};
export default function GlobalTraining() { return <InternationalGuide />; }
