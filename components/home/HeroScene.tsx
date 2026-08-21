"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useMotionSafe } from "@/lib/hooks/useMotionSafe";

/**
 * HeroScene — a WebGL-free layered parallax scene for the hero's right side.
 * Three stacked layers at increasing "depth response" give premium depth +
 * sustained motion with CSS + framer-motion only:
 *
 *   Layer 1 (glow)  — a big blurred radial ambient glow; slowest to everything.
 *   Layer 2 (logo)  — the real 2D JOBKREATORS lockup (theme-aware), gentle float.
 *   Layer 3 (chips) — four floating stat chips at varying depths, each drifting.
 *
 * Each layer composes THREE independent transforms via nested elements so they
 * never fight over a single `transform`:
 *   scroll-parallax  →  mouse-parallax (damped spring)  →  idle drift/float.
 *
 * All motion gates on useMotionSafe(); mouse parallax additionally requires a
 * hover-capable (non-touch) device. Mobile drops to a lighter scene.
 *
 * LAYOUT CONTRACT — the logo is the hero and NOTHING may cover it.
 * The scene column is narrow (~460px inside the lg `3fr_2fr` grid), so there is
 * no safe horizontal negative space beside the lockup. The clearance therefore
 * lives ABOVE and BELOW it: the container is deliberately much taller than the
 * lockup and every chip is parked in a corner inside those two bands. At lg the
 * band is ~171px per side against a ~52px chip, and the leftover slack has to
 * stay larger than everything that can push a chip toward the lockup:
 *
 *   scroll-parallax delta (chip 85px − logo 60px) .......... 25px
 *   mouse-parallax    (max chip 22px + logo 10px) .......... 32px
 *   idle drift        (max chip amplitude) ................. ~8px
 *   ------------------------------------------------------------
 *   worst-case convergence .................................. 65px
 *
 * Measured at rest the tightest chip↔logo gap is 72px (1280–1920px) and 31px at
 * 640px, where the scene is frozen; driving scroll 0→900px against both cursor
 * extremes bottoms out at 54px of remaining gap. If you retune any multiplier,
 * drift amplitude, container height or logo width, re-measure.
 */

const SPRING = { stiffness: 150, damping: 30 } as const;

// 8-point (≈circle) drift for the glow — radius 40px, linear 20s loop.
const GLOW_DRIFT = {
  x: [40, 28, 0, -28, -40, -28, 0, 28, 40],
  y: [0, 28, 40, 28, 0, -28, -40, -28, 0],
};

// Per-chip idle drifts. Amplitudes are capped at 8px — see the motion budget in
// the file header; larger values eat into the chip↔logo clearance.
const CHIP1_DRIFT = { x: [0, 8, 0, -8, 0], y: [0, -8, 0, 8, 0] }; // diamond, 12s
const CHIP2_DRIFT = { x: [0, 0, 0], y: [0, -7, 0] }; // up/down, 5s
const CHIP3_DRIFT = { x: [0, 7, 0, -7, 0], y: [0, 7, 0, -7, 0] }; // diagonal, 10s
const CHIP4_DRIFT = {
  x: [8, 5.6, 0, -5.6, -8, -5.6, 0, 5.6, 8],
  y: [0, 5.6, 8, 5.6, 0, -5.6, -8, -5.6, 0],
}; // small circle, 9s

type ChipProps = {
  style: CSSProperties;
  value: string;
  label: string;
  dot?: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollY?: MotionValue<number>;
  drift?: { x: number[]; y: number[] };
  driftDur: number;
  driftEase: "linear" | "easeInOut";
  driftActive: boolean;
  motionSafe: boolean;
};

function Chip({
  style,
  value,
  label,
  dot,
  mouseX,
  mouseY,
  scrollY,
  drift,
  driftDur,
  driftEase,
  driftActive,
  motionSafe,
}: ChipProps) {
  return (
    <div className="pointer-events-none absolute z-20" style={style}>
      {/* scroll → mouse → drift */}
      <motion.div style={{ y: scrollY }}>
        <motion.div style={{ x: mouseX, y: mouseY }}>
          <motion.div
            animate={driftActive && drift ? { x: drift.x, y: drift.y } : undefined}
            transition={
              driftActive && drift
                ? { duration: driftDur, ease: driftEase, repeat: Infinity }
                : undefined
            }
          >
            {/* pointer-events-auto only on the card itself so the chip can take a
                whisper of hover; the mousemove still bubbles to the scene, so
                parallax keeps tracking. */}
            <div className="pointer-events-auto rounded-xl border border-border-strong bg-surface px-3 py-2 shadow-[var(--shadow-md)] backdrop-blur-sm transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:scale-[1.03] hover:border-accent hover:shadow-[var(--shadow-lg)] motion-reduce:transition-none motion-reduce:hover:scale-100 dark:bg-surface-2/80 dark:shadow-[var(--shadow-glow-accent)] dark:backdrop-blur-md">
              <div className="flex items-center leading-none">
                {dot && (
                  <motion.span
                    aria-hidden
                    className="mr-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright"
                    animate={motionSafe ? { opacity: [0.4, 1, 0.4] } : undefined}
                    transition={motionSafe ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : undefined}
                  />
                )}
                <span className="font-display text-[18px] font-bold leading-none text-accent">
                  {value}
                </span>
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-wide text-text-subtle">
                {label}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HeroScene() {
  const motionSafe = useMotionSafe();
  const sceneRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTiny, setIsTiny] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqTiny = window.matchMedia("(max-width: 399px)"); // hide chips below 400px
    const mqHover = window.matchMedia("(hover: hover)");
    const apply = () => {
      setIsMobile(mqMobile.matches);
      setIsTiny(mqTiny.matches);
      setCanHover(mqHover.matches);
    };
    apply();
    mqMobile.addEventListener("change", apply);
    mqTiny.addEventListener("change", apply);
    mqHover.addEventListener("change", apply);
    return () => {
      mqMobile.removeEventListener("change", apply);
      mqTiny.removeEventListener("change", apply);
      mqHover.removeEventListener("change", apply);
    };
  }, []);

  // Motion gates. On mobile (<md) the scene FREEZES: no glow drift, no logo float,
  // no logo scroll-parallax, no chip drift — battery + touch-scroll cleanup.
  const sceneMotion = motionSafe && !isMobile;
  // Mouse parallax is also off below md: a narrow desktop window is hover-capable
  // but has the tight mobile clearances, so the chips must stay put there.
  const mouseActive = motionSafe && canHover && !isMobile;
  const scrollGlobal = sceneMotion; // glow + chips scroll
  const scrollLogo = sceneMotion; // logo scroll-parallax now disabled on mobile too
  const driftChips = sceneMotion;

  // --- Mouse parallax: normalized (-1..1) → per-layer damped springs. ---
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowMX = useSpring(useTransform(mx, (v) => v * 8), SPRING);
  const glowMY = useSpring(useTransform(my, (v) => v * 8), SPRING);
  // Depth multipliers are capped (logo ≤10, chips ≤22) so the layers can never
  // converge far enough to put a chip on the lockup — see the header budget.
  const logoMX = useSpring(useTransform(mx, (v) => v * 10), SPRING);
  const logoMY = useSpring(useTransform(my, (v) => v * 10), SPRING);
  const c1MX = useSpring(useTransform(mx, (v) => v * 16), SPRING);
  const c1MY = useSpring(useTransform(my, (v) => v * 16), SPRING);
  const c2MX = useSpring(useTransform(mx, (v) => v * 18), SPRING);
  const c2MY = useSpring(useTransform(my, (v) => v * 18), SPRING);
  const c3MX = useSpring(useTransform(mx, (v) => v * 20), SPRING);
  const c3MY = useSpring(useTransform(my, (v) => v * 20), SPRING);
  const c4MX = useSpring(useTransform(mx, (v) => v * 22), SPRING);
  const c4MY = useSpring(useTransform(my, (v) => v * 22), SPRING);

  // --- Scroll parallax. Chip↔logo delta held to 25px (85 − 60). ---
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });
  const glowScrollY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const logoScrollY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const chipScrollY = useTransform(scrollYProgress, [0, 1], [0, 85]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = sceneRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    /* Taller than the lockup on purpose: the extra height IS the chip runway.
       At lg the scene must FIT its grid column (`3fr_2fr` — only ~358px wide at
       exactly 1024px), otherwise a fixed 540px box overflows past the page edge
       and the right-hand chips get clipped by the section's overflow-hidden.
       Hence fluid-with-a-cap here, and a %-based logo width below.
       The `min-[400px]` step matches the `isTiny` chip cutoff exactly: below
       400px no chips render, so the runway would just be dead whitespace. */
    <div
      ref={sceneRef}
      className="relative mx-auto h-[300px] w-[320px] min-[400px]:h-[380px] sm:h-[420px] sm:w-[400px] md:h-[600px] lg:h-[640px] lg:w-full lg:max-w-[540px]"
      onMouseMove={mouseActive ? handleMove : undefined}
      onMouseLeave={mouseActive ? handleLeave : undefined}
    >
      {/* LAYER 1 — atmospheric background glow (z-0). */}
      <div className="absolute inset-0 z-0 overflow-visible">
        <motion.div style={{ y: scrollGlobal ? glowScrollY : undefined }}>
          <motion.div style={{ x: glowMX, y: glowMY }}>
            <motion.div
              className="absolute left-[60%] top-[40%] h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08] blur-[60px] dark:opacity-25"
              style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)" }}
              animate={sceneMotion ? { x: GLOW_DRIFT.x, y: GLOW_DRIFT.y } : undefined}
              transition={sceneMotion ? { duration: 20, ease: "linear", repeat: Infinity } : undefined}
              aria-hidden
            />
          </motion.div>
        </motion.div>
      </div>

      {/* LAYER 2 — the logo (z-10, centered). */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <motion.div style={{ y: scrollLogo ? logoScrollY : undefined }}>
          <motion.div style={{ x: logoMX, y: logoMY }}>
            <motion.div
              animate={sceneMotion ? { y: [0, -6, 0] } : undefined}
              transition={sceneMotion ? { duration: 7, ease: "easeInOut", repeat: Infinity } : undefined}
              className="w-[250px] sm:w-[290px] md:w-[340px] lg:w-[95%] lg:max-w-[440px]"
            >
              <Image
                src="/brand/jk-lockup-light.png"
                alt="JOBKREATORS — Recruitment and Consultancy"
                width={1600}
                height={1140}
                quality={95}
                priority
                sizes="(max-width: 640px) 250px, (max-width: 768px) 290px, (max-width: 1024px) 340px, 440px"
                className="block h-auto w-full dark:hidden"
              />
              <Image
                src="/brand/jk-lockup-dark.png"
                alt=""
                aria-hidden
                width={1600}
                height={1140}
                quality={95}
                sizes="(max-width: 640px) 250px, (max-width: 768px) 290px, (max-width: 1024px) 340px, 440px"
                className="hidden h-auto w-full dark:block"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* LAYER 3 — floating signal chips (z-20). Every chip sits in a CORNER,
          inside the empty band above or below the lockup — never beside it and
          never over it (the tagline "RECRUITMENT AND CONSULTANCY" in particular).
          Chips 2 & 3 drop <md; ALL chips drop below 400px so tiny screens show
          just the glow + logo. */}
      {!isTiny && (
        <Chip
          style={{ top: "0%", left: "-8%" }}
          value="500K+"
          label="PROFILES SCANNED"
          mouseX={c1MX}
          mouseY={c1MY}
          scrollY={scrollGlobal ? chipScrollY : undefined}
          drift={CHIP1_DRIFT}
          driftDur={12}
          driftEase="easeInOut"
          driftActive={driftChips}
          motionSafe={sceneMotion}
        />
      )}
      {!isMobile && (
        <Chip
          style={{ top: "5%", right: "-2%" }}
          value="94%"
          label="MATCH ACCURACY"
          mouseX={c2MX}
          mouseY={c2MY}
          scrollY={scrollGlobal ? chipScrollY : undefined}
          drift={CHIP2_DRIFT}
          driftDur={5}
          driftEase="easeInOut"
          driftActive={driftChips}
          motionSafe={sceneMotion}
        />
      )}
      {!isMobile && (
        <Chip
          style={{ bottom: "5%", left: "-4%" }}
          value="72h"
          label="AVG DELIVERY"
          mouseX={c3MX}
          mouseY={c3MY}
          scrollY={scrollGlobal ? chipScrollY : undefined}
          drift={CHIP3_DRIFT}
          driftDur={10}
          driftEase="easeInOut"
          driftActive={driftChips}
          motionSafe={sceneMotion}
        />
      )}
      {!isTiny && (
        <Chip
          style={{ bottom: "0%", right: "2%" }}
          value="3,247"
          label="LIVE SCANS TODAY"
          dot
          mouseX={c4MX}
          mouseY={c4MY}
          scrollY={scrollGlobal ? chipScrollY : undefined}
          drift={CHIP4_DRIFT}
          driftDur={9}
          driftEase="linear"
          driftActive={driftChips}
          motionSafe={sceneMotion}
        />
      )}
    </div>
  );
}
