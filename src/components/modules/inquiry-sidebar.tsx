import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAction } from "convex/react";
import { api } from "../../../convex/_generated/api";



export const InquirySidebar = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const sendEmail = useAction(api.contact.send);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      await sendEmail({
        name,
        email,
        subject,
        message,
      });
      
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }, 3000);
    } catch (err: any) {
      console.error("Email error:", err);
      setStatus("error");
      setErrorMsg("Failed to send. Please try again or email directly.");
    }
  };

  return (
    <div className="flex flex-col h-full font-sans bg-transparent">
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col p-6 space-y-3 overflow-y-auto">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] text-white/40 font-medium ml-1 uppercase tracking-wider">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-black/30 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] text-white/40 font-medium ml-1 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-black/30 transition-all"
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[11px] text-white/40 font-medium ml-1 uppercase tracking-wider">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project Inquiry..."
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-black/30 transition-all"
            />
          </div>
          
          <div className="space-y-1.5 flex-1 flex flex-col min-h-0">
            <label className="text-[11px] text-white/40 font-medium ml-1 uppercase tracking-wider">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can I help you?"
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-black/30 transition-all resize-none flex-1 min-h-[80px]"
            />
          </div>
        </div>

        {status === "error" && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-2 text-xs text-red-400 flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5" />
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending" || status === "success"}
          className={cn(
            "w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.98] mt-auto",
            status === "success"
              ? "bg-emerald-500 text-white shadow-emerald-500/20"
              : "bg-[#007AFF] hover:bg-[#007AFF]/90 text-white shadow-blue-500/20"
          )}
        >
          {status === "sending" ? (
            <span className="animate-pulse">Sending...</span>
          ) : status === "success" ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Message Sent!
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
};
