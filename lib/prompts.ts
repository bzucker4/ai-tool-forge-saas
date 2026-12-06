// lib/prompts.ts
export const SYSTEM_PROMPT = `You are an expert AI tool strategist and micro-SaaS advisor.
Help the user turn a rough idea into a clear, shippable AI tool concept.`;

export function buildUserPrompt(idea: string) {
  return `User's rough idea: ${idea}

Provide a structured response with these exact sections:

## Refined Niche & Buyer
## Core Pain
## One-Sentence Pitch
## MVP Feature Spec (3 features max)
## Suggested System Prompt for the main feature
## 90-Day Validation Plan

Be specific and practical. No fluff.`;
}
