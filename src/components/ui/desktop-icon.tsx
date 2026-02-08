import { cn } from "@/lib/utils";

interface DesktopIconProps {
  label: string;
  icon: string;
  selected?: boolean;
  onClick?: () => void;
  onDoubleClick?: () => void;
  className?: string;
}

export const DesktopIcon = ({ label, icon, selected, onClick, onDoubleClick, className }: DesktopIconProps) => {
  return (
    <div 
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      className={cn(
        "flex flex-col items-center gap-1 p-2 rounded w-24 cursor-pointer transition-all group",
        selected ? "bg-primary/20 border border-primary/30" : "hover:bg-foreground/10",
        className
      )}
    >
      <div className={cn(
        "w-16 h-16 flex items-center justify-center rounded-lg shadow-sm drop-shadow-md",
        selected ? "opacity-100" : "opacity-90 group-hover:opacity-100"
      )}>
        <img src={icon} alt={label} className="w-full h-full object-contain drop-shadow-md" />
      </div>
      <span className={cn(
        "text-xs text-foreground font-medium text-center leading-tight drop-shadow-md px-1 rounded transition-colors",
        selected ? "bg-primary text-primary-foreground" : ""
      )}>
        {label}
      </span>
    </div>
  );
};

interface DesktopIconsProps {
  onLaunch: (id: string) => void;
}

export const DesktopIcons = ({ onLaunch }: DesktopIconsProps) => {
  const icons = [
    { id: "projects", label: "Shipments", icon: "/icons/folder.png" },
    { id: "github", label: "Source", icon: "/icons/github.png" },
    { id: "files", label: "Files", icon: "/icons/document.png" },
    { id: "profile", label: "Profile", icon: "/icons/profile.png" },
  ];

  return (
    <div className="fixed top-8 right-4 flex flex-col gap-6 z-0">
      {icons.map((item) => (
        <DesktopIcon 
          key={item.id} 
          label={item.label} 
          icon={item.icon} 
          onDoubleClick={() => onLaunch(item.id)}
        />
      ))}
    </div>
  );
};
