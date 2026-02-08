import { Clock, ArrowRight } from "lucide-react";

export const LogbookFeed = () => {
  const logs = [
    {
      id: 1,
      date: "2026-02-08",
      status: "seed",
      title: "The Architecture of Void",
      content: "Exploring the concept of 'negative space' in software architecture. What if we designed systems by defining what they *aren't* first?",
      tags: ["philosophy", "architecture"]
    },
    {
      id: 2,
      date: "2026-01-20",
      status: "abandoned",
      title: "Project: Chimera",
      content: "Attempted to merge a vector database with a graph database for context-aware code generation. Latency was too high. Abandoning for now.",
      tags: ["experiment", "failed"]
    },
    {
      id: 3,
      date: "2026-01-15",
      status: "growing",
      title: "UI as a Living Organism",
      content: "Interfaces should decay. If a feature isn't used, it should visually wither away. If it's used often, it should 'grow' and become more prominent.",
      tags: ["ux", "concept"]
    }
  ];

  return (
    <div className="space-y-8 p-6 max-w-3xl mx-auto">
      {logs.map((log) => (
        <div key={log.id} className="relative pl-8 border-l border-white/10 last:border-0 pb-8">
          <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1c1c1e] border-2 border-neutral-600 ring-4 ring-black" />
          
          <div className="flex items-center gap-4 mb-3">
            <span className="font-mono text-xs text-neutral-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {log.date}
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
              log.status === 'seed' ? 'border-green-500/20 text-green-400 bg-green-500/5' :
              log.status === 'abandoned' ? 'border-red-500/20 text-red-400 bg-red-500/5' :
              'border-blue-500/20 text-blue-400 bg-blue-500/5'
            }`}>
              {log.status}
            </span>
          </div>

          <h3 className="text-2xl font-bold mb-3 tracking-tight text-white/90">{log.title}</h3>
          <p className="text-lg leading-relaxed text-neutral-400 mb-5 font-light">
            {log.content}
          </p>

          <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-2">
             {log.status === "abandoned" && (
               <button className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors font-medium">
                 Steal This Idea <ArrowRight className="w-3 h-3" />
               </button>
             )}
             <div className="flex gap-2 ml-auto">
               {log.tags.map(tag => (
                 <span key={tag} className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer">#{tag}</span>
               ))}
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};
