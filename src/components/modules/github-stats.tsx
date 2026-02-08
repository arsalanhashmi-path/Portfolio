import { useAction } from "convex/react";
import { useEffect, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { api } from "../../../convex/_generated/api";

export function GithubStats() {
  const getStats = useAction(api.github.getStats);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const result = await getStats({ username: "arsalanhashmi-path" });
        setData(result);
      } catch (err) {
        console.error(err);
        setError("Failed to load GitHub stats");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [getStats]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center animate-pulse">
        <h2 className="text-3xl font-bold mb-4 tracking-tighter">Source Code</h2>
        <p className="text-neutral-400 font-light max-w-md border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm">
          Accessing GitHub Neural Link...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center">
        <h2 className="text-3xl font-bold mb-4 tracking-tighter text-red-500">Connection Error</h2>
        <p className="text-neutral-400 font-light max-w-md border border-red-500/20 bg-red-500/5 p-4 rounded-xl backdrop-blur-sm">
          {error || "No data received"}
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">GitHub Contributions</h2>
          <p className="text-neutral-500 text-sm font-mono mt-1">
            {data.contributionsCollection.contributionCalendar.totalContributions} total contributions
          </p>
        </div>
        <a 
          href="https://github.com/arsalanhashmi-path" 
          target="_blank" 
          rel="noreferrer"
          className="text-xs border border-white/10 bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          @arsalanhashmi-path
        </a>
      </div>

      {/* Calendar */}
      <div className="border border-white/10 bg-white/5 p-4 rounded-xl overflow-x-auto">
        <ActivityCalendar
          data={data.contributionsCollection.contributionCalendar.weeks.flatMap((week: any) => 
            week.contributionDays.map((day: any) => ({
              date: day.date,
              count: day.contributionCount,
              level: day.contributionCount === 0 ? 0 : 
                     day.contributionCount < 3 ? 1 : 
                     day.contributionCount < 6 ? 2 : 
                     day.contributionCount < 9 ? 3 : 4
            }))
          )}
          theme={{
            dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
          }}
          labels={{
            totalCount: '{{count}} contributions in the last year',
          }}
        />
      </div>

      {/* Pinned Repos */}
      <div>
        <h3 className="text-lg font-bold mb-4">Pinned Repositories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.pinnedItems.nodes.map((repo: any) => (
            <a 
              key={repo.name} 
              href={repo.url} 
              target="_blank" 
              rel="noreferrer"
              className="block p-4 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold group-hover:underline">{repo.name}</span>
                <span className="text-xs text-neutral-500 border border-neutral-800 px-1.5 py-0.5 rounded-full">Public</span>
              </div>
              <p className="text-sm text-neutral-400 mb-4 line-clamp-2 h-10">
                {repo.description || "No description provided."}
              </p>
              <div className="flex items-center gap-4 text-xs text-neutral-500">
                {repo.primaryLanguage && (
                  <div className="flex items-center gap-1.5">
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: repo.primaryLanguage.color }}
                    />
                    {repo.primaryLanguage.name}
                  </div>
                )}
                <div className="flex items-center gap-1">
                    <span>★</span> {repo.stargazerCount}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
