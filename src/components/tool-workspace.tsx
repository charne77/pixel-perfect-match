import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateWithAI } from "@/lib/ai.functions";
import { AlertCircle, ArrowLeft, Loader2, ArrowUpRight, Check, Copy, Download, FileText, Mail, MessageSquareText, Plus, Save, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/components/workspace-provider";
import { toolInfo, tones, type ToolKind } from "@/lib/workspace";

const icons = { email: Mail, meeting: MessageSquareText, research: Search };
export function ToolWorkspace({ kind }: { kind: ToolKind }) {
  const { workspace, updateTool, newDraft, saveDraft, ready } = useWorkspace();
  const data = workspace.tools[kind];
  const info = toolInfo[kind];
  const Icon = icons[kind];
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);
  const [confirmNew, setConfirmNew] = useState(false);
  const [generating, setGenerating] = useState(false);
  const generateFn = useServerFn(generateWithAI);
  async function generate() {
    if (!data.input.trim()) { setError("Please add your input before generating a response."); return; }
    setError(""); setGenerating(true);
    try {
      const result = await generateFn({ data: { kind, input: data.input, tone: data.tone, recipient: data.recipient } });
      if (result.error) setError(result.error);
      else { updateTool(kind, { output: result.text }); setCopied(false); toast.success("Draft ready. Review it before sharing."); }
    } catch { setError("Something went wrong while generating. Your input is kept; please try again."); }
    finally { setGenerating(false); }
  }
  async function copyOutput() {
    setCopying(true);
    try { await navigator.clipboard.writeText(data.output); setCopied(true); toast.success("Copied to clipboard."); }
    catch { toast.error("Clipboard access was blocked. Select and copy your text manually."); }
    finally { setCopying(false); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([data.output], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = `${kind}-draft.txt`; link.click(); URL.revokeObjectURL(url);
  }
  return <div className="page-enter">
    <Link to="/" className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"><ArrowLeft size={14} />Back to dashboard</Link>
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4"><div className="flex items-center gap-4"><div className={`tool-symbol ${kind}`}><Icon size={23} strokeWidth={1.5} /></div><div><h1 className="font-display text-3xl">{info.name}</h1><p className="mt-2 text-sm text-muted-foreground">{info.description}</p></div></div><Button variant="outline" onClick={() => { if (data.input || data.output) setConfirmNew(true); else newDraft(kind); }}><Plus />New draft</Button></div>
    {confirmNew && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-input bg-secondary p-4"><p className="text-sm">Start fresh? Save your current changes first if you want to keep them.</p><div className="flex gap-2"><Button variant="ghost" size="sm" onClick={() => setConfirmNew(false)}>Cancel</Button><Button size="sm" onClick={() => { newDraft(kind); setConfirmNew(false); setError(""); }}>Start fresh</Button></div></div>}
    <div className="mb-7 flex items-start gap-3 border-l-2 border-gold bg-gold-soft px-4 py-3"><Sparkles size={17} className="mt-0.5 shrink-0 text-gold" /><p className="text-xs leading-relaxed text-muted-foreground">AI is connected. Generated drafts replace the text in “Your draft” — always review facts, names, and dates before sharing.</p></div>
    <div className="grid items-stretch gap-6 xl:grid-cols-2">
      <section className="tool-panel"><div className="panel-heading"><h2 className="text-sm font-semibold">Your input</h2><Button variant="ghost" size="sm" onClick={() => { updateTool(kind, { input: info.example }); setError(""); }}>Try an example<ArrowUpRight /></Button></div><div className="space-y-6 p-6">
        {kind === "email" && <div><label htmlFor="recipient" className="mb-2 block text-xs font-medium">Who is it for? <span className="font-normal text-muted-foreground">(optional)</span></label><Input id="recipient" placeholder="e.g. a client, your team, a hiring manager" value={data.recipient} onChange={event => updateTool(kind, { recipient: event.target.value })} /></div>}
        <div><label htmlFor="tool-input" className="mb-2 block text-xs font-medium">{info.inputLabel}</label><Textarea id="tool-input" className="min-h-56 resize-y leading-relaxed shadow-none" placeholder={info.placeholder} value={data.input} onChange={event => { updateTool(kind, { input: event.target.value }); setError(""); }} /><div className="mt-2 text-right text-[10px] text-muted-foreground">{data.input.length.toLocaleString()} characters</div></div>
        {kind === "email" && <fieldset><legend className="mb-2 text-xs font-medium">Choose a tone</legend><div className="flex flex-wrap gap-2">{tones.map(tone => <Button key={tone} variant="tone" data-selected={data.tone === tone} aria-pressed={data.tone === tone} onClick={() => updateTool(kind, { tone })} className="flex-1">{tone}</Button>)}</div></fieldset>}
        {error && <div role="alert" className="flex gap-2 rounded-md bg-gold-soft p-3 text-xs leading-relaxed"><AlertCircle size={16} className="shrink-0 text-gold" />{error}</div>}
        <Button className="w-full" size="lg" disabled={!ready || generating} onClick={generate}>{generating ? <><Loader2 className="animate-spin" />Generating…</> : <><Sparkles />{info.action}<ArrowUpRight /></>}</Button>
        <p className="text-center text-[10px] text-muted-foreground">Secure AI connection · No credentials stored in this browser</p>
      </div></section>
      <section className="tool-panel flex flex-col"><div className="panel-heading"><h2 className="flex items-center gap-2 text-sm font-semibold"><FileText size={16} className="text-muted-foreground" />Your draft</h2><span className="text-[10px] text-muted-foreground">Editable</span></div><div className="flex flex-1 flex-col p-6"><Textarea aria-label="Your editable draft" className="min-h-80 flex-1 resize-y border-0 bg-muted/50 p-4 leading-relaxed shadow-none" placeholder={kind === "meeting" ? "Your summary will appear here.\n\nSummary\nKey decisions\nAction items · Owner · Deadline" : "A little space for your next great draft.\n\nGenerate with AI, or write and paste your own text here."} value={data.output} onChange={event => { updateTool(kind, { output: event.target.value }); setCopied(false); }} /><div className="mt-5 flex flex-wrap justify-between gap-3"><Button variant="outline" disabled={!ready || (!data.input.trim() && !data.output.trim())} onClick={() => saveDraft(kind)}><Save />Save draft</Button><div className="flex gap-2"><Button variant="ghost" size="icon" title="Download draft" aria-label="Download draft" disabled={!data.output.trim()} onClick={download}><Download /></Button><Button variant="outline" disabled={!data.output.trim() || copying} onClick={copyOutput}>{copied ? <Check /> : <Copy />}{copying ? "Copying…" : copied ? "Copied" : "Copy text"}</Button></div></div><p className="mt-4 text-[10px] leading-relaxed text-muted-foreground">Review facts, names, and dates before sharing. Never include sensitive workplace information.</p></div></section>
    </div>
  </div>;
}