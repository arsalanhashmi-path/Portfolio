import { useState } from "react";
import { Mail, User, Bot } from "lucide-react";
import { ChatInterface } from "./chat-interface";
import { InquirySidebar } from "./inquiry-sidebar";
import { cn } from "@/lib/utils";

type AssistantMode = "ai" | "contact";

export const AssistantLayout = () => {
  const [mode, setMode] = useState<AssistantMode>("ai");

  return (
    <div className="flex h-full">
      {/* Sidebar Navigation */}
      <div className="w-64 flex-shrink-0 bg-black/20 backdrop-blur-3xl border-r border-white/10 flex flex-col">
        {/* Sidebar Header */}
        <div className="h-12 flex items-center px-4 border-b border-white/5">
          <span className="text-xs font-bold text-white/50 uppercase tracking-wider">Communication</span>
        </div>

        {/* Navigation Items */}
        <nav className="p-2 space-y-1">
          <button
            onClick={() => setMode("ai")}
            className={cn(
              "w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3 transition-colors",
              mode === "ai" 
                ? "bg-white/10 text-white font-medium" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center",
              mode === "ai" ? "bg-indigo-500/20 text-indigo-400" : "bg-white/5 text-white/40"
            )}>
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="leading-none mb-0.5">Arsalan's AI</div>
              <div className="text-[10px] opacity-60 font-light">Instant answers</div>
            </div>
          </button>

          <button
            onClick={() => setMode("contact")}
            className={cn(
              "w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3 transition-colors",
              mode === "contact" 
                ? "bg-white/10 text-white font-medium" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
             <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center",
              mode === "contact" ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/40"
            )}>
              <User className="w-4 h-4" />
            </div>
            <div>
              <div className="leading-none mb-0.5">Talk to Arsalan</div>
              <div className="text-[10px] opacity-60 font-light">Send an email</div>
            </div>
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-black/10 relative">
        {mode === "ai" ? (
          <ChatInterface />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 min-h-0">
             <div className="w-full max-w-lg flex flex-col h-full max-h-[600px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
                <div className="p-6 text-center border-b border-white/5 bg-white/5">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-500/20">
                       <Mail className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Get in Touch</h2>
                    <p className="text-white/40 text-xs mt-1">
                      Prefer a direct line? Send me an email and I'll get back to you.
                    </p>
                 </div>
                 <div className="flex-1 min-h-0">
                    <InquirySidebar />
                 </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
