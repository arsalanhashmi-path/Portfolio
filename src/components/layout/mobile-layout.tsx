import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Battery, Wifi, Signal } from "lucide-react";


interface MobileLayoutProps {
  modules: any[];
  activeModule: string | null;
  setActiveModule: (id: string | null) => void;
}

export const MobileLayout = ({ modules, activeModule, setActiveModule }: MobileLayoutProps) => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Separate modules into "Dock" (bottom 4) and "Home Screen" (rest)
  // For this portfolio, let's put key apps in Dock: Projects, About, Contact (if exists), etc.
  // We'll just take the first 4 for the dock for now, or specific ones if we had IDs.
  // Actually, let's put specific ones in Dock: 'assistant', 'projects', 'logbook', 'settings' if they exist.
  
  const dockModuleIds = ["assistant", "projects", "logbook", "settings"];
  const dockModules = modules.filter(m => dockModuleIds.includes(m.id));
  const gridModules = modules.filter(m => !dockModuleIds.includes(m.id));

  return (
    <div className="fixed inset-0 bg-[#F2F2F7] text-black overflow-hidden flex flex-col md:hidden font-sans selection:bg-blue-200">
      {/* iOS Status Bar */}
      <div className="h-12 px-6 flex items-center justify-between z-50 select-none">
        <span className="font-semibold text-sm tracking-wide">{time}</span>
        <div className="flex items-center gap-1.5 text-black">
          <Signal className="w-4 h-4 fill-current" />
          <Wifi className="w-4 h-4" />
          <Battery className="w-5 h-5" />
        </div>
      </div>

      {/* Main Content Area (Home Screen Grid) */}
      <div className="flex-1 p-6 pt-8 pb-24 overflow-y-auto">
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
          {gridModules.map((module) => (
            <AppIcon key={module.id} module={module} onClick={() => setActiveModule(module.id)} />
          ))}
        </div>
      </div>

      {/* Dock (Glass) */}
      <div className="absolute bottom-2 left-2 right-2 h-24 bg-white/40 backdrop-blur-2xl rounded-[2.5rem] flex items-center justify-evenly pb-1 border border-white/20 shadow-lg z-40">
        {dockModules.map((module) => (
            <div key={module.id} className="flex flex-col items-center gap-1">
                 <button 
                    onClick={() => setActiveModule(module.id)}
                    className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm active:scale-90 transition-transform duration-200"
                 >
                    {module.icon}
                 </button>
            </div>
        ))}
      </div>

      {/* Fullscreen App Overlay */}
      <AnimatePresence>
        {activeModule && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#F2F2F7] flex flex-col"
          >
             {/* App Header / Status Bar Area */}
             <div className="h-12 px-4 flex items-center justify-between border-b border-black/5 bg-white/80 backdrop-blur-md z-10">
                <span className="font-semibold">{time}</span>
                <div className="flex gap-2">
                    <div className="w-10 h-1.5 bg-black/20 rounded-full mx-auto" /> {/* Handle visual */}
                </div>
             </div>

             {/* App Content */}
             <div className="flex-1 overflow-y-auto relative">
                {modules.find(m => m.id === activeModule)?.component}
             </div>

             {/* Home Indicator / Close Gesture Area */}
             <div 
                className="h-6 fixed bottom-0 left-0 right-0 flex items-center justify-center z-50 pb-2 cursor-pointer bg-gradient-to-t from-black/5 to-transparent"
                onClick={() => setActiveModule(null)}
             >
                <div className="w-32 h-1.5 bg-black rounded-full" />
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AppIcon = ({ module, onClick }: { module: any, onClick: () => void }) => {
    return (
        <div className="flex flex-col items-center gap-1.5 group">
            <button 
                onClick={onClick}
                className="w-16 h-16 rounded-[1.2rem] bg-white text-black flex items-center justify-center shadow-sm border border-black/5 active:scale-90 transition-transform duration-200"
            >
                {/* Clone icon with larger size if needed, or just containerize it */}
                <div className="scale-125">{module.icon}</div>
            </button>
            <span className="text-[11px] font-medium text-black/80 tracking-tight text-center leading-3">{module.label}</span>
        </div>
    )
}
