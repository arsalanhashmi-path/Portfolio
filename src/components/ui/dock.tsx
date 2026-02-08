import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

export const Dock = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-[6.5rem] items-end gap-1.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/20 px-2 pb-2 backdrop-blur-3xl shadow-2xl z-50",
        className
      )}
    >
      {React.Children.map(children, (child) => (
        <DockIcon key={(child as React.ReactElement).key} mouseX={mouseX}>
          {child}
        </DockIcon>
      ))}
    </motion.div>
  );
};

function DockIcon({
  mouseX,
  children,
}: {
  mouseX: any;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [90, 150, 90]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 1000,
    damping: 40,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className="aspect-square rounded-2xl flex items-center justify-center relative group"
    >
      {children}
    </motion.div>
  );
}
