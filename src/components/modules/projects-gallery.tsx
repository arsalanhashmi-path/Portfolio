import { ExternalLink, FolderOpen, Layers } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const deployments = [
  { 
    id: "path", 
    title: "Path", 
    description: "Personal portfolio website showcasing projects and experience.",
    url: "https://path-website-beta.vercel.app/",
    thumbnail: "https://api.microlink.io/?url=https://path-website-beta.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
    stack: ["Next.js", "Tailwind", "Vercel"]
  },
  { 
    id: "pledge", 
    title: "Pledge", 
    description: "Crowdfunding platform with smart contract escrow system.",
    url: "https://pledge-frontent.vercel.app",
    thumbnail: "https://api.microlink.io/?url=https://pledge-frontent.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
    stack: ["React", "Solidity", "Web3"]
  },
  { 
    id: "naqshah", 
    title: "Naqshah", 
    description: "Interactive campus map for LUMS with indoor navigation.",
    url: "https://lums-naqshah-24iw.vercel.app/",
    thumbnail: "https://api.microlink.io/?url=https://lums-naqshah-24iw.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
    stack: ["React", "Mapbox", "Supabase"]
  },
];

export const ProjectsSidebar = () => null;

export const ProjectsGallery = () => {
  const [activeView, setActiveView] = useState<string>("all");

  const activeDeployment = deployments.find(d => d.id === activeView);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/10 p-3 flex flex-col gap-1 bg-black/20">
        <div className="mb-4 px-3 py-2">
          <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Deployments</h3>
        </div>
        
        <button
          onClick={() => setActiveView("all")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
            activeView === "all"
              ? "bg-white/10 text-white"
              : "text-neutral-400 hover:text-white hover:bg-white/5"
          )}
        >
          <Layers className="w-4 h-4" />
          All Projects
        </button>

        <div className="my-2 border-t border-white/10" />
        
        {deployments.map((deployment) => (
          <button
            key={deployment.id}
            onClick={() => setActiveView(deployment.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
              activeView === deployment.id
                ? "bg-white/10 text-white"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            )}
          >
            <FolderOpen className="w-4 h-4" />
            {deployment.title}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeView === "all" ? (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight mb-2">All Deployments</h2>
              <p className="text-neutral-400 text-sm">Live projects deployed on Vercel</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
              {deployments.map((deployment) => (
                <button
                  key={deployment.id}
                  onClick={() => setActiveView(deployment.id)}
                  className="group relative bg-neutral-900/50 rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 cursor-pointer flex flex-col text-left"
                >
                  <div className="relative aspect-video overflow-hidden bg-neutral-800">
                    <img 
                      src={deployment.thumbnail}
                      alt={deployment.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-emerald-500/20 backdrop-blur text-xs font-bold text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      LIVE
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors mb-2">{deployment.title}</h3>
                    <p className="text-sm text-neutral-400">{deployment.description}</p>
                    <div className="flex gap-2 flex-wrap mt-4">
                      {deployment.stack.map(tech => (
                        <span key={tech} className="text-[10px] font-mono bg-white/5 text-neutral-400 px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-wide">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : activeDeployment ? (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight mb-2">{activeDeployment.title}</h2>
                <p className="text-neutral-400 text-sm">{activeDeployment.description}</p>
              </div>
              <a
                href={activeDeployment.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Site
              </a>
            </div>

            {/* Large Preview */}
            <div className="rounded-xl overflow-hidden border border-white/10 bg-neutral-800 mb-6">
              <img 
                src={activeDeployment.thumbnail}
                alt={activeDeployment.title}
                className="w-full h-auto"
              />
            </div>

            {/* Tech Stack */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-neutral-300 mb-3">Tech Stack</h4>
              <div className="flex gap-2 flex-wrap">
                {activeDeployment.stack.map(tech => (
                  <span key={tech} className="text-sm font-mono bg-white/5 text-neutral-300 px-3 py-1.5 rounded-lg border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* URL */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-300 mb-3">Deployment URL</h4>
              <a 
                href={activeDeployment.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm font-mono"
              >
                {activeDeployment.url}
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
