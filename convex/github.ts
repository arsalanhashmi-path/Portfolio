import { action } from "./_generated/server";
import { v } from "convex/values";

declare const process: any;

export const getStats = action({
  args: { username: v.string(), year: v.optional(v.number()) },
  handler: async (_ctx, args) => {
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

    if (!GITHUB_TOKEN) {
      throw new Error("GITHUB_TOKEN is not defined in environment variables");
    }

    // Date range logic
    let from = undefined;
    let to = undefined;
    if (args.year) {
      from = `${args.year}-01-01T00:00:00Z`;
      to = `${args.year}-12-31T23:59:59Z`;
    }

    const query = `
      query($username: String!, $from: DateTime, $to: DateTime) {
        user(login: $username) {
          contributionsCollection(from: $from, to: $to) {
            contributionYears
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                  color
                }
              }
            }
          }
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                name
                description
                url
                stargazerCount
                primaryLanguage {
                  name
                  color
                }
              }
            }
          }
          repositories(first: 50, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, privacy: PUBLIC) {
            nodes {
              name
              description
              url
              stargazerCount
              updatedAt
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    `;

    const [gqlResponse, commitsResponse] = await Promise.all([
      fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { 
            username: args.username,
            from,
            to
          },
        }),
      }),
      fetch(`https://api.github.com/search/commits?q=author:${args.username}&sort=committer-date&order=desc&per_page=20`, {
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          "Accept": "application/vnd.github.v3+json",
        },
      })
    ]);

    if (!gqlResponse.ok) {
      throw new Error(`GitHub GraphQL API error: ${gqlResponse.statusText}`);
    }
    
    // Check commits response, but don't fail hard if search fails (e.g. rate limit)
    let commits = [];
    if (commitsResponse.ok) {
        const commitsData = await commitsResponse.json();
        commits = commitsData.items.map((item: any) => ({
            message: item.commit.message,
            committedDate: item.commit.committer.date,
            url: item.html_url,
            repository: {
                name: item.repository.name,
                url: item.repository.html_url
            }
        }));
    } else {
        console.error("GitHub Commits API Error:", commitsResponse.statusText);
    }

    const gqlData = await gqlResponse.json();

    if (gqlData.errors) {
      console.error("GitHub GraphQL Errors:", JSON.stringify(gqlData.errors, null, 2));
      throw new Error(`GitHub GraphQL Error: ${gqlData.errors[0].message}`);
    }

    if (!gqlData.data) {
       console.error("Unexpected GitHub response:", JSON.stringify(gqlData, null, 2));
       throw new Error("No data received from GitHub");
    }

    // Return a structured object
    return {
      user: gqlData.data.user,
      commits: commits
    };
  },
});
