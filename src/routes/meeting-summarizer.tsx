import { createFileRoute } from "@tanstack/react-router";
import { ToolWorkspace } from "@/components/tool-workspace";
import { pageHead } from "@/lib/workspace";
export const Route = createFileRoute("/meeting-summarizer")({
  head: () => pageHead("Meeting Summarizer", "Organize meeting notes, decisions, action items, owners, and deadlines in an editable workspace."),
  component: MeetingPage,
});
function MeetingPage() { return <ToolWorkspace kind="meeting" />; }