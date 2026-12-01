export type ToolKind = "email" | "meeting" | "research";
export type Tone = "Formal" | "Friendly" | "Persuasive";
export const tones: Tone[] = ["Formal", "Friendly", "Persuasive"];
export const STORAGE_KEY = "workplace-assistant-v1";
export type ToolContent = { input: string; output: string; recipient: string; tone: Tone; draftId: string | null };
export type Draft = ToolContent & { id: string; kind: ToolKind; title: string; updatedAt: string };
export type Workspace = { remember: boolean; defaultTone: Tone; drafts: Draft[]; tools: Record<ToolKind, ToolContent> };
export const blankContent = (tone: Tone = "Formal"): ToolContent => ({ input: "", output: "", recipient: "", tone, draftId: null });
export const emptyWorkspace = (): Workspace => ({ remember: true, defaultTone: "Formal", drafts: [], tools: { email: blankContent(), meeting: blankContent(), research: blankContent() } });
export function isTone(value: unknown): value is Tone { return value === "Formal" || value === "Friendly" || value === "Persuasive"; }
function isContent(value: unknown): value is ToolContent {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item['input'] === "string" && typeof item['output'] === "string" && typeof item['recipient'] === "string" && isTone(item['tone']) && (item['draftId'] === null || typeof item['draftId'] === "string");
}
function isDraft(value: unknown): value is Draft {
  if (!isContent(value)) return false;
  const item = value as unknown as Record<string, unknown>;
  return typeof item['id'] === "string" && typeof item['title'] === "string" && typeof item['updatedAt'] === "string" && !Number.isNaN(Date.parse(item['updatedAt'])) && (item['kind'] === "email" || item['kind'] === "meeting" || item['kind'] === "research");
}
export function parseWorkspace(raw: string | null): Workspace {
  if (!raw) return emptyWorkspace();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyWorkspace();
    const data = parsed as Record<string, unknown>;
    const tools = data['tools'];
    if (!tools || typeof tools !== "object") return emptyWorkspace();
    const content = tools as Record<string, unknown>;
    if (typeof data['remember'] !== "boolean" || !isTone(data['defaultTone']) || !Array.isArray(data['drafts']) || !data['drafts'].every(isDraft) || !isContent(content['email']) || !isContent(content['meeting']) || !isContent(content['research'])) return emptyWorkspace();
    return { remember: data['remember'], defaultTone: data['defaultTone'], drafts: data['drafts'], tools: { email: content['email'], meeting: content['meeting'], research: content['research'] } };
  } catch { return emptyWorkspace(); }
}
export function makeDraft(kind: ToolKind, content: ToolContent, id: string, now: string): Draft {
  const firstLine = (content.input.trim() || content.output.trim()).split('\n')[0] ?? "Untitled draft";
  return { ...content, id, draftId: id, kind, title: firstLine.slice(0, 70), updatedAt: now };
}
export const toolInfo = {
  email: { title: "Email Generator", name: "Smart Email Generator", label: "Email", path: "/email-generator", description: "The right words, for every conversation.", cardDescription: "Turn your thoughts into polished emails that sound like you.", inputLabel: "What would you like to say?", placeholder: "Describe your email, who it’s for, and what you want to achieve…", action: "Generate email", example: "Write a follow-up email to a client after our proposal meeting. Thank them for their time, ask if they have any questions, and suggest a call next Tuesday." },
  meeting: { title: "Meeting Summarizer", name: "Meeting Notes Summarizer", label: "Meeting", path: "/meeting-summarizer", description: "Less note-taking. More moving forward.", cardDescription: "Bring clarity to meeting notes, decisions, and next steps.", inputLabel: "Your meeting notes", placeholder: "Paste notes or a transcript. Include names and dates for clearer action items…", action: "Summarize meeting", example: "Project planning — 1 December\nAlex will send the updated proposal by Friday. Priya will review the budget by 8 December. The team agreed to launch the pilot in January. The final launch date is still undecided." },
  research: { title: "Research Assistant", name: "AI Research Assistant", label: "Research", path: "/research-assistant", description: "Find the signal. Leave the noise.", cardDescription: "Explore ideas and turn complex information into clear insights.", inputLabel: "A topic or article to explore", placeholder: "Enter a research topic or paste an article you’d like to understand…", action: "Explore topic", example: "Explore the benefits and challenges of a four-day working week for a small professional services team. Focus on productivity, client coverage, and practical steps for a three-month pilot." },
} as const;
export function pageHead(title: string, description: string) {
  const fullTitle = `${title} · AI Workplace Productivity Assistant`;
  return { meta: [{ title: fullTitle }, { name: "description", content: description }, { property: "og:title", content: fullTitle }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}