
import { useEffect, useState, useRef } from "react";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SpotlightProps {
  onLaunch: (id: string) => void;
}

export const Spotlight = ({ onLaunch }: SpotlightProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        // If open and input is empty, close it
        if (open && search === "") {
          setOpen(false);
        } else {
          setOpen((o) => !o);
        }
      }
      // ESC to close
      if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const toggleSpotlight = () => setOpen((o) => !o);

    document.addEventListener("keydown", down);
    window.addEventListener("spotlight-toggle", toggleSpotlight);
    
    return () => {
        document.removeEventListener("keydown", down);
        window.removeEventListener("spotlight-toggle", toggleSpotlight);
    };
  }, [open, search]);

  // Reset search when closed
  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  const apps = [
    { id: "terminal", label: "Terminal", icon: "/icons/terminal.png" },
    { id: "assistant", label: "Assistant", icon: "/icons/chat.png" },
    { id: "projects", label: "Deployments", icon: "/icons/folder.png" },
    { id: "research", label: "Lab", icon: "/icons/research.png" },
    { id: "logbook", label: "Notes", icon: "/icons/notes.png" },
    { id: "photos", label: "Photos", icon: "/icons/photos.png" },
    { id: "timeline", label: "Time Machine", icon: "/icons/timeline.png" },
    { id: "metrics", label: "Metrics", icon: "/icons/quant.png" },
    { id: "github", label: "GitHub", icon: "/icons/github.png" },
    { id: "profile", label: "Profile", icon: "/icons/profile.png" },
    { id: "resume", label: "Resume", icon: "/icons/document.png" },
    { id: "settings", label: "System", icon: "/icons/settings.png" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-md" 
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="w-full max-w-xl bg-neutral-900/70 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative z-[70] ring-1 ring-white/5"
          >
           <Command className="w-full h-full bg-transparent">
             <div className="flex items-center border-b border-white/10 px-4 gap-3">
                <Search className="w-5 h-5 text-neutral-500" />
                <Command.Input 
                  ref={inputRef}
                  autoFocus
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Spotlight Search..." 
                  className="flex-1 bg-transparent py-4 text-lg outline-none text-white placeholder:text-neutral-500 font-light"
                />
                <kbd className="text-[10px] text-neutral-500 font-medium bg-neutral-800 px-1.5 py-0.5 rounded">ESC</kbd>
             </div>

              <Command.List className="max-h-[320px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-neutral-500 text-sm">No results found.</Command.Empty>

                <Command.Group heading="Applications" className="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider px-2 py-2">
                  {apps.map((app) => (
                    <Command.Item 
                      key={app.id}
                      value={app.label}
                      onSelect={() => { onLaunch(app.id); setOpen(false); }}
                      className="flex items-center gap-3 px-2 py-2.5 rounded-lg cursor-pointer text-sm text-neutral-200 transition-colors data-[selected=true]:bg-white/10"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center">
                         <img src={app.icon} alt={app.label} className="w-7 h-7 object-contain" />
                      </div>
                      <span className="font-medium">{app.label}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
           </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
