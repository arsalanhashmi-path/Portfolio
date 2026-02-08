import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ToggleLeft, ToggleRight, MapPin, Briefcase, GraduationCap, 
  Github, Linkedin, Mail, BadgeCheck, Code, Globe, User
} from "lucide-react";
import { BentoGrid } from "../layout/bento-grid";
import { cn } from "@/lib/utils";

export const AboutMe = () => {
  const [tone, setTone] = useState<"recruiter" | "cto">("recruiter");

  const descriptions = {
    recruiter: {
      bio: "An accomplished Full Stack Engineer with a unique background in Law and Physics. I specialize in building scalable web applications using modern technologies like React, Next.js, and Node.js. My strength lies in bridging complex requirements with clean, maintainable code to deliver high-quality user experiences.",
      skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "AWS"],
      experience: "Passionate about meaningful impact and code quality."
    },
    cto: {
      bio: "Architecting distributed systems that bridge theoretical models and production reality. My Physics background drives an obsession with system dynamics and scalability, while my legal training ensures rigorous logic and structure. I design systems engineered to survive contact with the real world.",
      skills: ["System Design", "Distributed Systems", "Event-Driven Patterns", "Rust", "Wasm", "K8s"],
      experience: "Obsessed with latency, fault tolerance, and developer experience."
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto p-4 custom-scrollbar">
      <div className="max-w-7xl mx-auto mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Personal File: ARSALAN_HASHMI</h2>
          <p className="text-neutral-500 text-sm">System Architect // Full Stack Engineer</p>
        </div>
        
        {/* Tone Toggle */}
        <button 
          onClick={() => setTone(tone === "recruiter" ? "cto" : "recruiter")}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all active:scale-95 shadow-sm"
        >
          <span className={cn("text-xs uppercase tracking-wider transition-colors", tone === "recruiter" ? "text-white font-bold" : "text-neutral-500")}>Recruiter</span>
          {tone === "recruiter" ? <ToggleLeft className="w-6 h-6 text-blue-500" /> : <ToggleRight className="w-6 h-6 text-orange-500" />}
          <span className={cn("text-xs uppercase tracking-wider transition-colors", tone === "cto" ? "text-white font-bold" : "text-neutral-500")}>Engineer</span>
        </button>
      </div>

      <BentoGrid className="md:auto-rows-[20rem]">
        
        {/* Profile Card - Image & Core Info */}
        <div className="row-span-1 md:row-span-2 col-span-1 md:col-span-1 rounded-xl bg-black/40 border border-white/10 overflow-hidden relative group">
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
           <img 
              src="/icons/profile.png" 
              alt="Arsalan Hashmi" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
           />
           <div className="absolute bottom-0 left-0 right-0 p-6 z-20 space-y-3">
              <h3 className="text-3xl font-bold text-white tracking-tighter drop-shadow-md">Arsalan Hashmi</h3>
              
              <div className="space-y-2 text-sm text-neutral-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-neutral-400" /> Lahore, Pakistan
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-neutral-400" /> LUMS (Law & Physics)
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" /> Open for Opportunities
                </div>
              </div>
           </div>
        </div>

        {/* Bio Card - Dynamic Text */}
        <div className="col-span-1 md:col-span-2 row-span-1 rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <User className="w-48 h-48" />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={tone}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 relative z-10"
              >
                <div className="flex items-center gap-2 text-neutral-500 mb-2">
                  <BadgeCheck className={cn("w-5 h-5", tone === "recruiter" ? "text-blue-500" : "text-orange-500")} />
                  <span className="text-xs font-mono uppercase tracking-widest">// BIO_EXEC_SUMMARY</span>
                </div>
                <p className="text-lg md:text-xl leading-relaxed text-neutral-200 font-light">
                  {descriptions[tone].bio}
                </p>
                 <p className="text-sm text-neutral-400 border-l-2 border-white/10 pl-3 italic">
                  "{descriptions[tone].experience}"
                </p>
              </motion.div>
            </AnimatePresence>
        </div>

        {/* Skills Card */}
        <div className="col-span-1 row-span-1 rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col">
            <div className="flex items-center gap-2 mb-6 text-neutral-400">
              <Code className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">// CORE_STACK</span>
            </div>
            
            <AnimatePresence mode="wait">
               <motion.div 
                 key={tone}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="flex flex-wrap gap-2 content-start"
               >
                 {descriptions[tone].skills.map((skill) => (
                   <span 
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-neutral-300 hover:bg-white/10 transition-colors cursor-default"
                   >
                     {skill}
                   </span>
                 ))}
               </motion.div>
            </AnimatePresence>
            
            <div className="mt-auto pt-4 flex gap-2">
               <div className="h-1.5 flex-1 rounded-full bg-neutral-800 overflow-hidden">
                  <motion.div 
                    key={tone}
                    initial={{ width: 0 }}
                    animate={{ width: tone === "recruiter" ? "85%" : "95%" }}
                    className={cn("h-full rounded-full", tone === "recruiter" ? "bg-blue-500" : "bg-orange-500")}
                  />
               </div>
            </div>
        </div>

        {/* Connect Card */}
        <div className="col-span-1 row-span-1 rounded-xl p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 backdrop-blur-sm flex flex-col justify-between group hover:border-white/20 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-2 text-neutral-400">
                <Globe className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest">// NETWORK_UPLINK</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Let's Connect</h3>
              <p className="text-sm text-neutral-400">Initialize communication protocol.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
               <a 
                 href="https://github.com/arsalanhashmi-path" 
                 target="_blank" 
                 rel="noreferrer"
                 className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:-translate-y-1"
               >
                 <Github className="w-6 h-6 mb-2 text-white" />
                 <span className="text-[10px] text-neutral-400 uppercase">GitHub</span>
               </a>
               
               <a 
                 href="https://www.linkedin.com/in/arsalan-hashmi-2ba3031bb/" 
                 target="_blank" 
                 rel="noreferrer"
                 className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-white/10 transition-all hover:-translate-y-1"
               >
                 <Linkedin className="w-6 h-6 mb-2 text-[#0077b5]" />
                 <span className="text-[10px] text-neutral-400 uppercase">LinkedIn</span>
               </a>
               
               <a 
                 href="mailto:contact@arsalan.dev" 
                 className="flex flex-col items-center justify-center p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-white/10 transition-all hover:-translate-y-1"
               >
                 <Mail className="w-6 h-6 mb-2 text-emerald-500" />
                 <span className="text-[10px] text-neutral-400 uppercase">Email</span>
               </a>
            </div>
        </div>

      </BentoGrid>
    </div>
  );
};

