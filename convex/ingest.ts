"use node";
import { action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";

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

// Ingest GitHub repositories
export const ingestGitHubRepos = action({
  args: { username: v.string() },
  handler: async (ctx, args) => {
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

    if (!GITHUB_TOKEN) throw new Error("GITHUB_TOKEN not set");
    if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");

    // Fetch repos via GitHub GraphQL
    const query = `
      query($username: String!) {
        user(login: $username) {
          repositories(first: 50, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, privacy: PUBLIC) {
            nodes {
              name
              description
              url
              primaryLanguage { name }
              readme: object(expression: "HEAD:README.md") {
                ... on Blob { text }
              }
            }
          }
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                name
                description
                url
                primaryLanguage { name }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { username: args.username } }),
    });

    if (!response.ok) throw new Error(`GitHub API error: ${response.statusText}`);

    const data = await response.json();
    if (data.errors) throw new Error(`GraphQL error: ${data.errors[0].message}`);

    const repos = data.data.user.repositories.nodes;
    const pinned = data.data.user.pinnedItems.nodes;
    
    // Mark pinned repos
    const pinnedNames = new Set(pinned.map((r: any) => r.name));

    let ingested = 0;

    for (const repo of repos) {
      // Build content string
      const parts = [
        `Repository: ${repo.name}`,
        repo.description ? `Description: ${repo.description}` : null,
        repo.primaryLanguage ? `Primary Language: ${repo.primaryLanguage.name}` : null,
        pinnedNames.has(repo.name) ? "This is a pinned/featured project." : null,
        repo.readme?.text ? `README:\n${repo.readme.text.slice(0, 2000)}` : null,
      ].filter(Boolean);

      const content = parts.join("\n\n");

      // Get embedding
      const embedding = await getEmbedding(content, OPENAI_API_KEY);

      // Insert document using helper
      await ctx.runMutation(internal.helpers.insertDocument, {
        content,
        embedding,
        metadata: {
          source: "github",
          title: repo.name,
          url: repo.url,
        },
      });

      ingested++;
    }

    return { ingested, total: repos.length };
  },
});

// Ingest resume content
export const ingestResume = action({
  args: { resumeText: v.string() },
  handler: async (ctx, args) => {
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");

    // Split resume into sections (by double newlines or headers)
    const sections = args.resumeText
      .split(/\n{2,}/)
      .filter((s) => s.trim().length > 50);

    let ingested = 0;

    for (const section of sections) {
      const embedding = await getEmbedding(section, OPENAI_API_KEY);

      await ctx.runMutation(internal.helpers.insertDocument, {
        content: section,
        embedding,
        metadata: {
          source: "resume",
          title: "Resume",
        },
      });

      ingested++;
    }

    return { ingested, sections: sections.length };
  },
});

// Clear all documents action
export const clearAllDocuments = action({
  args: {},
  handler: async (ctx) => {
    await ctx.runMutation(internal.helpers.clearDocuments, {});
    return { success: true };
  },
});
