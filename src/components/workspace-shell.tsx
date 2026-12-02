import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronRight, LayoutDashboard, Mail, Menu, MessageSquareText, Search, Settings, ShieldCheck, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Email Generator", path: "/email-generator", icon: Mail },
  { label: "Meeting Summarizer", path: "/meeting-summarizer", icon: MessageSquareText },
  { label: "Research Assistant", path: "/research-assistant", icon: Search },
] as const;
export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const page = navigation.find(item => item.path === pathname)?.label ?? "Settings";
  return <div className="workspace-shell">
    {menuOpen && <div className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    <aside className={`workspace-sidebar ${menuOpen ? "is-open" : ""}`} aria-label="Workspace sidebar">
      <div className="flex items-center gap-3">
        <Link to="/" aria-label="Workspace home" onClick={() => setMenuOpen(false)} className="brand-mark"><Sparkles size={22} strokeWidth={1.6} /></Link>
        <div><div className="font-display text-xl font-semibold">Workplace<span className="text-primary">.</span></div><div className="mt-0.5 text-[10px] text-muted-foreground">YOUR AI PRODUCTIVITY ASSISTANT</div></div>
        <Button variant="ghost" size="icon" className="ml-auto md:hidden" aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X /></Button>
      </div>
      <div className="mt-12 px-3 text-[10px] font-semibold tracking-widest text-muted-foreground">WORKSPACE</div>
      <nav className="mt-4 space-y-2" aria-label="Main navigation">{navigation.map(item => <Link key={item.path} to={item.path} className="nav-item" onClick={() => setMenuOpen(false)} activeProps={{ 'data-status': "active" }} activeOptions={{ exact: true }}><item.icon size={18} strokeWidth={1.7} />{item.label}</Link>)}</nav>
      <div className="mt-auto pt-12">
        <div className="mb-7 border-t border-border px-3 pt-6"><div className="flex items-center gap-2 text-xs font-medium"><ShieldCheck size={15} className="text-primary" />A private little workspace</div><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Your drafts stay in this browser.<br />No account. No extra noise.</p></div>
        <Link to="/settings" className="nav-item" onClick={() => setMenuOpen(false)} activeProps={{ 'data-status': "active" }}><Settings size={18} strokeWidth={1.7} />Settings</Link>
        <div className="mt-6 flex items-center gap-3 border-t border-border px-3 pt-6"><div className="flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-primary">Y</div><div className="flex-1"><p className="text-xs font-semibold">Your workspace</p><p className="mt-0.5 text-[10px] text-muted-foreground">Personal · On this device</p></div><Link to="/settings" aria-label="Workspace settings" className="text-muted-foreground"><ChevronRight size={15} /></Link></div>
      </div>
    </aside>
    <main className="workspace-main">
      <header className="workspace-topbar"><div className="flex items-center gap-3"><Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu /></Button><span className="text-sm text-muted-foreground">Workspace</span><ChevronRight size={13} className="text-muted-foreground" /><span className="text-sm font-medium">{page}</span></div><Link to="/settings" className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-[11px] text-muted-foreground"><span className="status-dot connected" />AI connected<ArrowUpRight size={12} /></Link></header>
      <div className="workspace-content">{children}<footer className="workspace-footer"><span className="flex items-center gap-2"><Sparkles size={13} className="text-gold" />Thoughtfully made for your working day.</span><span>AI outputs may be inaccurate. Always review before use.</span></footer></div>
    </main>
  </div>;
}