import { generateSRTFromText } from "./srt";
import { test, expect } from "vitest";

import { generateScriptWithGemini } from "./gemini";

test("generates small srt", () => {
   const text = "Hello world. This is a test. Goodbye.";
   const srt = generateSRTFromText(text, 6);
   expect(srt).toMatch(/1\n/);
   expect(srt).toMatch(/-->/);
   expect(srt.split("\n\n").length).toBeGreaterThanOrEqual(2);
});

test("gemini stub returns script and imagePrompt without API key", async () => {
   const result = await generateScriptWithGemini({
      title: "Hello",
      description: "desc",
      tone: "Upbeat",
      topic: "Testing",
      style: "Realistic",
      mood: "realistic",
      duration: "10s",
   });
   expect(result).toHaveProperty("script");
   expect(result).toHaveProperty("imagePrompt");
});
