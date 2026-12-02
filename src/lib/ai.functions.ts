import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { generateDraft } from "./ai.server";

const schema = z.object({
  kind: z.enum(["email", "meeting", "research"]),
  input: z.string().trim().min(1).max(20000),
  tone: z.enum(["Formal", "Friendly", "Persuasive"]),
  recipient: z.string().max(200),
});

export const generateWithAI = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => generateDraft(data.kind, data.input, data.tone, data.recipient));
