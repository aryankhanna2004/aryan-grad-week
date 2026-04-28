import { motion } from "framer-motion";
import { Car, Home, Check, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Choice = null | "stay" | "roadtrip";

type Option = {
  id: "stay" | "roadtrip";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  bullets: string[];
  icon: React.ReactNode;
};

const options: Option[] = [
  {
    id: "stay",
    eyebrow: "Stay in town",
    title: "Stay in Phoenix.",
    description:
      "Open Sunday, back in the city. Straight to Ceremony 1 on Monday night.",
    image: "/images/tempe-marketplace.jpg",
    bullets: ["Open Sunday", "Pool / rest", "Monday: lunch → ceremony", "Shorter drives"],
    icon: <Home className="h-5 w-5" />,
  },
  {
    id: "roadtrip",
    eyebrow: "Grand Canyon loop",
    title: "Hit the road.",
    description:
      "Leave Sunday morning, sleep near the rim, sunrise + chai + Arcosanti, back in time for Ceremony 1.",
    image: "/images/grand-canyon.jpg",
    bullets: [
      "Rock Springs Cafe",
      "Grand Canyon South Rim",
      "Sunrise + Chai Spot Sedona",
      "Home by 6 PM Monday",
    ],
    icon: <Car className="h-5 w-5" />,
  },
];

export function Fork({
  choice,
  onChoose,
}: {
  choice: Choice;
  onChoose: (c: "stay" | "roadtrip") => void;
}) {
  return (
    <section id="fork" className="relative py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_60%)]" />

      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Badge variant="outline" className="mb-4 gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Decision point
          </Badge>
          <h2 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Two roads <span className="italic text-primary">diverge.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Sunday splits the week. Pick your path — Sunday and Monday morning change.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {options.map((opt, i) => {
            const selected = choice === opt.id;
            const dimmed = choice && choice !== opt.id;
            return (
              <motion.button
                key={opt.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onChoose(opt.id)}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius)+4px)] border text-left transition-all duration-500",
                  "border-border bg-card hover:-translate-y-1",
                  selected && "border-primary ring-2 ring-primary/40",
                  dimmed && "opacity-40 hover:opacity-70"
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={opt.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-background/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                    {opt.icon}
                    {opt.eyebrow}
                  </div>
                  {selected && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
                    >
                      <Check className="h-5 w-5" />
                    </motion.div>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
                    {opt.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {opt.description}
                  </p>
                  <ul className="space-y-1.5">
                    {opt.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <span className="h-1 w-1 rounded-full bg-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div
                    className={cn(
                      "mt-auto flex items-center gap-1 text-sm font-semibold transition-colors",
                      selected ? "text-primary" : "text-foreground/70 group-hover:text-primary"
                    )}
                  >
                    {selected ? "Selected" : "Choose this path"}
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        !selected && "group-hover:translate-x-1"
                      )}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
