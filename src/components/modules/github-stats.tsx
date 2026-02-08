import { useAction } from "convex/react";
import { useEffect, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { api } from "../../../convex/_generated/api";
import { GitGraph, History, FolderGit2, Github } from "lucide-react";
import { cn } from "@/lib/utils";

export function GithubStats() {
  const getStats = useAction(api.github.getStats);
  const [data, setData] = useState<{ user: any; commits: any[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"graph" | "commits" | "repos">("graph");
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const [availableYears, setAvailableYears] = useState<number[]>([]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const result = await getStats({ username: "arsalanhashmi-path", year: selectedYear });
        setData(result);
        // Extract available years from the first fetch
        if (result.user?.contributionsCollection?.contributionYears) {
          setAvailableYears(result.user.contributionsCollection.contributionYears);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load GitHub stats");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [getStats, selectedYear]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center animate-pulse">
        <h2 className="text-3xl font-bold mb-4 tracking-tighter">GitHub</h2>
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

  const { user, commits } = data;

  const SidebarItem = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
        activeTab === id 
          ? "bg-white/10 text-white" 
          : "text-neutral-400 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/10 p-3 flex flex-col gap-1 bg-black/20">
        <div className="mb-4 px-3 py-2">
           <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">GitHub</h3>
        </div>
        <SidebarItem id="graph" icon={GitGraph} label="Commit Graph" />
        <SidebarItem id="commits" icon={History} label="Commit History" />
        <SidebarItem id="repos" icon={FolderGit2} label="Repository List" />
        
        <div className="mt-auto px-3 py-2">
            <a 
              href="https://github.com/arsalanhashmi-path"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === "graph" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight mb-2">Contribution Graph</h2>
                <p className="text-neutral-400 text-sm">
                  {user.contributionsCollection.contributionCalendar.totalContributions} contributions {selectedYear ? `in ${selectedYear}` : "in the last year"}
                </p>
              </div>
              {/* Year Selector */}
              <div className="flex items-center gap-2">
                {availableYears.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(selectedYear === year ? undefined : year)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                      selectedYear === year
                        ? "bg-white text-black"
                        : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="border border-white/10 bg-white/5 p-6 rounded-xl overflow-x-auto">
              <ActivityCalendar
                colorScheme="dark"
                data={user.contributionsCollection.contributionCalendar.weeks.flatMap((week: any) => 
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
          </div>
        )}

        {activeTab === "commits" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h2 className="text-2xl font-bold tracking-tight mb-2">Recent Commits</h2>
              <p className="text-neutral-400 text-sm">
                 Latest activity across all repositories
              </p>
            </div>
            <div className="space-y-2">
              {commits.map((commit: any, i: number) => (
                <a 
                  key={i}
                  href={commit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-4 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="text-sm font-medium text-neutral-200 mb-1">{commit.message.split('\n')[0]}</div>
                    <span className="text-xs text-neutral-500 whitespace-nowrap">
                      {new Date(commit.committedDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mt-2">
                    <FolderGit2 className="w-3 h-3" />
                    <span className="group-hover:text-white transition-colors">{commit.repository.name}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {activeTab === "repos" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h2 className="text-2xl font-bold tracking-tight mb-2">Repositories</h2>
              <p className="text-neutral-400 text-sm">
                 Full list of public repositories
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {user.repositories.nodes.map((repo: any) => (
                 <a 
                  key={repo.name} 
                  href={repo.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block p-4 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group h-full flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold group-hover:underline text-lg">{repo.name}</span>
                    <div className="flex items-center gap-1 text-xs text-neutral-500">
                        <span>★</span> {repo.stargazerCount}
                    </div>
                  </div>
                  <p className="text-sm text-neutral-400 mb-4 line-clamp-2 flex-1">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="flex items-center justify-between text-xs text-neutral-500 mt-auto pt-2 border-t border-white/5">
                    {repo.primaryLanguage ? (
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ backgroundColor: repo.primaryLanguage.color }}
                        />
                        {repo.primaryLanguage.name}
                      </div>
                    ) : <span></span>}
                     <span>Updated {new Date(repo.updatedAt).toLocaleDateString()}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
