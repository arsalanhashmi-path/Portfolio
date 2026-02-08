"use node";
import { action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";

declare const process: any;

// Helper to get OpenAI embeddings
async function getEmbedding(text: string, apiKey: string): Promise<number[]> {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "text-embedding-3-small",
      input: text,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.data[0].embedding;
}

export const chat = action({
  args: {
    message: v.string(),
    sessionId: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<{
    answer: string;
    sources: { title: string; source: string; url: string | undefined }[];
  }> => {
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");

    // 1. Embed the user's question
    const questionEmbedding = await getEmbedding(args.message, OPENAI_API_KEY);

    // 2. Vector search for relevant documents
    const results = await ctx.vectorSearch("documents", "by_embedding", {
      vector: questionEmbedding,
      limit: 5,
    });

    // 3. Fetch the actual document content using helper
    const docs: (Doc<"documents"> | null)[] = await Promise.all(
      results.map(async (result) => {
        const doc = await ctx.runQuery(internal.helpers.getDocumentById, {
          id: result._id,
        });
        return doc;
      })
    );

    // Build context from retrieved documents
    const context = docs
      .filter((doc): doc is Doc<"documents"> => !!doc)
      .map((doc: Doc<"documents">) => {
        return `[Source: ${doc.metadata.source} - ${doc.metadata.title}]\n${doc.content}`;
      })
      .join("\n\n---\n\n");

    // 4. Build the prompt
    const systemPrompt = `You are Arsalan's portfolio assistant. Answer questions about Arsalan based on the following context from their GitHub repositories and resume. Be friendly, concise, and helpful. If you don't have enough information to answer, say so politely.

CONTEXT:
${context || "No relevant context found. The knowledge base may not be initialized yet."}`;

    // 5. Call OpenAI Chat API
    const chatResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: args.message },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!chatResponse.ok) {
      const error = await chatResponse.text();
      throw new Error(`OpenAI Chat API error: ${error}`);
    }

    const chatData = await chatResponse.json();
    const answer = chatData.choices[0].message.content;

    return {
      answer,
      sources: docs.filter((doc): doc is Doc<"documents"> => !!doc).map((doc: Doc<"documents">) => ({
        title: doc.metadata.title,
        source: doc.metadata.source,
        url: doc.metadata.url,
      })),
    };
  },
});
