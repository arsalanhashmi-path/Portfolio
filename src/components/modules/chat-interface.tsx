import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAction } from "convex/react";
import { api } from "../../../convex/_generated/api";

const MAX_REQUESTS = 15;
const STORAGE_KEY = "portfolio_chat_usage";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  sources?: Array<{
    title?: string;
    source?: string;
    url?: string;
  }>;
}

// Get usage count from localStorage
function getUsageCount(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return 0;
    const data = JSON.parse(stored);
    // Reset if it's a new day
    const today = new Date().toDateString();
    if (data.date !== today) return 0;
    return data.count || 0;
  } catch {
    return 0;
  }
}

// Update usage count in localStorage
function incrementUsage(): number {
  const today = new Date().toDateString();
  const current = getUsageCount();
  const newCount = current + 1;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, count: newCount }));
  return newCount;
}

export const ChatInterface = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm Arsalan's portfolio assistant. I can answer questions about his projects, skills, and experience. What would you like to know?",
      timestamp: Date.now(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const chat = useAction(api.chat.chat);

  // Load usage count on mount
  useEffect(() => {
    setUsageCount(getUsageCount());
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const isLimitReached = usageCount >= MAX_REQUESTS;
  const remainingRequests = Math.max(0, MAX_REQUESTS - usageCount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping || isLimitReached) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await chat({ message: input });
      
      // Increment usage after successful request
      const newCount = incrementUsage();
      setUsageCount(newCount);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.answer,
        timestamp: Date.now(),
        sources: response.sources,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error processing your request. Please make sure the knowledge base has been initialized.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full font-sans text-sm bg-transparent">
      {/* Terminal Header / Toolbar */}
      <div className="flex items-center px-4 py-2 border-b border-white/5 bg-white/5 backdrop-blur-sm">
        <span className="text-white/40 text-xs font-semibold tracking-wide flex items-center gap-2">
          <Sparkles className="w-3 h-3" />
          RAG ASSISTANT
        </span>
        <div className="ml-auto flex items-center gap-3">
           {/* Usage counter */}
           <span className={cn(
             "text-[10px] font-medium",
             isLimitReached ? "text-red-400" : "text-white/40"
           )}>
             {remainingRequests}/{MAX_REQUESTS} left
           </span>
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
           <span className="text-[10px] text-emerald-500 font-bold tracking-widest">ONLINE</span>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
      >
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-1">
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-2 shadow-sm",
                msg.role === "user"
                  ? "ml-auto bg-[#007AFF] text-white" 
                  : "bg-[#2C2C2E] text-white/90" 
              )}
            >
              <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
            </div>
            {/* Show sources for assistant messages */}
            {msg.role === "assistant" && msg.sources && msg.sources.length > 0 && (
              <div className="flex flex-wrap gap-1 max-w-[80%]">
                {msg.sources.filter(s => s.title).slice(0, 3).map((source, i) => (
                  <a
                    key={i}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] px-2 py-0.5 bg-white/10 text-white/50 rounded-full hover:bg-white/20 transition-colors"
                  >
                    {source.source === "github" ? "📦" : "📄"} {source.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
           <div className="bg-[#2C2C2E] text-neutral-400 max-w-[80%] rounded-2xl px-4 py-2 flex items-center gap-2 w-fit">
             <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}/>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}/>
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}/>
             </div>
           </div>
        )}
      </div>

      {/* Rate Limit Warning */}
      {isLimitReached && (
        <div className="px-4 py-2 bg-red-500/10 border-t border-red-500/20 flex items-center gap-2 text-red-400 text-xs">
          <AlertCircle className="w-3.5 h-3.5" />
          Daily limit reached. Come back tomorrow!
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <div className="flex gap-2 relative">
          <input
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder={isLimitReached ? "Daily limit reached..." : "Ask about projects, skills, experience..."}
               disabled={isLimitReached}
               className={cn(
                 "flex-1 bg-black/20 border border-white/5 rounded-full py-1.5 px-4 text-white focus:outline-none focus:bg-black/40 focus:border-white/20 transition-all font-light text-sm placeholder-white/20",
                 isLimitReached && "opacity-50 cursor-not-allowed"
               )}
               autoFocus
           />
          <button
            type="submit"
            disabled={!input.trim() || isTyping || isLimitReached}
            className="bg-[#007AFF] hover:bg-[#007AFF]/90 text-white w-8 h-8 rounded-full transition-all disabled:opacity-30 disabled:scale-95 flex items-center justify-center active:scale-90"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};
