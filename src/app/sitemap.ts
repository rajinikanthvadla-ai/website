import type { MetadataRoute } from "next";
import { ROADMAP_SLUGS } from "@/lib/roadmaps";
import { getSkillSlugs, COMPARE_SLUGS } from "@/lib/knowledge-graph";
import { RESUME_ROLES } from "@/lib/resume-roles";
import { PYTHON_LESSON_SLUGS, PRACTICE_TOPIC_SLUGS } from "@/lib/python-course";
import { getAllArticles } from "@/lib/blog";
import { PRICING_LAST_UPDATED } from "@/lib/constants";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://rajinikanthvadla.com";
  // Omit lastmod when a page has no reliable content date.
  const courseUpdate = "2026-12-23";
  // Real content dates for money pages. A build-time "now" on every URL teaches Google to ignore lastmod.
  const pricing = new Date(PRICING_LAST_UPDATED).toISOString();
  const articles = await getAllArticles();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: courseUpdate, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/syllabus/`, lastModified: pricing, changeFrequency: "weekly", priority: 0.98 },
    { url: `${base}/interview-questions/`, changeFrequency: "weekly", priority: 0.96 },
    { url: `${base}/courses/`, lastModified: courseUpdate, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/enroll/`, lastModified: courseUpdate, changeFrequency: "daily", priority: 0.99 },
    { url: `${base}/refund-policy/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/work-with-me/`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/projects/`, lastModified: courseUpdate, changeFrequency: "weekly", priority: 0.93 },
    { url: `${base}/news/`, changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/student-guide/`, changeFrequency: "weekly", priority: 0.94 },
    { url: `${base}/architecture/`, changeFrequency: "weekly", priority: 0.93 },
    { url: `${base}/whiteboard/`, changeFrequency: "weekly", priority: 0.86 },
    { url: `${base}/roadmap/`, changeFrequency: "weekly", priority: 0.92 },
    { url: `${base}/universe/`, changeFrequency: "weekly", priority: 0.98 },
    { url: `${base}/path/`, lastModified: courseUpdate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/compare/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/courses/fde/`, lastModified: courseUpdate, changeFrequency: "daily", priority: 0.99 },
    { url: `${base}/courses/ai-automation/`, lastModified: courseUpdate, changeFrequency: "daily", priority: 0.99 },
    { url: `${base}/mlops-aiops-masterclass/`, lastModified: courseUpdate, changeFrequency: "daily", priority: 0.99 },
    { url: `${base}/es/curso-ingenieria-ia/`, lastModified: courseUpdate },
    { url: `${base}/global-training/`, lastModified: courseUpdate, changeFrequency: "weekly", priority: 0.97 },
    { url: `${base}/free-career-call/`, lastModified: courseUpdate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy-policy/`, lastModified: courseUpdate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/resume-prep/`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/genai-course/`, changeFrequency: "daily", priority: 0.96 },
    { url: `${base}/ai-agents-course/`, changeFrequency: "daily", priority: 0.96 },
    { url: `${base}/aiops-training/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/ai-tools-productivity/`, changeFrequency: "weekly", priority: 0.88 },
    { url: `${base}/mentorship/`, changeFrequency: "daily", priority: 0.96 },
    { url: `${base}/community/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/`, lastModified: "2026-12-18", changeFrequency: "daily", priority: 0.85 },
    { url: `${base}/ai-labs/`, changeFrequency: "weekly", priority: 0.94 },
    { url: `${base}/devops-labs/`, changeFrequency: "weekly", priority: 0.94 },
    { url: `${base}/python-course/`, changeFrequency: "weekly", priority: 0.97 },
    { url: `${base}/python-course/playground/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/python-course/challenge/`, changeFrequency: "daily", priority: 0.92 },
    { url: `${base}/python-course/certificate/`, changeFrequency: "weekly", priority: 0.91 },
  ];

  const pythonLessonRoutes: MetadataRoute.Sitemap = PYTHON_LESSON_SLUGS.map((slug) => ({
    url: `${base}/python-course/${slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.86,
  }));

  const pythonTopicRoutes: MetadataRoute.Sitemap = PRACTICE_TOPIC_SLUGS.map((slug) => ({
    url: `${base}/python-course/learn/${slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.88,
  }));

  const roadmapRoutes: MetadataRoute.Sitemap = ROADMAP_SLUGS.map((slug) => ({
    url: `${base}/roadmap/${slug}/`,
    lastModified: slug === "fde-engineer" ? courseUpdate : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.88,
  }));

  const skillRoutes: MetadataRoute.Sitemap = getSkillSlugs().map((slug) => ({
    url: `${base}/skills/${slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.87,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPARE_SLUGS.map((slug) => ({
    url: `${base}/compare/${slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.86,
  }));

  const blogRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/blog/${a.slug}/`,
    lastModified: new Date(a.date).toISOString(),
    changeFrequency: "weekly" as const,
    priority: a.slug === "forward-deployed-ai-engineering-course-india" ? 0.96 : 0.75,
  }));

  const resumeRoutes: MetadataRoute.Sitemap = RESUME_ROLES.map((r) => ({
    url: `${base}/resume-prep/${r.slug}/`,
    changeFrequency: "weekly" as const,
    priority: r.traffic === "ultra" ? 0.93 : 0.9,
  }));

  return [
    ...staticRoutes,
    ...pythonLessonRoutes,
    ...pythonTopicRoutes,
    ...resumeRoutes,
    ...roadmapRoutes,
    ...skillRoutes,
    ...compareRoutes,
    ...blogRoutes,
  ];
}
