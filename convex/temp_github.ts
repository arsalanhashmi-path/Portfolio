"use node";
import { action } from "./_generated/server";
import { v } from "convex/values";

declare const process: any;

export const getRepoDetails = action({
  args: { username: v.optional(v.string()) },
  handler: async (_ctx, args) => {
    const username = args.username || "arsalanhashmi-path";
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

    if (!GITHUB_TOKEN) {
      throw new Error("GITHUB_TOKEN is not defined in environment variables");
    }

    const query = `
      query($username: String!) {
        user(login: $username) {
          repositories(first: 50, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, privacy: PUBLIC) {
            nodes {
              name
              description
              url
              createdAt
              updatedAt
              primaryLanguage { name }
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
      body: JSON.stringify({ query, variables: { username } }),
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.errors) {
      throw new Error(`GraphQL error: ${data.errors[0].message}`);
    }

    return data.data.user.repositories.nodes.map((repo: any) => ({
      name: repo.name,
      description: repo.description,
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt,
      language: repo.primaryLanguage?.name
    }));
  },
});
