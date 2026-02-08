import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToggleLeft, ToggleRight, MapPin, Briefcase, GraduationCap } from "lucide-react";

export const AboutMe = () => {
  const [tone, setTone] = useState<"recruiter" | "cto">("recruiter");

  const descriptions = {
    recruiter: {
      bio: "I am a Full Stack Engineer with a background in Law and Physics, bringing a unique interdisciplinary perspective to software development. I specialize in building scalable web applications using modern technologies like React, Next.js, and Node.js. I have a proven track record of delivering high-quality user experiences and robust backend systems.",
      skills: "React, TypeScript, Node.js, Tailwind CSS, PostgreSQL, AWS",
      experience: "Focus on delivering business value through clean, maintainable code."
    },
    cto: {
      bio: "I architect distributed systems that bridge the gap between theoretical models and production reality. My background in Physics drives my obsession with system dynamics and scalability, while my Law degree ensures rigorous logic and structure in my codebases. I don't just write code; I design systems that survive contact with the real world.",
      skills: "System Architecture, Distributed Systems, Event-Driven Patterns, Rust, Wasm",
      experience: "Obsessed with latency, fault tolerance, and developer experience."
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
        <h2 className="text-2xl font-bold">Personal File: ARSALAN_HASHMI</h2>
        <button 
          onClick={() => setTone(tone === "recruiter" ? "cto" : "recruiter")}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
        >
          <span className={`text-xs uppercase tracking-wider ${tone === "recruiter" ? "text-white font-bold" : "text-neutral-500"}`}>Recruiter</span>
          {tone === "recruiter" ? <ToggleLeft className="w-6 h-6 text-blue-500" /> : <ToggleRight className="w-6 h-6 text-orange-500" />}
          <span className={`text-xs uppercase tracking-wider ${tone === "cto" ? "text-white font-bold" : "text-neutral-500"}`}>CTO / Engineer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
        {/* Visual Column */}
        <div className="lg:col-span-1 space-y-6">
           <div className="aspect-square rounded-2xl bg-neutral-900 border border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              {/* Replace with actual image */}
              <div className="w-full h-full flex items-center justify-center text-neutral-600 bg-neutral-950">
                 <img src="/icons/profile.png" alt="Profile" className="w-full h-full object-cover opacity-80" />
              </div>
           </div>
           
           <div className="space-y-4">
             <div className="flex items-center gap-3 text-sm text-neutral-300">
               <MapPin className="w-4 h-4 text-neutral-500" /> Lahore, Pakistan
             </div>
             <div className="flex items-center gap-3 text-sm text-neutral-300">
               <Briefcase className="w-4 h-4 text-neutral-500" /> Open for Opportunities
             </div>
             <div className="flex items-center gap-3 text-sm text-neutral-300">
               <GraduationCap className="w-4 h-4 text-neutral-500" /> LUMS (Law & Physics)
             </div>
           </div>
        </div>

        {/* Text Column */}
        <div className="lg:col-span-2 relative">
           <AnimatePresence mode="wait">
             <motion.div
               key={tone}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.2 }}
               className="space-y-6"
             >
               <div>
                 <h3 className="text-sm font-mono text-neutral-500 mb-2 uppercase tracking-widest">// BIO_EXEC_SUMMARY</h3>
                 <p className="text-lg leading-relaxed text-neutral-200">
                   {descriptions[tone].bio}
                 </p>
               </div>

               <div>
                 <h3 className="text-sm font-mono text-neutral-500 mb-2 uppercase tracking-widest">// CORE_COMPETENCIES</h3>
                 <p className="text-neutral-300 font-mono">
                   {descriptions[tone].skills}
                 </p>
               </div>

               <div>
                 <h3 className="text-sm font-mono text-neutral-500 mb-2 uppercase tracking-widest">// MISSION_STATEMENT</h3>
                 <p className="text-neutral-300">
                   {descriptions[tone].experience}
                 </p>
               </div>
             </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
