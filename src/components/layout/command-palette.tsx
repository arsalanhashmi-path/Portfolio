
import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Monitor, FileText, Cpu, BookOpen, Settings as SettingsIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export const CommandPalette = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg shadow-2xl overflow-hidden rounded-xl border border-black/5 bg-white/80 backdrop-blur-xl ring-1 ring-black/5"
          >
            <Command className="w-full">
              <div className="flex items-center border-b border-black/5 px-3">
                <Search className="w-4 h-4 text-black/50 mr-2" />
                <Command.Input 
                    placeholder="Search apps, files, and commands..." 
                    className="flex-1 h-12 bg-transparent text-black outline-none placeholder:text-black/40 font-light"
                />
                <div className="text-xs text-black/40 font-mono border border-black/10 px-1.5 py-0.5 rounded">ESC</div>
              </div>
              
              <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
                <Command.Empty className="py-6 text-center text-sm text-black/40">No results found.</Command.Empty>
                
                <Command.Group heading="Applications" className="text-xs font-bold text-black/40 uppercase tracking-widest mb-2 px-2 mt-2">
                  <CommandItem icon={Monitor} text="System Monitor" shortcut="⇧M" />
                  <CommandItem icon={Cpu} text="Projects / Shipments" shortcut="⇧P" />
                  <CommandItem icon={FileText} text="Logbook / Notes" shortcut="⇧N" />
                </Command.Group>

                <Command.Group heading="System" className="text-xs font-bold text-black/40 uppercase tracking-widest mb-2 px-2 mt-2">
                  <CommandItem icon={SettingsIcon} text="Settings" />
                  <CommandItem icon={BookOpen} text="Documentation" />
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CommandItem = ({ icon: Icon, text, shortcut }: { icon: any, text: string, shortcut?: string }) => {
    return (
        <Command.Item className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-black/80 hover:bg-black/5 hover:text-black aria-selected:bg-black/5 aria-selected:text-black cursor-pointer group transition-colors">
            <Icon className="w-4 h-4 opacity-50 group-hover:opacity-100 group-aria-selected:opacity-100 transition-opacity" />
            <span className="flex-1">{text}</span>
            {shortcut && <span className="text-[10px] font-mono text-black/40 border border-black/10 px-1 rounded bg-black/5">{shortcut}</span>}
        </Command.Item>
    );
}
