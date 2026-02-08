
import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Folder, Terminal, User, BookOpen, Calculator } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SpotlightProps {
  onLaunch: (id: string) => void;
}

export const Spotlight = ({ onLaunch }: SpotlightProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    const toggleSpotlight = () => setOpen((open) => !open);

    document.addEventListener("keydown", down);
    window.addEventListener("spotlight-toggle", toggleSpotlight);
    
    return () => {
        document.removeEventListener("keydown", down);
        window.removeEventListener("spotlight-toggle", toggleSpotlight);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm" 
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl bg-[#1c1c1e]/80 backdrop-blur-3xl border border-white/10 rounded-xl shadow-2xl overflow-hidden relative z-[70] ring-1 ring-white/5"
          >
           <Command className="w-full h-full bg-transparent">
             <div className="flex items-center border-b border-white/10 px-4">
                <Search className="w-5 h-5 text-white/50 mr-2" />
                <Command.Input 
                  autoFocus
                  placeholder="Spotlight Search..." 
                  className="w-full bg-transparent p-4 text-xl outline-none text-white placeholder:text-white/30 font-light"
                />
                <div className="text-xs text-white/30 font-mono bg-white/10 px-2 py-1 rounded border border-white/5">ESC</div>
             </div>

              <Command.List className="max-h-[300px] overflow-y-auto p-2">
                <Command.Empty className="p-4 text-center text-neutral-500">No results found.</Command.Empty>

                <Command.Group heading="Applications" className="text-xs text-neutral-500 font-medium mb-2 px-2">
                  <Command.Item 
                    onSelect={() => { onLaunch("projects"); setOpen(false); }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white/90 transition-colors aria-selected:bg-blue-500/20 aria-selected:text-white"
                  >
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                       <Folder className="w-4 h-4 text-blue-400" />
                    </div>
                    <span>Shipments (Projects)</span>
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => { onLaunch("terminal"); setOpen(false); }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white transition-colors aria-selected:bg-white/10"
                  >
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/30">
                       <Terminal className="w-4 h-4 text-green-400" />
                    </div>
                    <span>Terminal</span>
                  </Command.Item>
                   <Command.Item 
                    onSelect={() => { onLaunch("logbook"); setOpen(false); }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white transition-colors aria-selected:bg-white/10"
                  >
                    <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center border border-orange-500/30">
                       <BookOpen className="w-4 h-4 text-orange-400" />
                    </div>
                    <span>Notes (Logbook)</span>
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => { onLaunch("research"); setOpen(false); }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white transition-colors aria-selected:bg-white/10"
                  >
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                       <Calculator className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span>Lab (Research)</span>
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => { onLaunch("assistant"); setOpen(false); }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white/90 transition-colors aria-selected:bg-blue-500/20 aria-selected:text-white"
                  >
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                       <User className="w-4 h-4 text-purple-400" />
                    </div>
                    <span>Assistant</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
           </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
