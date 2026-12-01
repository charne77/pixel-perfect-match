import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { blankContent, emptyWorkspace, makeDraft, parseWorkspace, STORAGE_KEY, type Draft, type ToolContent, type ToolKind, type Tone, type Workspace } from "@/lib/workspace";

type WorkspaceContextValue = {
  workspace: Workspace;
  ready: boolean;
  updateTool: (kind: ToolKind, patch: Partial<ToolContent>) => void;
  newDraft: (kind: ToolKind) => void;
  saveDraft: (kind: ToolKind) => boolean;
  openDraft: (draft: Draft) => void;
  deleteDraft: (id: string) => void;
  setRemember: (value: boolean) => void;
  setDefaultTone: (tone: Tone) => void;
  clearWorkspace: () => void;
};
const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<Workspace>(emptyWorkspace);
  const [ready, setReady] = useState(false);
  const [storageFailed, setStorageFailed] = useState(false);
  useEffect(() => {
    try { setWorkspace(parseWorkspace(localStorage.getItem(STORAGE_KEY))); }
    catch { setStorageFailed(true); toast.error("Device storage is unavailable. Your work will last for this session only."); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || storageFailed) return;
    try {
      if (workspace.remember) localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
      else localStorage.removeItem(STORAGE_KEY);
    } catch { setStorageFailed(true); toast.error("Your browser could not save this workspace. Keep a copy of important work."); }
  }, [workspace, ready, storageFailed]);
  function updateTool(kind: ToolKind, patch: Partial<ToolContent>) {
    setWorkspace(current => ({ ...current, tools: { ...current.tools, [kind]: { ...current.tools[kind], ...patch } } }));
  }
  function saveDraft(kind: ToolKind) {
    const content = workspace.tools[kind];
    if (!content.input.trim() && !content.output.trim()) { toast.error("Add some notes or text before saving a draft."); return false; }
    const id = content.draftId ?? crypto.randomUUID();
    const draft = makeDraft(kind, content, id, new Date().toISOString());
    setWorkspace(current => ({ ...current, drafts: [draft, ...current.drafts.filter(item => item.id !== id)], tools: { ...current.tools, [kind]: { ...content, draftId: id } } }));
    toast.success("Draft saved to your workspace.");
    return true;
  }
  return <WorkspaceContext.Provider value={{ workspace, ready, updateTool, saveDraft,
    newDraft: kind => setWorkspace(current => ({ ...current, tools: { ...current.tools, [kind]: blankContent(current.defaultTone) } })),
    openDraft: draft => updateTool(draft.kind, { input: draft.input, output: draft.output, recipient: draft.recipient, tone: draft.tone, draftId: draft.id }),
    deleteDraft: id => { setWorkspace(current => ({ ...current, drafts: current.drafts.filter(draft => draft.id !== id), tools: Object.fromEntries(Object.entries(current.tools).map(([kind, content]) => [kind, content.draftId === id ? { ...content, draftId: null } : content])) as Record<ToolKind, ToolContent> })); toast.success("Draft deleted."); },
    setRemember: remember => setWorkspace(current => ({ ...current, remember })),
    setDefaultTone: defaultTone => setWorkspace(current => ({ ...current, defaultTone })),
    clearWorkspace: () => { setWorkspace(emptyWorkspace()); toast.success("Workspace cleared."); },
  }}>{children}</WorkspaceContext.Provider>;
}
export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("Workspace provider is required.");
  return context;
}