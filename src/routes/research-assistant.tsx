import { createFileRoute } from "@tanstack/react-router";
import { ToolWorkspace } from "@/components/tool-workspace";
import { pageHead } from "@/lib/workspace";
export const Route = createFileRoute("/research-assistant")({
  head: () => pageHead("Research Assistant", "Prepare research topics and articles, and organize editable insights and recommendations."),
  component: ResearchPage,
});
function ResearchPage() { return <ToolWorkspace kind="research" />; }