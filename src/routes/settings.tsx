import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HardDrive, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useWorkspace } from "@/components/workspace-provider";
import { pageHead, tones } from "@/lib/workspace";
export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Manage browser storage, draft preferences, and AI connection status for your workplace assistant."),
  component: SettingsPage,
});
function SettingsPage() {
  const { workspace, setRemember, setDefaultTone, clearWorkspace } = useWorkspace();
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmStorage, setConfirmStorage] = useState(false);
  return <div className="page-enter max-w-4xl"><p className="mb-3 text-[10px] font-semibold tracking-widest text-muted-foreground">MAKE IT YOURS</p><h1 className="font-display text-3xl">Workspace settings</h1><p className="mt-2 text-sm text-muted-foreground">A few preferences for a smoother working day.</p>
    <section className="mt-10 border-b border-border pb-8"><h2 className="flex items-center gap-2 text-base font-semibold"><HardDrive size={18} className="text-primary" />On this device</h2><div className="mt-6 flex items-start justify-between gap-6"><div><label htmlFor="remember-workspace" className="text-sm font-medium">Save workspace in this browser</label><p className="mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground">Keep your inputs, saved drafts, and preferences between visits. Anyone using this browser profile may be able to access them. Don’t store sensitive information.</p></div><Switch id="remember-workspace" checked={workspace.remember} onCheckedChange={value => { if (!value) setConfirmStorage(true); else setRemember(true); }} /></div>
    {confirmStorage && <div className="mt-5 border-l-2 border-gold bg-gold-soft p-4"><p className="text-sm">Turning this off removes saved browser data. Your current work stays available until you leave this session.</p><div className="mt-3 flex gap-2"><Button size="sm" variant="outline" onClick={() => setConfirmStorage(false)}>Keep saving</Button><Button size="sm" onClick={() => { setRemember(false); setConfirmStorage(false); }}>Turn off saving</Button></div></div>}
    </section>
    <section className="border-b border-border py-8"><h2 className="text-base font-semibold">Writing preferences</h2><p className="mt-4 text-sm font-medium">Default email tone</p><p className="mt-1 text-xs text-muted-foreground">Applied when you start a new email draft.</p><div className="mt-4 flex flex-wrap gap-3">{tones.map(tone => <Button variant="tone" key={tone} data-selected={tone === workspace.defaultTone} aria-pressed={tone === workspace.defaultTone} onClick={() => setDefaultTone(tone)}>{tone}</Button>)}</div></section>
    <section className="border-b border-border py-8"><div className="flex items-center justify-between gap-4"><h2 className="flex items-center gap-2 text-base font-semibold"><Sparkles size={18} className="text-gold" />AI connection</h2><span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="status-dot" />Not connected</span></div><p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">This is a frontend-only workspace. No AI provider is connected, and generation will not produce a response. Real AI requires a secure connection that keeps private credentials out of your browser.</p><p className="mt-3 text-xs text-muted-foreground">To enable it, ask for a secure AI connection in the Lovable chat.</p></section>
    <section className="py-8"><h2 className="text-base font-semibold">Clear workspace</h2><p className="mt-3 text-xs leading-relaxed text-muted-foreground">Remove all {workspace.drafts.length} saved drafts, current inputs, and preferences from this workspace. This cannot be undone.</p>{confirmClear ? <div className="mt-4 flex flex-wrap gap-3"><Button variant="outline" onClick={() => setConfirmClear(false)}>Cancel</Button><Button variant="destructive" onClick={() => { clearWorkspace(); setConfirmClear(false); }}><Trash2 />Yes, clear everything</Button></div> : <Button className="mt-4" variant="outline" onClick={() => setConfirmClear(true)}><Trash2 />Clear all workspace data</Button>}</section>
    <div className="mt-3 flex items-start gap-3 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground"><ShieldCheck size={18} className="shrink-0 text-primary" /><p>Responsible AI starts with a thoughtful review. Check facts and decisions, protect confidential information, and keep a human in the loop.</p></div>
  </div>;
}