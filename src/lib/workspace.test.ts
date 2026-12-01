import { describe, expect, it } from "vitest";
import { emptyWorkspace, isTone, makeDraft, parseWorkspace } from "./workspace";
describe("Workspace rules", () => {
  it("supports Formal email tone", () => { expect(isTone("Formal")).toBe(true); });
  it("supports Friendly email tone", () => { expect(isTone("Friendly")).toBe(true); });
  it("supports Persuasive email tone", () => { expect(isTone("Persuasive")).toBe(true); });
  it("rejects unsupported tones", () => { expect(isTone("Aggressive")).toBe(false); });
  it("preserves editable input and output when a draft is saved", () => {
    const content = { input: "Follow up with Alex", output: "Hi Alex, can we meet Friday?", recipient: "Alex", tone: "Friendly" as const, draftId: null };
    const draft = makeDraft("email", content, "draft-1", "2026-12-01T19:30:00.000Z");
    expect(draft.output).toBe(content.output); expect(draft.input).toBe(content.input); expect(draft.draftId).toBe("draft-1");
  });
  it("restores saved drafts and preferences from browser data", () => {
    const workspace = emptyWorkspace(); workspace.defaultTone = "Persuasive";
    workspace.drafts.push(makeDraft("research", { ...workspace.tools.research, input: "Four-day week", output: "Consider client coverage." }, "research-1", "2026-12-01T19:30:00.000Z"));
    const restored = parseWorkspace(JSON.stringify(workspace));
    expect(restored.drafts[0]?.output).toBe("Consider client coverage."); expect(restored.defaultTone).toBe("Persuasive");
  });
  it("recovers safely from malformed browser data", () => { expect(parseWorkspace("not json")).toEqual(emptyWorkspace()); });
  it("does not restore invalid tool data", () => { const workspace = emptyWorkspace(); expect(parseWorkspace(JSON.stringify({ ...workspace, tools: { ...workspace.tools, email: { input: 123 } } }))).toEqual(emptyWorkspace()); });
  it("never inserts fabricated AI output into an empty workspace", () => { const workspace = emptyWorkspace(); expect(workspace.tools.email.output).toBe(""); expect(workspace.tools.meeting.output).toBe(""); expect(workspace.tools.research.output).toBe(""); expect(workspace.drafts).toHaveLength(0); });
});