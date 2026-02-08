import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface WindowProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const AppWindow = ({ isOpen, onClose, title, children, sidebar, className }: WindowProps & { sidebar?: React.ReactNode }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 20, filter: "blur(10px)" }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            drag
            dragMomentum={false}
            className={cn(
              "pointer-events-auto flex flex-col overflow-hidden rounded-xl border border-white/20 shadow-2xl w-[900px] h-[650px] ring-1 ring-black/10",
              "bg-white/10 backdrop-blur-2xl saturate-150", // iOS/macOS Liquid Glass feel
              className
            )}
            style={{ position: 'absolute' }}
          >
            <div className="flex h-full">
              {/* Sidebar Area */}
              {sidebar && (
                <div className="w-64 flex-shrink-0 bg-black/20 backdrop-blur-3xl border-r border-white/10 flex flex-col">
                  {/* Sidebar Header (Matches Window Header height) */}
                  <div className="h-12 flex items-center px-4 border-b border-white/5">
                    <div className="flex items-center gap-2 group">
                      <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80 border border-black/10 shadow-sm transition-colors text-[0px] group-hover:text-[8px] flex items-center justify-center text-black/50 font-bold">×</button>
                      <div className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10 shadow-sm" />
                      <div className="w-3 h-3 rounded-full bg-[#28C840] border border-black/10 shadow-sm" />
                    </div>
                  </div>
                  {/* Sidebar Content */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {sidebar}
                  </div>
                </div>
              )}

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col min-w-0 bg-black/10">
                 {/* Window Header (if no sidebar, controls go here) */}
                {!sidebar && (
                  <div className="h-12 flex items-center justify-between px-4 border-b border-white/10 bg-white/5 cursor-grab active:cursor-grabbing">
                    <div className="flex items-center gap-2 group">
                      <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80 border border-black/10 shadow-sm transition-colors" />
                      <div className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10 shadow-sm" />
                      <div className="w-3 h-3 rounded-full bg-[#28C840] border border-black/10 shadow-sm" />
                    </div>
                    <div className="font-medium text-sm text-white/70 tracking-wide shadow-black/50 drop-shadow-sm select-none">{title}</div>
                    <div className="w-14" />
                  </div>
                )}
                
                {/* Header for Title when sidebar exists */}
                {sidebar && (
                   <div className="h-12 flex items-center justify-between px-6 border-b border-white/10 bg-white/5 cursor-grab active:cursor-grabbing">
                      <div className="font-medium text-sm text-white/70 tracking-wide shadow-black/50 drop-shadow-sm select-none mx-auto">{title}</div>
                   </div>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto relative p-0">
                  {children}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
