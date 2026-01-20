import { motion } from "framer-motion";
import clsx from "clsx";

interface MarqueeProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

export default function Marquee({ children, direction = "left", speed = 20, className }: MarqueeProps) {
  return (
    <div className={clsx("flex overflow-hidden whitespace-nowrap mask-image-gradient", className)}>
      <motion.div
        className="flex gap-16 min-w-full shrink-0 items-center py-4"
        initial={{ x: direction === "left" ? 0 : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : 0 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {children}
        {/* Duplicate children for seamless loop */}
        {children} 
        {children}
      </motion.div>
      <motion.div
        className="flex gap-16 min-w-full shrink-0 items-center py-4"
        initial={{ x: direction === "left" ? 0 : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : 0 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
        aria-hidden="true"
      >
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
}
