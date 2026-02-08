import { Search } from "lucide-react";
import { useState, useEffect } from "react";

export const Topbar = () => {
  const [time, setTime] = useState<string>("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { 
        weekday: "short", 
        month: "short", 
        day: "numeric", 
        hour: "numeric", 
        minute: "2-digit" 
      }));
    };
    
    // Initial check for dark mode
    setIsDark(document.documentElement.classList.contains("dark"));

    // Listener for theme changes from Settings
    const handleThemeChange = () => {
        setIsDark(document.documentElement.classList.contains("dark"));
    };
    window.addEventListener("theme-change", handleThemeChange);
    
    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);
    return () => {
        clearInterval(interval);
        window.removeEventListener("theme-change", handleThemeChange);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-background/60 backdrop-blur-2xl border-b border-border flex items-center justify-between px-4 z-50 text-[13px] font-medium text-foreground/80 select-none shadow-sm transition-colors duration-300">
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <img src={isDark ? "/icons/apple-white.svg" : "/icons/apple-dark.svg"} alt="Apple" className="w-5 h-5 object-contain opacity-80 hover:opacity-100 cursor-pointer" />
        <span className="font-bold cursor-pointer hover:bg-black/5 px-2 py-0.5 rounded transition-colors">System</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-muted-foreground">
            <Search 
                onClick={() => window.dispatchEvent(new Event("spotlight-toggle"))}
                className="w-4 h-4 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" 
            />
        </div>
        <span className="font-variant-numeric tabular-nums text-foreground/80">{time}</span>
      </div>
    </div>
  );
};
