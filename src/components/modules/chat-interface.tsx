import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export const ChatInterface = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "System initialized. I am the portfolio AI assistant. Accessing neural archives... Ready. How can I help you navigate this architecture?",
      timestamp: Date.now(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Acknowledged: "${userMsg.content}". \n\nAccessing restricted memory banks... \n\n[MOCK RESPONSE] Using Vercel AI SDK here would connect to OpenAI/Pinecone to retrieve RAG data about the System Architect's background in Law, Physics, and Engineering.`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full font-sans text-sm bg-transparent">
      {/* Terminal Header / Toolbar */}
      <div className="flex items-center px-4 py-2 border-b border-white/5 bg-white/5 backdrop-blur-sm">
        <span className="text-white/40 text-xs font-semibold tracking-wide">ASSISTANT /// NEURAL_LINK_V2.0</span>
        <div className="ml-auto flex items-center gap-2">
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
          <div
            key={msg.id}
            className={cn(
              "max-w-[80%] rounded-2xl px-4 py-2 shadow-sm",
              msg.role === "user"
                ? "ml-auto bg-[#007AFF] text-white" 
                : "bg-[#2C2C2E] text-white/90" 
            )}
          >
            <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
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

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <div className="flex gap-2 relative">
          <input
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="iMessage"
               className="flex-1 bg-black/20 border border-white/5 rounded-full py-1.5 px-4 text-white focus:outline-none focus:bg-black/40 focus:border-white/20 transition-all font-light text-sm placeholder-white/20"
               autoFocus
           />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-[#007AFF] hover:bg-[#007AFF]/90 text-white w-8 h-8 rounded-full transition-all disabled:opacity-30 disabled:scale-95 flex items-center justify-center active:scale-90"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};
