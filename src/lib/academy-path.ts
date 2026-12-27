// The same course routes power the advisor, practice labs and enquiry context.
export const tracks = {
  platform: { name: "AI Platform Engineering Masterclass", path: "/mlops-aiops-masterclass/", format: "Live or recorded · 5 months", topic: "AI Platform" },
  automation: { name: "AI-Powered Automation", path: "/courses/ai-automation/", format: "Live online · 2 months", topic: "AI automation" },
  fde: { name: "Forward Deployed AI Engineering", path: "/courses/fde/", format: "Self-paced at launch · Free waitlist", topic: "FDE" },
} as const;
export type Track = keyof typeof tracks;
export type CallContext = { goal: string; topic: string; background?: string; source?: "academy guide" };

export function requestCall(context: CallContext) {
  window.dispatchEvent(new CustomEvent("career-open", { detail: context }));
}
