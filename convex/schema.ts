import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Vector documents for RAG
  documents: defineTable({
    content: v.string(),
    embedding: v.array(v.float64()),
    metadata: v.object({
      source: v.string(),
      title: v.string(),
      url: v.optional(v.string()),
    }),
  }).vectorIndex("by_embedding", {
    vectorField: "embedding",
    dimensions: 1536,
  }),

  // Chat messages for history (optional, for persistence)
  messages: defineTable({
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    sessionId: v.string(),
  }).index("by_session", ["sessionId"]),
});
