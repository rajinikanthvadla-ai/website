// Inspect the HTML that a crawler receives from GitHub Pages, without JavaScript.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const origin = "https://rajinikanthvadla.com";
const read = (path) => readFileSync(`out/${path}`, "utf8");
const page = (url) => {
  const target = new URL(url);
  assert.equal(target.origin, origin, url);
  assert(target.pathname.endsWith("/") && target.origin + target.pathname === url, url);
  return read(target.pathname.slice(1) + "index.html").split("<script>self.__next_f")[0];
};

const urls = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
const indexed = new Set(urls);
assert.equal(indexed.size, urls.length, "Duplicate URL in sitemap");
const courses = ["/mlops-aiops-masterclass/", "/courses/ai-automation/", "/courses/fde/"];
for (const path of ["/", "/courses/", "/syllabus/", "/mentorship/", ...courses]) {
  assert(indexed.has(origin + path), `Missing sitemap entry for ${path}`);
}
const data = new Map();
for (const url of urls) {
  const html = page(url);
  assert.match(html, /<title>[^<]+<\/title>/, url);
  assert.match(html, /<meta name="description" content="[^"]+"/, url);
  assert.doesNotMatch(html, /<meta (?:name="(?:robots|googlebot)"[^>]*noindex|http-equiv="refresh")/i, url);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.deepEqual(canonicals.map(([, href]) => href), [url], `Canonical mismatch on ${url}`);
  const scripts = html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs);
  data.set(url, Array.from(scripts, ([, json]) => JSON.parse(json)));
}

const catalog = origin + "/courses/";
const list = data.get(catalog).find((item) => item["@type"] === "ItemList");
assert.deepEqual(list?.itemListElement.map(({ url, position }) => [url, position]),
  courses.map((path, index) => [origin + path, index + 1]), "Course list mismatch");
for (const path of courses) {
  const url = origin + path;
  assert(page(catalog).includes(`href="${path}"`), `Missing course link for ${path}`);
  assert(data.get(url).some((item) => item["@type"] === "Course" && item.url === url &&
    item.name && item.description && item.provider), `Check course metadata on ${path}`);
}

const redirects = {
  "/agentic-fde/": "/courses/fde/",
  "/courses/mlops-masterclass/": "/mlops-aiops-masterclass/",
  "/courses/ai-agents-genai/": "/ai-agents-course/",
  "/resume-prep/mlops-engineer/": "/resume-prep/mlops-engineer-resume/",
  "/resume-prep/ai-engineer/": "/resume-prep/ai-engineer-resume/",
};
for (const [from, to] of Object.entries(redirects)) {
  const html = page(origin + from);
  assert(indexed.has(origin + to), `Missing destination for ${from}`);
  assert(html.includes(`rel="canonical" href="${origin + to}"`) &&
    html.includes(`http-equiv="refresh" content="0;url=${origin + to}"`) &&
    html.includes(`href="${to}"`), `Check redirect for ${from}`);
}
console.log(`SEO checked ${urls.length} sitemap pages, ${courses.length} courses and ${Object.keys(redirects).length} legacy links.`);

for (const guide of ["ai.txt", "llms.txt", "llms-full.txt"]) {
  const paths = new Set(Array.from(read(guide).matchAll(/https:\/\/rajinikanthvadla\.com(\/[a-z0-9/-]+\/)(?=[\s)#.,|]|$)/gi), ([, path]) => path));
  for (const path of paths) {
    assert(indexed.has(origin + path), `Check public link in ${guide}: ${path}`);
  }
}

for (const path of [...courses, "/projects/"]) {
  const html = page(origin + path);
  assert(html.includes('id="free-preview"') && html.includes('id="practice-body"'), `Missing practice on ${path}`);
}
for (const path of ["/", "/courses/"]) {
  assert(page(origin + path).includes('href="/path/"'), `Check assessment link on ${path}`);
}
assert(page(origin + "/roadmap/fde-engineer/").includes('href="/courses/fde/#free-preview"'), "Missing FDE roadmap lesson link");

for (const route of ["/global-training/", "/es/curso-ingenieria-ia/"]) {
  assert(indexed.has(origin + route), "Missing planner in sitemap");
  const html = page(origin + route);
  for (const [lang, link] of [["en","/global-training/"], ["es","/es/curso-ingenieria-ia/"], ["x-default","/global-training/"]]) {
    assert(html.toLowerCase().includes(`hreflang="${lang}" href="${origin + link}"`), "Check alternates on " + route);
  }
  assert(html.includes('id="rv-city"') && html.includes("America/Mexico_City"), "Missing schedule");
}
const live = page(origin + "/mlops-aiops-masterclass/");
for (const id of ["full-syllabus", "recording-plan", "free-preview"]) assert(live.includes(`id="${id}"`));
assert(live.includes("2027-01-06") && !/9:45 PM IST|Mon-Fri evenings IST|20:00-21:45/.test(live), "Check live class start time");

for (const path of ["/mlops-aiops-masterclass/", "/syllabus/"]) {
  const html = page(origin+path);
  for(const term of ["XGBoost","Amazon Bedrock Knowledge Bases","AgentCore Runtime","Strands Agents SDK","Azure AI Foundry","Backstage","CUDA","DCGM","Architecture review","/ai-platform-engineering-syllabus.pdf"]){
    assert(html.includes(term), path + " missing " + term);
  }
  for(let n=1;n<=11;n++) assert(html.includes('id="module-'+n+'"'), "Missing module "+n);
}
assert(live.includes("P5M") && live.includes("2027-01-06T06:30:00+05:30"), "Check cohort dates");
assert(read("ai-platform-engineering-syllabus.pdf").startsWith("%PDF"), "Missing PDF");

for (const html of [live,page(origin+"/syllabus/")]) {
  assert.equal((html.match(/class="platformReader"/g)||[]).length, 1, "Keep the curriculum together");
  assert(html.includes('class="platformReader"><div class="outlineDesk"'), "Do not split the reader into sidebar columns");
  assert(html.includes('aria-label="Filter curriculum by month"') && html.includes('data-month="5"'));
  assert.equal((html.match(/class="lessonLab"/g)||[]).length, 49);
  assert.equal((html.match(/class="labDecision"/g)||[]).length, 11);
}
