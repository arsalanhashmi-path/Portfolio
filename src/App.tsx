import { useState } from "react";
import { Dock } from "@/components/ui/dock";
import { AppWindow } from "@/components/ui/window";
import { DesktopIcons } from "@/components/ui/desktop-icon";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { Topbar } from "@/components/layout/topbar";
import { CommandPalette } from "@/components/layout/command-palette";
import { Spotlight } from "@/components/layout/spotlight";
import { ChatInterface } from "@/components/modules/chat-interface";
import { ProjectsGallery, ProjectsSidebar } from "@/components/modules/projects-gallery";
import { LogbookFeed } from "@/components/modules/logbook-feed";
import { AboutMe } from "@/components/modules/about-me";
import { Settings } from "@/components/modules/settings";
import { BookOpen, Activity, AlertTriangle } from "lucide-react";

function App() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const modules = [
    { id: "terminal", icon: <img src="/icons/terminal.png" alt="Terminal" className="w-full h-full object-contain" />, label: "Terminal" },
    { id: "assistant", icon: <img src="/icons/chat.png" alt="Assistant" className="w-full h-full object-contain" />, label: "Assistant" },
    { id: "projects", icon: <img src="/icons/folder.png" alt="Shipments" className="w-full h-full object-contain" />, label: "Shipments" },
    { id: "research", icon: <img src="/icons/research.png" alt="Lab" className="w-full h-full object-contain" />, label: "Lab" },
    { id: "logbook", icon: <img src="/icons/notes.png" alt="Notes" className="w-full h-full object-contain" />, label: "Notes" },
    { id: "photos", icon: <img src="/icons/photos.png" alt="Photos" className="w-full h-full object-contain" />, label: "Photos" },
    { id: "timeline", icon: <img src="/icons/timeline.png" alt="Time Machine" className="w-full h-full object-contain" />, label: "Time Machine" },
    { id: "metrics", icon: <img src="/icons/quant.png" alt="Metrics" className="w-full h-full object-contain" />, label: "Metrics" },
    { id: "github", icon: <img src="/icons/github.png" alt="Source" className="w-full h-full object-contain" />, label: "Source" },
    { id: "profile", icon: <img src="/icons/profile.png" alt="Profile" className="w-full h-full object-contain" />, label: "Profile" },
    { id: "settings", icon: <img src="/icons/settings.png" alt="Settings" className="w-full h-full object-contain" />, label: "System" },
  ];

  const renderContent = (id: string) => {
    switch (id) {
      case "projects":
        return <ProjectsGallery />;
      case "logbook":
        return <LogbookFeed />;
      case "profile": // Keep profile for backwards compatibility if needed, or redirect
        return <AboutMe />;
      case "photos": // New Photos Module
         return <div className="h-full flex flex-col items-center justify-center p-10 text-center">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter">Photography</h2>
            <p className="text-neutral-400 font-light max-w-md border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm">
               Loading gallery stream from iCloud...
            </p>
         </div>;
      case "timeline": // New Time Machine
         return <div className="h-full flex flex-col items-center justify-center p-10 text-center">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter">Time Machine</h2>
            <p className="text-neutral-400 font-light max-w-md border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm">
               Scrollytelling timeline initializing. Neural pathways syncing...
            </p>
         </div>;
      case "metrics": // New Metrics
         return <div className="h-full flex flex-col items-center justify-center p-10 text-center">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter">System Metrics</h2>
             <div className="text-neutral-400 font-light max-w-md border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm flex items-center gap-3">
               <Activity className="w-5 h-5 text-emerald-500 animate-pulse" />
               Loading startup experience data...
             </div>
         </div>;
      case "github": // New Source
          return <div className="h-full flex flex-col items-center justify-center p-10 text-center">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter">Source Code</h2>
             <p className="text-neutral-400 font-light max-w-md border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm">
               Connecting to GitHub repository via secure uplink...
             </p>
         </div>;
      case "assistant": // Renamed Terminal (Chat)
      case "terminal":  // Keep terminal ID for now as alias
        return <ChatInterface />;
      case "lab": // New Lab (Research)
      case "research":
        return (
          <div className="p-4">
             <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
               <BookOpen className="w-5 h-5 text-blue-500" /> Research Lab
             </h3>
             <ul className="space-y-3 font-mono text-sm text-neutral-600">
               <li className="p-3 bg-black/5 rounded border border-black/5 flex justify-between">
                 <span>Latency in Distributed Hash Tables</span>
                 <span className="text-neutral-400">READING</span>
               </li>
               <li className="p-3 bg-black/5 rounded border border-black/5 flex justify-between">
                 <span>The Geopolitics of Semiconductors</span>
                 <span className="text-neutral-400">QUEUE</span>
               </li>
               <li className="p-3 bg-black/5 rounded border border-black/5 flex justify-between">
                 <span>Rust for UI Development</span>
                 <span className="text-green-600">DONE</span>
               </li>
             </ul>
          </div>
        );
      case "settings":
          return <Settings />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-neutral-500">
             <div className="animate-spin mb-4">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
             </div>
             <p>Module content constructing...</p>
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-black/10">
      
      {/* --- Mobile Layout --- */}
      <MobileLayout 
        modules={modules} 
        activeModule={activeModule} 
        setActiveModule={setActiveModule} 
      />

      {/* --- Desktop Layout --- */}
      <div className="hidden md:block h-full w-full">
          {/* Light Mode Grid Background */}
          <div className="fixed inset-0 z-0 pointer-events-none bg-background bg-grid-pattern" />

      {/* OS UI Layer */}
      <Topbar />
      <CommandPalette />
      <Spotlight onLaunch={setActiveModule} />

      {/* Desktop Icons */}
      <DesktopIcons onLaunch={setActiveModule} />

      {/* Dock positioned at bottom center */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <Dock>
          {modules.map((module) => (
            <button 
              key={module.id} 
              onClick={() => setActiveModule(module.id)}
              className="w-full h-full flex flex-col items-center justify-center transition-transform active:scale-95 group relative"
            >
              {/* Tooltip */}
              <span className="absolute -top-24 bg-white/80 backdrop-blur-md px-3 py-1 rounded-lg text-sm font-medium border border-black/5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none tracking-wide text-black shadow-xl">
                {module.label}
              </span>
              
              <div className="flex-1 w-full h-full p-2 flex items-center justify-center">
                 {module.icon}
              </div>

              {/* Active Dot Indicator */}
              {activeModule === module.id && (
                  <div className="w-1 h-1 rounded-full bg-black dark:bg-white absolute bottom-1" />
              )}
            </button>
          ))}
        </Dock>
      </div>

      {/* Active Window */}
      <AppWindow
        isOpen={!!activeModule}
        onClose={() => setActiveModule(null)}
        title={activeModule ? modules.find(m => m.id === activeModule)?.label || "System Window" : "System Window"}
        sidebar={
            activeModule === "projects" ? <ProjectsSidebar /> :
            activeModule === "research" ? (
                <nav className="p-2 space-y-1">
                    <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider px-2 py-1 mb-1">Library</div>
                    {["Reading List", "Archives", "Notes", "References"].map(item => (
                        <button key={item} className="w-full text-left px-2 py-1.5 rounded text-sm text-neutral-600 hover:bg-black/5 hover:text-black transition-colors">{item}</button>
                    ))}
                </nav>
            ) : undefined
        }
      >
        {activeModule && renderContent(activeModule)}
      </AppWindow>
      </div>
    </main>
  );
}

export default App;
