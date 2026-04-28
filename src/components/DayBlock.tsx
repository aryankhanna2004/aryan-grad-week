import { motion } from "framer-motion";
import { ArrowUpRight, Sun, CloudSun, Cloud, Sparkles, Utensils, Images } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Day, ScheduleItem, Weather } from "@/data";

function WeatherChip({ weather }: { weather?: Weather }) {
  if (!weather) return null;
  const Icon =
    weather.icon === "sun" ? Sun : weather.icon === "cloud-sun" ? CloudSun : Cloud;
  return (
    <Badge variant="outline" className="gap-1.5 border-border/60 font-mono text-[11px]">
      <Icon className="h-3 w-3" />
      {weather.high}° / {weather.low}°
    </Badge>
  );
}

function ScheduleRow({
  item,
  index,
  isLast,
}: {
  item: ScheduleItem;
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div className="flex gap-4 md:gap-6">
        {/* Time column */}
        <div className="w-16 shrink-0 pt-4 text-right md:w-20">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {item.time}
          </div>
        </div>

        {/* Dot + connector */}
        <div className="relative flex flex-col items-center pt-5">
          <div
            className={cn(
              "h-2.5 w-2.5 rounded-full border-2 border-background",
              item.highlight
                ? "bg-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                : "bg-muted-foreground/50"
            )}
          />
          {!isLast && <div className="mt-1 w-px flex-1 bg-border" />}
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1 pb-6">
          <Card
            className={cn(
              "overflow-hidden transition-all",
              item.highlight && "border-primary/40 ring-1 ring-primary/20"
            )}
          >
            {item.image && (
              <div className="relative aspect-[21/9] overflow-hidden md:aspect-[16/6]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <Badge
                    variant={item.highlight ? "default" : "outline"}
                    className={cn(
                      "border-white/20 bg-black/60 text-white backdrop-blur",
                      item.highlight && "border-primary bg-primary text-primary-foreground"
                    )}
                  >
                    {item.highlight && <Sparkles className="h-3 w-3" />}
                    {item.label}
                  </Badge>
                </div>
              </div>
            )}

            <div className={cn("p-4 md:p-5", !item.image && "py-4")}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {!item.image && (
                    <Badge
                      variant={item.highlight ? "default" : "muted"}
                      className="mb-1.5"
                    >
                      {item.highlight && <Sparkles className="h-3 w-3" />}
                      {item.label}
                    </Badge>
                  )}
                  <h3
                    className={cn(
                      "font-display leading-tight tracking-tight",
                      item.highlight ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
                    )}
                  >
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-full bg-secondary p-2 text-muted-foreground transition hover:bg-primary hover:text-primary-foreground"
                    aria-label={`Visit ${item.name}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              {item.food && item.food.length > 0 && (
                <div className="mt-4">
                  <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    <Utensils className="h-3 w-3" />
                    What to order
                  </div>
                  <div
                    className={cn(
                      "grid gap-2",
                      item.food.length >= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
                    )}
                  >
                    {item.food.slice(0, 4).map((f) => (
                      <figure
                        key={f.name}
                        className="group/f relative aspect-square overflow-hidden rounded-lg bg-muted"
                      >
                        <img
                          src={f.image}
                          alt={f.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/f:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                        <figcaption className="absolute inset-x-0 bottom-0 p-2 text-[10px] font-medium leading-tight text-white">
                          {f.name}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {item.gallery && item.gallery.length > 0 && (
                <div className="mt-4">
                  <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    <Images className="h-3 w-3" />
                    On the walk
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {item.gallery.map((g, gi) => (
                      <figure
                        key={gi}
                        className="group/f relative aspect-[4/5] overflow-hidden rounded-lg bg-muted"
                      >
                        <img
                          src={g.image}
                          alt={g.name ?? ""}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/f:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                        {g.name && (
                          <figcaption className="absolute inset-x-0 bottom-0 p-2 text-[10px] font-medium leading-tight text-white">
                            {g.name}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

export function DayBlock({
  day,
  index,
  pathId = "default",
}: {
  day: Day;
  index: number;
  pathId?: "default" | "roadtrip";
}) {
  const path = day.paths.find((p) => p.id === pathId) ?? day.paths[0];

  return (
    <section
      id={`day-${day.dateISO}`}
      className="relative pl-10 pt-10 md:pl-20 md:pt-14 lg:pl-24"
    >
      {/* Pin aligned with road */}
      <div className="absolute left-[10px] top-[62px] z-10 md:left-[22px] md:top-[72px] lg:left-[38px]">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
          <div className="relative h-4 w-4 rounded-full border-2 border-background bg-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.2)]" />
        </motion.div>
      </div>

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Day {String(index + 1).padStart(2, "0")} · {day.weekday}
          </span>
          <span className="h-px w-8 bg-border" />
          <span className="font-display text-base text-primary">{day.date}</span>
          {day.emoji && <span className="text-sm">{day.emoji}</span>}
          <WeatherChip weather={day.weather} />
        </div>
        <h2 className="mt-2 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
          {day.headline}
        </h2>
        {path.tagline && (
          <p className="mt-2 max-w-xl italic text-muted-foreground">{path.tagline}</p>
        )}
      </motion.header>

      <div className="pl-0">
        {path.items.map((item, i) => (
          <ScheduleRow
            key={`${day.dateISO}-${i}`}
            item={item}
            index={i}
            isLast={i === path.items.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
