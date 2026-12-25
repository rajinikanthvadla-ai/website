import { MLOPS_MASTERCLASS_SYLLABUS as modules, MLOPS_PHASES as phases } from "./masterclass-syllabus";
import labs from "./platform-labs.json";
export { CLOUD_AI_SERVICE_MAP } from "./masterclass-syllabus";

export const MLOPS_PHASES = phases.map(p => p.phase === 4 ? { ...p, label: "AgenticOps and AIOps" } : p);

export const MLOPS_MASTERCLASS_SYLLABUS = modules.map(m => {
  const { extra, tools, ...plan } = labs[m.module - 1];
  // Teach hardware before sizing, data before training and agent concepts before deployment.
  const before = ({1: m.sections.length, 2: 2, 3: 1, 5: 4, 6: 0, 7: 1} as Record<number,number>)[m.module] ?? 0;
  const sections = [...m.sections];
  if(m.module===6) {
    sections.splice(0,0,...extra.slice(0,2));
    sections.splice(sections.findIndex(s=>s.title.includes("Serving with vLLM"))+1,0,extra[2]);
  } else if (m.module===3) {
    sections.splice(before,0,extra[0]);
    sections.splice(sections.findIndex(s=>s.title==="Serving")+1,0,extra[1]);
  } else if (m.module===7) {
    sections.splice(before,0,extra[0]);
    sections.push(extra[1]);
  } else sections.splice(before,0,...extra);
  return {...m,...plan,sections,tools:[...new Set([...tools,...m.tools,...(m.module===8 ? ["AgenticOps"] : [])])]};
});
