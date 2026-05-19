/**
 * ExperienceTimeline
 *
 * Vertical tab-list (left) + animated content panel (right).
 * Uses Motion layoutId for the sliding active indicator — GPU-composited,
 * zero overlap, works at any screen size.
 *
 * Interaction:
 *  - Click a tab  → content slides in from the correct direction
 *  - Auto-cycles  → pauses on hover / focus
 */

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
} from "motion/react";
import { ArrowRight, Cloud, Server, Lock } from "lucide-react";
import { Link } from "react-router-dom";

/* ─── types ──────────────────────────────────────────────────────────── */
interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date: string;
  impact: string;
  tags: string[];
}

interface Props {
  items: ExperienceItem[];
}

/* ─── constants ──────────────────────────────────────────────────────── */
const ICONS: React.ElementType[] = [Cloud, Lock, Server];
const AUTO_INTERVAL = 4000; // ms between auto-advances

/* ─── tiny helpers ───────────────────────────────────────────────────── */
const EASE = [0.4, 0, 0.2, 1] as const;

/* ─── component ──────────────────────────────────────────────────────── */
export default function RadialOrbitalTimeline({ items }: Props) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1); // 1 = down, -1 = up
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* auto-cycle */
  useEffect(() => {
    if (paused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % items.length);
    }, AUTO_INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, items.length]);

  const go = (idx: number) => {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
    /* restart timer after manual pick */
    if (timerRef.current) clearInterval(timerRef.current);
    if (!paused) {
      timerRef.current = setInterval(() => {
        setDirection(1);
        setActive((prev) => (prev + 1) % items.length);
      }, AUTO_INTERVAL);
    }
  };

  const item = items[active];

  /* slide variants — content enters/exits vertically */
  const variants = {
    enter: (d: number) => ({ opacity: 0, y: d * 24 }),
    center: { opacity: 1, y: 0 },
    exit:  (d: number) => ({ opacity: 0, y: d * -24 }),
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-10 xl:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* ── Tab list ─────────────────────────────────────────────────── */}
      <LayoutGroup id="exp-tabs">
        <div
          className="lg:col-span-4 flex flex-row lg:flex-col gap-2 lg:gap-1 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0"
          style={{ scrollbarWidth: "none" }}
          role="tablist"
          aria-label="Experience entries"
        >
          {items.map((it, i) => {
            const Icon = ICONS[i] || Server;
            const isActive = active === i;

            return (
              <button
                key={it.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`exp-panel-${it.id}`}
                onClick={() => go(i)}
                className={[
                  "relative flex-shrink-0 lg:flex-shrink text-left w-[200px] lg:w-full",
                  "px-4 py-4 lg:py-5 rounded-none",
                  "border transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent",
                  isActive
                    ? "border-accent/40 bg-surface/10"
                    : "border-surface/40 bg-transparent hover:border-surface hover:bg-surface/5",
                ].join(" ")}
              >
                {/* sliding pill indicator */}
                {isActive && (
                  <motion.span
                    layoutId="exp-active-pill"
                    className="absolute inset-0 border-l-2 border-accent pointer-events-none"
                    transition={{ type: "spring", stiffness: 380, damping: 36 }}
                  />
                )}

                <div className="relative flex items-start gap-3">
                  <span
                    className={[
                      "mt-0.5 flex-shrink-0 transition-colors duration-200",
                      isActive ? "text-accent" : "text-muted",
                    ].join(" ")}
                  >
                    <Icon size={16} />
                  </span>

                  <div className="min-w-0">
                    <p
                      className={[
                        "font-sans text-sm leading-tight truncate transition-colors duration-200",
                        isActive ? "text-fg" : "text-muted",
                      ].join(" ")}
                    >
                      {it.company}
                    </p>
                    <p className="font-mono text-[10px] text-muted/60 mt-0.5 truncate">
                      {it.date}
                    </p>
                  </div>
                </div>

                {/* progress bar — only on active, auto-advances */}
                {isActive && !paused && (
                  <motion.span
                    key={`${it.id}-bar`}
                    className="absolute bottom-0 left-0 h-px bg-accent/50"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: AUTO_INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* ── Content panel ────────────────────────────────────────────── */}
      <div
        className="lg:col-span-8 relative overflow-hidden"
        style={{ minHeight: 360 }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={item.id}
            id={`exp-panel-${item.id}`}
            role="tabpanel"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: EASE }}
            className="w-full"
          >
            {/* card */}
            <div className="border border-surface bg-surface/5 p-7 md:p-10 relative overflow-hidden">

              {/* corner accents */}
              <span className="absolute top-0 right-0 w-10 h-px bg-accent/30 pointer-events-none" />
              <span className="absolute top-0 right-0 w-px h-10 bg-accent/30 pointer-events-none" />
              <span className="absolute bottom-0 left-0 w-10 h-px bg-accent/30 pointer-events-none" />
              <span className="absolute bottom-0 left-0 w-px h-10 bg-accent/30 pointer-events-none" />

              {/* ambient glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/4 blur-[80px] rounded-full pointer-events-none" />

              {/* meta row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-surface/40">
                <span className="flex items-center gap-2 font-mono text-[11px] text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  SYSTEM.EXP_LOG // {item.id}
                </span>
                <span className="font-mono text-[11px] text-muted">{item.date}</span>
              </div>

              {/* role + company */}
              <h3 className="font-sans text-2xl md:text-3xl lg:text-4xl text-fg leading-tight mb-1">
                {item.role}
              </h3>
              <p className="font-mono text-sm text-accent/80 mb-7">{item.company}</p>

              {/* impact */}
              <div className="border-l-2 border-accent/35 pl-4 mb-7">
                <p className="font-mono text-sm md:text-base text-fg/70 leading-relaxed">
                  {item.impact}
                </p>
              </div>

              {/* tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-3 py-1 border border-surface/50 bg-surface/20 text-muted hover:text-accent hover:border-accent/40 transition-colors cursor-default"
                  >
                    --{tag.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center justify-between">
                {/* step indicator */}
                <div className="flex items-center gap-1.5">
                  {items.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      aria-label={`Go to experience ${i + 1}`}
                      className={[
                        "h-px transition-all duration-300 focus:outline-none",
                        i === active
                          ? "w-8 bg-accent"
                          : "w-3 bg-surface hover:bg-muted/50",
                      ].join(" ")}
                    />
                  ))}
                </div>

                <Link
                  to={`/experience/${item.id}`}
                  onClick={() =>
                    sessionStorage.setItem("homeScrollY", window.scrollY.toString())
                  }
                  className="inline-flex items-center gap-3 font-mono text-sm text-bg bg-accent px-5 py-2.5 hover:bg-white transition-colors group/btn"
                >
                  ACCESS RECORDS
                  <ArrowRight
                    size={15}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
