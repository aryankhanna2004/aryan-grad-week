import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Hero } from "@/components/Hero";
import { Countdown } from "@/components/Countdown";
import { TracingRoad } from "@/components/TracingRoad";
import { DayBlock } from "@/components/DayBlock";
import { Fork } from "@/components/Fork";
import { days } from "@/data";

type Choice = null | "stay" | "roadtrip";

// Fork shows after Saturday (the arrival day)
const PRE_FORK_END = "2026-05-09";
// Sunday + Monday are affected by the choice
const BRANCH_DAYS = ["2026-05-10", "2026-05-11"];

function Header({ choice, onReset }: { choice: Choice; onReset: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 glass">
      <div className="container flex h-14 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg">
          <GraduationCap className="h-5 w-5 text-primary" />
          <span>Grad Week '26</span>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground sm:inline">
            · May 9–15
          </span>
        </a>
        <AnimatePresence>
          {choice && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Button variant="secondary" size="sm" onClick={onReset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset path
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="container flex flex-col items-center gap-4 py-16 text-center">
        <GraduationCap className="h-10 w-10 text-primary" />
        <h3 className="font-display text-4xl leading-tight md:text-5xl">
          Here's to the <span className="italic text-primary">next chapter.</span>
        </h3>
        <p className="text-sm text-muted-foreground">
          Congrats, graduate. May 9 – 15, 2026.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [choice, setChoice] = useState<Choice>(null);
  const branchRef = useRef<HTMLDivElement | null>(null);

  const preForkDays = days.filter((d) => d.dateISO <= PRE_FORK_END);
  const branchDays = days.filter((d) => BRANCH_DAYS.includes(d.dateISO));
  const postBranchDays = days.filter(
    (d) => d.dateISO > BRANCH_DAYS[BRANCH_DAYS.length - 1]
  );

  useEffect(() => {
    if (!choice || !branchRef.current) return;
    const t = setTimeout(() => {
      branchRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
    return () => clearTimeout(t);
  }, [choice]);

  return (
    <div className="relative min-h-screen">
      <Header choice={choice} onReset={() => setChoice(null)} />

      <Hero />

      <Countdown />

      <main id="week" className="relative">
        <div className="container max-w-4xl">
          <TracingRoad>
            {preForkDays.map((d, i) => (
              <DayBlock key={d.dateISO} day={d} index={i} />
            ))}

            <Fork choice={choice} onChoose={setChoice} />

            <AnimatePresence mode="wait">
              {!choice && (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pl-10 md:pl-20 lg:pl-24"
                >
                  <div className="flex flex-col items-start gap-3 py-12">
                    <Badge variant="muted">Waiting on your call</Badge>
                    <p className="max-w-md font-display text-2xl italic text-muted-foreground">
                      Pick a path above to keep driving.
                    </p>
                  </div>
                </motion.div>
              )}

              {choice && (
                <motion.div
                  key={choice}
                  ref={branchRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {branchDays.map((d, i) => (
                    <DayBlock
                      key={d.dateISO}
                      day={d}
                      index={preForkDays.length + i}
                      pathId={choice === "roadtrip" ? "roadtrip" : "default"}
                    />
                  ))}
                  {postBranchDays.map((d, i) => (
                    <DayBlock
                      key={d.dateISO}
                      day={d}
                      index={preForkDays.length + branchDays.length + i}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </TracingRoad>
        </div>
      </main>

      <Footer />
    </div>
  );
}
