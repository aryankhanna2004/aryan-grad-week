import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { COUNTDOWN_TARGET_ISO } from "@/data";

function diff(target: number) {
  const now = Date.now();
  const ms = Math.max(0, target - now);
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, past: ms === 0 };
}

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative min-w-[3.5ch] text-center font-display text-5xl leading-none tracking-tight tabular-nums text-foreground md:text-7xl">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function Countdown() {
  const target = new Date(COUNTDOWN_TARGET_ISO).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <section className="relative border-y border-border/60 bg-card/40 py-14">
      <div className="container max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-3 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <GraduationCap className="h-4 w-4 text-primary" />
            Ceremony 1 · Mon May 11 · 7:30 PM
          </div>
          <h2 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
            {t.past ? (
              <>The moment has <span className="italic text-primary">arrived.</span></>
            ) : (
              <>Countdown to <span className="italic text-primary">the big one.</span></>
            )}
          </h2>

          <div className="mt-8 flex items-start justify-center gap-4 md:gap-10">
            <Cell value={t.days} label="Days" />
            <Separator />
            <Cell value={t.hours} label="Hours" />
            <Separator />
            <Cell value={t.minutes} label="Min" />
            <Separator />
            <Cell value={t.seconds} label="Sec" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Separator() {
  return (
    <div className="self-center pt-2 font-display text-4xl text-muted-foreground/40 md:text-6xl">
      :
    </div>
  );
}
