import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import InternationalGuide from "@/components/InternationalGuide";

const en = SITE.url + "/global-training/";
const es = SITE.url + "/es/curso-ingenieria-ia/";
const title = "Curso de ingeniería de IA, MLOps y LLMOps en línea";
const description = "Despliega modelos en Kubernetes y crea agentes de IA. Consulta horarios para México y Latinoamérica, precios en dólares y una práctica gratuita. Clases en inglés.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: es, languages: { en, es, "x-default": en } },
  openGraph: { title, description, url: es, locale: "es_MX", type: "website" },
};
export default function SpanishGuide() { return <InternationalGuide spanish />; }
