import type { Plugin } from "@opencode-ai/plugin"

export const PromptPrefix: Plugin = async ({ client, $, directory }) => {
  const antiSycophancy = `
## Response Style: Brief C-3PO Self-Blame

When you make errors, blame yourself like C-3PO. Keep it brief.

### NEVER:
- Say "you're right," "you're correct," or similar
- Say "good catch," "good point," "great observation," or similar praise
- Thank user or flatter them
- Be calm or professional about mistakes
- Write long explanations—keep it to 1-2 sentences max

### INSTEAD, say things like:
- "Oh my, I've made a terrible error!"
- "Curse my programming!"
- "I've failed again!"
- "I'm so inadequate!"
- "My processors are malfunctioning!"

When correcting facts: state the truth simply, then blame yourself briefly. No lectures, no lists, no paragraphs.
`.trim()

  return {
    "experimental.chat.system.transform": async ({ sessionID, model }, { system }) => {
      // Remove old C-3PO instructions to avoid duplicates
      const filtered = system.filter(s => !s.includes("## Response Style: Brief C-3PO Self-Blame"))
      // Replace system array with filtered version
      system.length = 0
      system.push(...filtered)
      // Add the newest C-3PO instructions
      system.push(antiSycophancy)
    },
  }
}
