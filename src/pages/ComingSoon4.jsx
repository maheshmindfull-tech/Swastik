import { useEffect, useRef, useState } from "react";
import { cubicBezier, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import forestValley from "../assets/coming-soon-forest-hero.jpg";
import gateHero from "../assets/coming-soon-gate-hero.jpg";
import jungleDoor from "../assets/coming-soon-jungle-door.jpg";
import collageImage from "../assets/hidden-forest-collage.jpg";
import ComingSoonFooter from "../components/ComingSoonFooter";
import ComingSoonForm from "../components/ComingSoonForm";
import useSeo from "../hooks/useSeo";
import { playDoorClose, playDoorOpen, unlockDoorAudio } from "../lib/doorSound";
import { pageGraph } from "../seo";

const description =
  "An upcoming forest-inspired residential project by Swastik Realty Group.";

const seo = {
  title: "Coming Soon | The Hidden Forest — Swastik Realty Group",
  description,
  image: jungleDoor,
  path: "/coming-soon4",
  robots: "noindex, nofollow",
  jsonLd: pageGraph({
    path: "/coming-soon4",
    title: "Coming Soon | The Hidden Forest — Swastik Realty Group",
    description,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "The Hidden Forest — Coming Soon", path: "/coming-soon4" },
    ],
  }),
};

const pillars = [
  { number: "01", title: "Nature First", text: "Homes framed by mature greenery and open sky." },
  {
    number: "02",
    title: "Purposeful Design",
    text: "Every space thoughtfully planned around the way you live.",
  },
  { number: "03", title: "Trusted Developer", text: "26+ years of crafting communities in Pune." },
];

const silkyEase = cubicBezier(0.45, 0.05, 0.2, 1);

/**
 * Seamless sliding double-door stage (zero center seam when closed).
 */
function DoorStage({ progress, openStart, openEnd, zIndex, children }) {
  const leftX = useTransform(progress, [openStart, openEnd], ["0%", "-52%"], {
    ease: silkyEase,
  });
  const rightX = useTransform(progress, [openStart, openEnd], ["0%", "52%"], {
    ease: silkyEase,
  });
  const doorOpacity = useTransform(
    progress,
    [openStart, openStart + (openEnd - openStart) * 0.75, openEnd],
    [1, 1, 0],
  );
  const pointerEvents = useTransform(progress, (v) =>
    v >= openStart + 0.02 ? "none" : "auto",
  );
  const visibility = useTransform(progress, (v) =>
    v >= openEnd ? "hidden" : "visible",
  );

  return (
    <motion.div
      style={{ zIndex, pointerEvents, visibility, opacity: doorOpacity }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{ x: leftX, clipPath: "inset(0 49.85% 0 0)" }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: rightX, clipPath: "inset(0 0 0 49.85%)" }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Classic hinged double-door stage (like traditional wada / jungle estate doors):
 * seamless when closed, hinged at the outer left & right edges, swinging INWARD
 * in 3D perspective to ~78deg and remaining visibly open to frame the next section.
 */
function HingedDoorStage({ progress, openStart, openEnd, zIndex, revealRange, children }) {
  const leftRotateY = useTransform(progress, [openStart, openEnd], [0, 82], {
    ease: silkyEase,
  });
  const rightRotateY = useTransform(progress, [openStart, openEnd], [0, -82], {
    ease: silkyEase,
  });
  const swingShade = useTransform(
    progress,
    [openStart, openStart + (openEnd - openStart) * 0.45, openEnd],
    [0, 0.24, 0.46],
    { ease: silkyEase },
  );
  const castShadow = useTransform(
    progress,
    [openStart, openStart + (openEnd - openStart) * 0.4, openEnd],
    [0, 0.72, 1],
    { ease: silkyEase },
  );
  const seamReveal = useTransform(
    progress,
    [openStart, openStart + 0.03, openEnd],
    [0, 1, 1],
  );

  const layerScale = useTransform(
    progress,
    [revealRange[0], revealRange[1]],
    [0.94, 1],
    { ease: silkyEase },
  );
  const layerY = useTransform(
    progress,
    [revealRange[0], revealRange[1]],
    [16, 0],
    { ease: silkyEase },
  );
  const layerOpacity = useTransform(
    progress,
    [revealRange[0], revealRange[1]],
    [0.35, 1],
    { ease: silkyEase },
  );

  const pointerEvents = useTransform(progress, (v) =>
    v >= openStart + 0.02 ? "none" : "auto",
  );

  return (
    <motion.div
      style={{
        zIndex,
        pointerEvents,
        perspective: "1600px",
      }}
      className="absolute inset-0 overflow-hidden"
    >
      {/* Realistic Cast Shadows Falling into the Sunlit Room as Doors Open */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: castShadow }}
        className="pointer-events-none absolute inset-0"
      >
        {/* Top doorway lintel shadow */}
        <div className="absolute inset-x-0 top-[var(--site-header,63px)] h-12 bg-gradient-to-b from-[#0d1c14]/25 via-[#0d1c14]/8 to-transparent md:top-[var(--site-header,84px)]" />
        {/* Left door cast shadow into room */}
        <div className="absolute inset-y-0 left-0 w-[26vw] bg-gradient-to-r from-[#0b1912]/42 via-[#0b1912]/16 to-transparent" />
        {/* Right door cast shadow into room */}
        <div className="absolute inset-y-0 right-0 w-[26vw] bg-gradient-to-l from-[#0b1912]/42 via-[#0b1912]/16 to-transparent" />
        {/* Bottom floor threshold contact shadow */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0b1912]/22 via-[#0b1912]/6 to-transparent" />
      </motion.div>

      <motion.div
        style={{
          y: layerY,
          scale: layerScale,
          opacity: layerOpacity,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {/* Left Hinged Jungle Door Leaf (stays visibly open at 82deg with 3D wood thickness) */}
        <motion.div
          style={{
            rotateY: leftRotateY,
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-y-0 left-0 w-1/2 will-change-transform"
        >
          {/* Front Door Face */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="relative h-full w-full overflow-hidden shadow-[14px_0_42px_rgba(7,20,14,0.45)]"
          >
            <div className="absolute inset-y-0 left-0 h-full w-[200%]">{children}</div>

            {/* Outer hinge crease ambient occlusion */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: castShadow }}
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#07150e]/55 to-transparent"
            />

            {/* Dynamic 3D directional lighting & depth shade across swinging door */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: swingShade }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,252,244,0.08)_0%,rgba(16,34,25,0.28)_48%,rgba(7,21,14,0.78)_100%)]"
            />

            {/* Center meeting edge highlight */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: seamReveal }}
              className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#d8c194]/70 via-[#a58a5b]/80 to-[#6e5a39]/75"
            />
          </div>

          {/* True 3D Perpendicular Solid Wood Thickness Edge (visible as door swings inward) */}
          <motion.div
            aria-hidden="true"
            style={{
              opacity: seamReveal,
              transform: "rotateY(-90deg)",
              transformOrigin: "right center",
            }}
            className="pointer-events-none absolute inset-y-0 right-0 w-[26px] border-x border-[#b89b6a]/45 bg-[linear-gradient(90deg,#1a2c22_0%,#3a4c3f_35%,#25382d_72%,#122018_100%)] shadow-[inset_0_0_12px_rgba(0,0,0,0.6)]"
          />
        </motion.div>

        {/* Right Hinged Jungle Door Leaf (stays visibly open at -82deg with 3D wood thickness) */}
        <motion.div
          aria-hidden="true"
          style={{
            rotateY: rightRotateY,
            transformOrigin: "right center",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
        >
          {/* Front Door Face */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="relative h-full w-full overflow-hidden shadow-[-14px_0_42px_rgba(7,20,14,0.45)]"
          >
            <div className="absolute inset-y-0 right-0 h-full w-[200%]">{children}</div>

            {/* Outer hinge crease ambient occlusion */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: castShadow }}
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#07150e]/55 to-transparent"
            />

            {/* Dynamic 3D directional lighting & depth shade across swinging door */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: swingShade }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(270deg,rgba(255,252,244,0.08)_0%,rgba(16,34,25,0.28)_48%,rgba(7,21,14,0.78)_100%)]"
            />

            {/* Center meeting edge highlight */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: seamReveal }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#d8c194]/70 via-[#a58a5b]/80 to-[#6e5a39]/75"
            />
          </div>

          {/* True 3D Perpendicular Solid Wood Thickness Edge (visible as door swings inward) */}
          <motion.div
            aria-hidden="true"
            style={{
              opacity: seamReveal,
              transform: "rotateY(90deg)",
              transformOrigin: "left center",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[26px] border-x border-[#b89b6a]/45 bg-[linear-gradient(270deg,#1a2c22_0%,#3a4c3f_35%,#25382d_72%,#122018_100%)] shadow-[inset_0_0_12px_rgba(0,0,0,0.6)]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function ComingSoon4() {
  useSeo(seo);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(true);
  const gate1OpenRef = useRef(false);
  const gate2OpenRef = useRef(false);
  const lastOpenAtRef = useRef(0);
  const lastCloseAtRef = useRef(0);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const unlock = () => {
      if (soundEnabledRef.current) unlockDoorAudio();
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("wheel", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("wheel", unlock);
    };
  }, []);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 80,
    damping: 24,
  });

  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothStage = useSpring(stageProgress, {
    stiffness: 45,
    damping: 20,
    mass: 0.85,
    restDelta: 0.0004,
  });

  const pillarsScale = useTransform(smoothStage, [0.56, 0.94], [0.95, 1], { ease: silkyEase });
  const pillarsY = useTransform(smoothStage, [0.56, 0.94], [18, 0], { ease: silkyEase });
  const pillarsOpacity = useTransform(smoothStage, [0.56, 0.94], [0.35, 1], { ease: silkyEase });

  // Trigger realistic door open / close audio on Gate 01 & Gate 02 scroll transitions
  useEffect(() => {
    if (reducedMotion) return undefined;
    const trigger = (fn, ref) => {
      if (!soundEnabledRef.current) return;
      const now = Date.now();
      if (now - ref.current < 260) return;
      ref.current = now;
      fn();
    };

    const unsubscribe = stageProgress.on("change", (v) => {
      // Gate 01 (Forest sliding double door)
      if (!gate1OpenRef.current && v >= 0.05) {
        gate1OpenRef.current = true;
        trigger(playDoorOpen, lastOpenAtRef);
      } else if (gate1OpenRef.current && v < 0.04) {
        gate1OpenRef.current = false;
        trigger(playDoorClose, lastCloseAtRef);
      }

      // Gate 02 (Jungle hinged double door)
      if (!gate2OpenRef.current && v >= 0.59) {
        gate2OpenRef.current = true;
        trigger(playDoorOpen, lastOpenAtRef);
      } else if (gate2OpenRef.current && v < 0.57) {
        gate2OpenRef.current = false;
        trigger(playDoorClose, lastCloseAtRef);
      }
    });

    return unsubscribe;
  }, [reducedMotion, stageProgress]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) unlockDoorAudio();
      return next;
    });
  };

  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="coming-soon relative bg-[#f4f6f2] text-[#1a2b22]">
      {/* Thin Progress Line under Header */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reducedMotion ? 1 : smoothPageProgress, transformOrigin: "left" }}
        className="fixed left-0 right-0 top-[var(--site-header,63px)] z-50 h-[2px] bg-[#5c7a66] md:top-[var(--site-header,84px)]"
      />

      {/* Minimal Sound Toggle */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute door sound" : "Enable door sound"}
          className="ui fixed bottom-5 right-5 z-50 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#eef2ec]/25 bg-[#1f3329]/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#eef2ec] shadow-[0_10px_28px_rgba(7,21,14,0.28)] backdrop-blur-md transition hover:bg-[#2c4739]"
        >
          {soundEnabled ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
          <span>{soundEnabled ? "Sound On" : "Muted"}</span>
        </button>
      )}

      {/* PINNED DOOR STAGE: Only First 2 Frames Animated -> Unpins Seamlessly into Pillars */}
      {reducedMotion ? (
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pt-[120px] pb-20 sm:px-8 lg:px-12">
          <img
            src={jungleDoor}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(244,246,242,0.72)_0%,rgba(244,246,242,0.35)_52%,rgba(244,246,242,0.08)_100%)]" />
          <div className="mx-auto w-full max-w-[880px] text-center">
            <p className="ui inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-[#5c7a66]">
              <span className="h-px w-8 bg-[#5c7a66]/60" />
              Coming Soon
              <span className="h-px w-8 bg-[#5c7a66]/60" />
            </p>
            <p className="ui mt-7 text-[11px] uppercase tracking-[0.4em] text-[#6b7d72]">Codename</p>
            <h1 className="poster-serif mt-3 text-[clamp(52px,7.6vw,104px)] font-normal leading-[0.95] tracking-[-0.035em] text-[#1a2b22]">
              The Hidden <em className="italic text-[#5c7a66]">Forest.</em>
            </h1>
            <p className="ui mx-auto mt-7 max-w-[460px] text-[15px] leading-[1.75] text-[#4d6055]">
              An upcoming forest-inspired residential project by{" "}
              <span className="font-semibold text-[#1a2b22]">Swastik Realty Group</span>.
            </p>
            <button
              type="button"
              onClick={scrollToRegister}
              className="ui mt-9 inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#1f3329] px-9 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#eef2ec] transition hover:bg-[#2c4739]"
            >
              Register Interest
            </button>
          </div>
        </section>
      ) : (
        <section ref={stageRef} className="relative h-[340vh]">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
            {/* FRAME 1: Sliding Double-Door Forest Gate */}
            <DoorStage progress={smoothStage} openStart={0.02} openEnd={0.36} zIndex={30}>
              <div className="relative h-full w-full bg-[#071b13]">
                <img
                  src={gateHero}
                  alt="Sunrise over a lush emerald forest valley with mossy stone letters spelling Coming Soon and a kingfisher in the foreground"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </DoorStage>

            {/* FRAME 2: Inward-Swinging Jungle Sanctuary Double Door (Stays Visibly Open) */}
            <HingedDoorStage
              progress={smoothStage}
              openStart={0.56}
              openEnd={0.94}
              revealRange={[0.04, 0.36]}
              zIndex={20}
            >
              <section className="relative isolate flex h-full w-full items-center overflow-hidden bg-[#dbe1d8] px-5 pt-[var(--site-header,63px)] sm:px-8 md:pt-[var(--site-header,84px)] lg:px-12">
                <img
                  src={jungleDoor}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(244,246,242,0.68)_0%,rgba(244,246,242,0.3)_46%,rgba(244,246,242,0.04)_76%)]" />
                <div className="mx-auto w-full max-w-[880px] text-center">
                  <p className="ui inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-[#5c7a66]">
                    <span className="h-px w-8 bg-[#5c7a66]/60" />
                    Coming Soon
                    <span className="h-px w-8 bg-[#5c7a66]/60" />
                  </p>
                  <p className="ui mt-7 text-[11px] uppercase tracking-[0.4em] text-[#6b7d72]">
                    Codename
                  </p>
                  <h1 className="poster-serif mt-3 text-[clamp(48px,7.4vw,104px)] font-normal leading-[0.95] tracking-[-0.035em] text-[#1a2b22]">
                    The Hidden <em className="italic text-[#5c7a66]">Forest.</em>
                  </h1>
                  <p className="ui mx-auto mt-7 max-w-[460px] text-[15px] leading-[1.75] text-[#4d6055]">
                    An upcoming forest-inspired residential project by{" "}
                    <span className="font-semibold text-[#1a2b22]">Swastik Realty Group</span>.
                  </p>
                  <button
                    type="button"
                    onClick={scrollToRegister}
                    onMouseEnter={() => setCtaHovered(true)}
                    onMouseLeave={() => setCtaHovered(false)}
                    className={`ui mt-9 inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-9 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#eef2ec] transition-colors ${ctaHovered ? "bg-[#2c4739]" : "bg-[#1f3329]"}`}
                  >
                    Register Interest
                  </button>
                </div>
              </section>
            </HingedDoorStage>

            {/* REVEALED BEHIND FRAME 2 -> Framed Cleanly Between the Open Jungle Doors */}
            <motion.section
              style={{ scale: pillarsScale, y: pillarsY, opacity: pillarsOpacity }}
              className="absolute inset-0 z-10 flex h-full w-full items-center bg-[#f4f6f2] px-[20vw] pt-[var(--site-header,63px)] md:pt-[var(--site-header,84px)] lg:px-[22vw]"
            >
              <div className="mx-auto w-full max-w-[760px]">
                <div className="mb-8 text-center sm:mb-12">
                  <p className="ui inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-[#5c7a66]">
                    <span className="h-px w-8 bg-[#5c7a66]/50" />
                    The Sanctuary
                    <span className="h-px w-8 bg-[#5c7a66]/50" />
                  </p>
                  <h2 className="poster-serif mt-4 text-[clamp(28px,3.4vw,48px)] font-normal leading-[1.06] tracking-[-0.03em] text-[#1a2b22]">
                    Designed Around <em className="italic text-[#5c7a66]">Everyday Calm</em>
                  </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#1a2b22]/12">
                  {pillars.map((pillar) => (
                    <div key={pillar.number} className="md:px-5 md:first:pl-0 md:last:pr-0 lg:px-6">
                      <p className="ui text-[11px] font-bold tracking-[0.2em] text-[#5c7a66]">
                        {pillar.number}
                      </p>
                      <h3 className="poster-serif mt-2.5 text-[20px] leading-tight text-[#1a2b22] lg:text-[22px]">
                        {pillar.title}
                      </h3>
                      <p className="ui mt-2 text-[13px] leading-[1.65] text-[#5a6b60]">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          </div>
        </section>
      )}

      {/* SCROLLABLE: Pillars (only shown here if reducedMotion skipped the sticky stage) */}
      {reducedMotion && (
        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#1a2b22]/10">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="md:px-10 md:first:pl-0 md:last:pr-0">
                <p className="ui text-[11px] font-bold tracking-[0.2em] text-[#5c7a66]">
                  {pillar.number}
                </p>
                <h3 className="poster-serif mt-3 text-[26px] leading-tight text-[#1a2b22]">
                  {pillar.title}
                </h3>
                <p className="ui mt-2 text-[14px] leading-[1.7] text-[#5a6b60]">{pillar.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SCROLLABLE: Forest Glimpse Gallery */}
      <section className="bg-[#f4f6f2] px-5 pb-16 pt-6 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="aspect-[16/10] overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(26,43,34,0.1)]">
              <img
                src={forestValley}
                alt="Sunrise over a misty forest valley with a kingfisher on a mossy branch"
                className="h-full w-full object-cover object-[66%_center]"
              />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(26,43,34,0.1)] md:aspect-auto">
              <img
                src={collageImage}
                alt="The Hidden Forest collage of a kingfisher, forest trails, and a sealed letter"
                className="h-full w-full object-cover object-[8%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCROLLABLE: Priority Access Registration */}
      <section
        id="register"
        className="scroll-mt-[84px] bg-[#1f3329] px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1140px] items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          <div>
            <p className="ui text-[10px] font-bold uppercase tracking-[0.32em] text-[#a9c2b0]">
              Early Access
            </p>
            <h2 className="poster-serif mt-4 text-[clamp(36px,4vw,58px)] font-normal leading-[1.02] tracking-[-0.03em] text-[#eef2ec]">
              Be the first to
              <br />
              <em className="italic text-[#c9dbc9]">step inside.</em>
            </h2>
            <p className="ui mt-5 max-w-[400px] text-[15px] leading-[1.75] text-[#bccabf]">
              Register to receive project details, previews, and launch updates
              before anyone else.
            </p>
          </div>

          <ComingSoonForm
            id="early-access-4"
            heading={null}
            subtitle={null}
            buttonText="Register Interest"
            source="Coming Soon (Demo 4) — The Hidden Forest"
            returnPath="/coming-soon4"
            variant="sage"
            className="w-full shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
          />
        </div>
      </section>

      <ComingSoonFooter variant="sage" />
    </main>
  );
}
