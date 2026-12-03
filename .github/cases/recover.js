const controller = new AbortController();
await document.modelContext.registerTool({
  name: "lookup_offer",
  description: "Read one public offer. This tool does not pay or submit.",
  inputSchema: {
    type: "object",
    properties: { query: { type: "string" } },
    required: ["query"]
  },
  annotations: { readOnlyHint: true, consequentialHint: false },
  execute: async (input, { signal }) => ({ query: input.query, aborted: signal.aborted })
}, { signal: controller.signal });
window.addEventListener("pagehide", () => controller.abort());

window.toolManager.getTools();
