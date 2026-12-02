import { GatewayError, PaymentRequiredError, RateLimitError, streamResponse } from "@lovable.dev/ai-gateway";
import type { ToolKind, Tone } from "./workspace";

const instructions: Record<ToolKind, string> = {
  email: "You write polished, ready-to-send workplace emails. Return only the email: a 'Subject:' line, a blank line, then the body with greeting and sign-off. Use placeholders like [Your name] instead of inventing names or facts.",
  meeting: "You summarise meeting notes. Return plain text with these sections: Summary, Key decisions, Action items (each as 'Task · Owner · Deadline', writing 'Not specified' when missing), Open questions. Only use information present in the notes.",
  research: "You are a careful research assistant. Return plain text with: Overview, Key points, Benefits and challenges (where relevant), Practical next steps, and Points to verify. Flag uncertainty clearly and never invent sources or statistics.",
};

export type GenerateResult = { text: string; error: string | null };

export async function generateDraft(kind: ToolKind, input: string, tone: Tone, recipient: string): Promise<GenerateResult> {
  const prompt = kind === "email"
    ? `Tone: ${tone}\nRecipient: ${recipient.trim() || "Not specified"}\n\nRequest:\n${input}`
    : input;
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: `${instructions[kind]} Write in plain text without Markdown symbols.`,
      input: prompt,
      reasoning: { effort: "low" },
    });
    let text = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
    }
    if (!text.trim()) return { text: "", error: "The AI didn’t return a response. Please try again." };
    return { text: text.trim(), error: null };
  } catch (error) {
    console.error("AI generation failed", error);
    if (error instanceof RateLimitError) return { text: "", error: "Too many requests right now. Please wait a moment and try again." };
    if (error instanceof PaymentRequiredError) return { text: "", error: "AI credits have run out. Add credits in your workspace to continue." };
    if (error instanceof GatewayError) return { text: "", error: "The AI couldn’t complete this request. Your input is kept; please try again." };
    return { text: "", error: "Something went wrong while generating. Please try again." };
  }
}
