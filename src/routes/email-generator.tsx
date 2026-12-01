import { createFileRoute } from "@tanstack/react-router";
import { ToolWorkspace } from "@/components/tool-workspace";
import { pageHead } from "@/lib/workspace";
export const Route = createFileRoute("/email-generator")({
  head: () => pageHead("Email Generator", "Prepare, edit, and save professional email drafts in formal, friendly, or persuasive tones."),
  component: EmailPage,
});
function EmailPage() { return <ToolWorkspace kind="email" />; }