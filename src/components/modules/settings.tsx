
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Monitor, Volume2, Sun } from "lucide-react";

type SystemVoice = "Recruiter" | "ELI5" | "CTO";

export const Settings = () => {
  const [activeTab, setActiveTab] = useState("System");
  const [systemVoice, setSystemVoice] = useState<SystemVoice>("Recruiter");
  // Force re-render for theme interaction
  const [, forceUpdate] = useState({});

  useEffect(() => {
    // Listen for theme changes to update the UI selection state
    const handleThemeChange = () => forceUpdate({});
    window.addEventListener("theme-change", handleThemeChange);
    return () => window.removeEventListener("theme-change", handleThemeChange);
  }, []);

  return (
    <div className="h-full flex text-sm text-foreground">
      {/* Sidebar */}
      <div className="w-48 border-r border-border bg-muted/30 p-3 space-y-1">
         <div className="px-3 py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Settings</div>
         {["System", "Display", "Sound", "Network"].map((tab) => (
             <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                    "w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors",
                    activeTab === tab ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-muted text-foreground/70"
                )}
             >
                {tab === "System" && <Monitor className="w-4 h-4" />}
                {tab === "Display" && <Sun className="w-4 h-4" />}
                {tab === "Sound" && <Volume2 className="w-4 h-4" />}
                {tab === "Network" && <WifiIcon className="w-4 h-4" />}
                {tab}
             </button>
         ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto bg-background/50">
        <h2 className="text-2xl font-bold mb-6">{activeTab}</h2>

        {activeTab === "System" && (
            <div className="space-y-8">
                {/* System Voice Segmented Control */}
                <section>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">System Voice</label>
                    <div className="bg-muted p-1 rounded-lg inline-flex border border-border relative">
                        {["Recruiter", "ELI5", "CTO"].map((voice) => (
                            <button
                                key={voice}
                                onClick={() => setSystemVoice(voice as SystemVoice)}
                                className={cn(
                                    "px-4 py-1.5 rounded-md text-sm font-medium transition-all relative z-10",
                                    systemVoice === voice ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {voice}
                            </button>
                        ))}
                    </div>
                    <p className="mt-3 text-muted-foreground text-xs max-w-sm">
                        Adjusts the complexity and tone of technical descriptions across the operating system.
                    </p>
                </section>
            </div>
        )}

        {activeTab === "Display" && (
            <div className="space-y-8">
                {/* Appearance Group */}
                <section>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Appearance</label>
                    <div className="grid grid-cols-2 gap-4">
                        {/* Light Mode Option */}
                        <button 
                            onClick={() => {
                                document.documentElement.classList.remove("dark");
                                window.dispatchEvent(new Event("theme-change"));
                            }}
                            className="group flex flex-col gap-3"
                        >
                            <div className={cn(
                                "w-full aspect-[16/10] rounded-xl border-2 transition-all overflow-hidden relative shadow-sm",
                                !document.documentElement.classList.contains("dark") 
                                    ? "border-primary ring-2 ring-primary/20" 
                                    : "border-border hover:border-primary/50"
                            )}>
                                {/* Light Mode Preview */}
                                <div className="absolute inset-0 bg-[#f5f5f7]">
                                    <div className="absolute top-2 left-2 right-2 h-3 bg-white rounded-full shadow-sm opacity-50" />
                                    <div className="absolute top-7 left-2 right-2 bottom-2 bg-white rounded-lg shadow-sm border border-black/5 flex overflow-hidden">
                                        <div className="w-1/3 h-full border-r border-black/5 bg-gray-50/50" />
                                        <div className="flex-1 p-2 space-y-2">
                                            <div className="h-2 w-1/2 bg-gray-200 rounded-full" />
                                            <div className="h-2 w-3/4 bg-gray-100 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                                {/* Checkmark for selection */}
                                {!document.documentElement.classList.contains("dark") && (
                                    <div className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-0.5 shadow-sm">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                            <span className="text-sm font-medium text-center">Light</span>
                        </button>

                        {/* Dark Mode Option */}
                        <button 
                            onClick={() => {
                                document.documentElement.classList.add("dark");
                                window.dispatchEvent(new Event("theme-change"));
                            }}
                            className="group flex flex-col gap-3"
                        >
                            <div className={cn(
                                "w-full aspect-[16/10] rounded-xl border-2 transition-all overflow-hidden relative shadow-sm",
                                document.documentElement.classList.contains("dark") 
                                    ? "border-primary ring-2 ring-primary/20" 
                                    : "border-border hover:border-primary/50"
                            )}>
                                {/* Dark Mode Preview */}
                                <div className="absolute inset-0 bg-[#1e1e1e]">
                                    <div className="absolute top-2 left-2 right-2 h-3 bg-white/10 rounded-full shadow-sm" />
                                    <div className="absolute top-7 left-2 right-2 bottom-2 bg-[#2d2d2d] rounded-lg shadow-sm border border-white/5 flex overflow-hidden">
                                        <div className="w-1/3 h-full border-r border-white/5 bg-black/20" />
                                        <div className="flex-1 p-2 space-y-2">
                                            <div className="h-2 w-1/2 bg-white/20 rounded-full" />
                                            <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                                {/* Checkmark for selection */}
                                {document.documentElement.classList.contains("dark") && (
                                    <div className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-0.5 shadow-sm">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                            <span className="text-sm font-medium text-center">Dark</span>
                        </button>
                    </div>
                </section>
            </div>
        )}
      </div>
    </div>
  );
};

const WifiIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/></svg>
)
