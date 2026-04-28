import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Tracing road timeline — a vertical line on the left that fills in as the user scrolls through
 * its content. Inspired by aceternity/react-bits Tracing Beam.
 */
export function TracingRoad({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 25%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
  });

  const y1 = useTransform(smoothProgress, [0, 0.8], [0, 1]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Road rail (left side on desktop, hidden on mobile) */}
      <div className="pointer-events-none absolute left-6 top-0 hidden h-full md:block lg:left-10">
        <svg className="h-full w-[2px]" preserveAspectRatio="none" aria-hidden>
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="100%"
            stroke="hsl(var(--border))"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          <motion.line
            x1="1"
            y1="0"
            x2="1"
            y2="100%"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            style={{
              pathLength: y1,
            }}
            initial={{ pathLength: 0 }}
          />
        </svg>
        {/* Dot that follows scroll */}
        <motion.div
          style={{ top: useTransform(y2, [0, 1], ["0%", "100%"]) }}
          className="absolute -left-[5px] h-3 w-3 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]"
        />
      </div>

      {/* Mobile thin left rail */}
      <div className="pointer-events-none absolute left-4 top-0 h-full md:hidden">
        <div className="h-full w-px bg-border" />
        <motion.div
          style={{ scaleY: y1, transformOrigin: "top" }}
          className="absolute left-0 top-0 h-full w-px bg-primary"
        />
      </div>

      {children}
    </div>
  );
}
