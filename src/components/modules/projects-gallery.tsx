import { Cpu, Globe, Layers, Command, Sparkles, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const projects = [
  { 
    id: 1, 
    title: "Pledge Protocol", 
    description: "Decentralized crowdfunding platform with smart contract escrow.",
    stack: ["Solidity", "Next.js", "IPFS"],
    gradient: "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
    category: "Web3"
  },
  { 
    id: 2, 
    title: "BureauNav", 
    description: "AI-powered legal document navigator and summarizer.",
    stack: ["Python", "FastAPI", "OpenAI"],
    gradient: "bg-gradient-to-br from-green-500/20 to-emerald-500/20",
    category: "AI"
  },
  { 
    id: 3, 
    title: "Holodeck UI", 
    description: "3D component library for immersive web applications.",
    stack: ["Three.js", "React", "WebGL"],
    gradient: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    category: "Design"
  },
  { 
    id: 4, 
    title: "Neural Trace", 
    description: "Real-time system monitoring dashboard with anomaly detection.",
    stack: ["Rust", "Tauri", "TimescaleDB"],
    gradient: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
    category: "Systems"
  },
];

export const ProjectsSidebar = () => {
    const [activeCategory, setActiveCategory] = useState("All Projects");
    const categories = [
        { name: "All Projects", icon: Layers },
        { name: "Web3", icon: Globe },
        { name: "AI / ML", icon: Sparkles },
        { name: "Systems", icon: Command },
        { name: "Design", icon: Cpu }
    ];

    return (
        <nav className="space-y-1">
            {categories.map((cat) => (
                <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        activeCategory === cat.name
                            ? "bg-[#007AFF] text-white shadow-sm"
                            : "text-neutral-500 hover:bg-black/5 hover:text-black"
                    )}
                >
                    <cat.icon className="w-4 h-4" />
                    {cat.name}
                </button>
            ))}
        </nav>
    );
};

export const ProjectsGallery = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 pb-20">
      {projects.map((project) => (
        <div
          key={project.id}
          className="group relative bg-white p-0 rounded-xl overflow-hidden border border-black/5 hover:border-black/10 transition-all duration-300 hover:shadow-xl hover:shadow-black/10 cursor-pointer ring-1 ring-black/5 aspect-[4/3] flex flex-col"
        >
          {/* Project Preview (Gradient or Image) */}
          <div className={cn("h-48 w-full relative overflow-hidden", project.gradient)}>
             <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
             {/* 3D Wireframe Overlay Effect on Hover */}
             <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] transition-opacity duration-500" />
             
             {/* Status Badge */}
             <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-bold text-black border border-black/5 shadow-sm">
                DEV
             </div>
          </div>

          <div className="p-4 flex flex-col flex-1 bg-white">
            <h3 className="font-bold text-lg mb-1 group-hover:text-[#007AFF] transition-colors">{project.title}</h3>
            <p className="text-sm text-neutral-500 line-clamp-2 mb-4 flex-1">{project.description}</p>
            
            <div className="flex items-center justify-between mt-auto">
               <div className="flex gap-2">
                  {project.stack.map(tech => (
                      <span key={tech} className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded border border-neutral-200 uppercase tracking-wide">
                        {tech}
                      </span>
                  ))}
               </div>
               <button className="p-1.5 rounded-full bg-neutral-100 text-neutral-600 group-hover:bg-[#007AFF] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
