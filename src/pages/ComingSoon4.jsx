import { useRef, useState } from "react";
import { cubicBezier, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import forestValley from "../assets/coming-soon-forest-hero.jpg";
import gateHero from "../assets/coming-soon-gate-hero.jpg";
import mistHero from "../assets/coming-soon-mist-hero.jpg";
import collageImage from "../assets/hidden-forest-collage.jpg";
import ComingSoonFooter from "../components/ComingSoonFooter";
import ComingSoonForm from "../components/ComingSoonForm";
import useSeo from "../hooks/useSeo";
import { pageGraph } from "../seo";

const description =
  "An upcoming project by Swastik Realty Group with codename The Hidden Forest, Pune.";

const seo = {
  title: "Coming Soon | The Hidden Forest — Swastik Realty Group",
  description,
  image: mistHero,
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
  { number: "02", title: "Quiet Design", text: "Natural materials, daylight, and calm proportions." },
  { number: "03", title: "Trusted Builder", text: "26+ years of crafting communities in Pune." },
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
 * Classic hinged double-door stage (like traditional wada / palace doors):
 * seamless when closed, hinged at the outer left & right edges, and swinging
 * INWARD in 3D perspective as if pushed open from the center seam.
 */
function HingedDoorStage({ progress, openStart, openEnd, zIndex, revealRange, children }) {
  const leftRotateY = useTransform(progress, [openStart, openEnd], [0, 94], {
    ease: silkyEase,
  });
  const rightRotateY = useTransform(progress, [openStart, openEnd], [0, -94], {
    ease: silkyEase,
  });
  const swingShade = useTransform(
    progress,
    [openStart, openStart + (openEnd - openStart) * 0.65, openEnd],
    [0, 0.34, 0.48],
  );
  const seamReveal = useTransform(
    progress,
    [openStart, openStart + 0.03, openEnd],
    [0, 1, 1],
  );
  const doorOpacity = useTransform(
    progress,
    [openStart, openStart + (openEnd - openStart) * 0.86, openEnd],
    [1, 1, 0],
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
  const visibility = useTransform(progress, (v) =>
    v >= openEnd ? "hidden" : "visible",
  );

  return (
    <motion.div
      style={{
        zIndex,
        pointerEvents,
        visibility,
        opacity: doorOpacity,
        perspective: "1800px",
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{
          y: layerY,
          scale: layerScale,
          opacity: layerOpacity,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {/* Left Hinged Leaf (swings INWARD from center on outer-left brass hinges) */}
        <motion.div
          style={{
            rotateY: leftRotateY,
            transformOrigin: "left center",
            backfaceVisibility: "hidden",
          }}
          className="absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform"
        >
          <div className="absolute inset-y-0 left-0 h-full w-[200%]">{children}</div>

          {/* Outer Architectural Door Frame Molding (no center line crossing hero text when closed) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-5 left-5 right-0 border-y border-l border-[#1f3329]/16 sm:inset-y-8 sm:left-8"
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: seamReveal }}
            className="pointer-events-none absolute inset-y-5 left-5 right-3 border-r border-[#1f3329]/20 sm:inset-y-8 sm:left-8 sm:right-4"
          />

          {/* Outer Left Brushed-Brass Hinges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex flex-col justify-between py-[18vh]"
          >
            {[0, 1, 2].map((hinge) => (
              <span
                key={hinge}
                className="block h-9 w-[7px] rounded-r-[2px] border-y border-r border-[#8d764e]/70 bg-[linear-gradient(180deg,#d8c295_0%,#9f8556_52%,#c9b180_100%)] shadow-[2px_1px_6px_rgba(26,43,34,0.3)] sm:h-11 sm:w-[9px]"
              />
            ))}
          </div>

          {/* Center Meeting Stile Bevel (appears smoothly as door pushes open) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: seamReveal }}
            className="pointer-events-none absolute inset-y-0 right-0 w-[6px] border-l border-[#b89b6a]/65 bg-gradient-to-r from-[#2c4438] via-[#1f3329] to-[#122019] shadow-[-4px_0_14px_rgba(15,31,23,0.35)]"
          />

          {/* Dynamic 3D Swing Lighting Shade */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: swingShade }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#13261d]/40 to-[#071b13]/85"
          />
        </motion.div>

        {/* Right Hinged Leaf (swings INWARD from center on outer-right brass hinges) */}
        <motion.div
          aria-hidden="true"
          style={{
            rotateY: rightRotateY,
            transformOrigin: "right center",
            backfaceVisibility: "hidden",
          }}
          className="absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform"
        >
          <div className="absolute inset-y-0 right-0 h-full w-[200%]">{children}</div>

          {/* Outer Architectural Door Frame Molding (no center line crossing hero text when closed) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-5 left-0 right-5 border-y border-r border-[#1f3329]/16 sm:inset-y-8 sm:right-8"
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: seamReveal }}
            className="pointer-events-none absolute inset-y-5 left-3 right-5 border-l border-[#1f3329]/20 sm:inset-y-8 sm:left-4 sm:right-8"
          />

          {/* Outer Right Brushed-Brass Hinges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 flex flex-col justify-between py-[18vh]"
          >
            {[0, 1, 2].map((hinge) => (
              <span
                key={hinge}
                className="block h-9 w-[7px] rounded-l-[2px] border-y border-l border-[#8d764e]/70 bg-[linear-gradient(180deg,#d8c295_0%,#9f8556_52%,#c9b180_100%)] shadow-[-2px_1px_6px_rgba(26,43,34,0.3)] sm:h-11 sm:w-[9px]"
              />
            ))}
          </div>

          {/* Center Meeting Stile Bevel (appears smoothly as door pushes open) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: seamReveal }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[6px] border-r border-[#b89b6a]/65 bg-gradient-to-l from-[#2c4438] via-[#1f3329] to-[#122019] shadow-[4px_0_14px_rgba(15,31,23,0.35)]"
          />

          {/* Dynamic 3D Swing Lighting Shade */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: swingShade }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-[#13261d]/40 to-[#071b13]/85"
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

      {/* PINNED DOOR STAGE: Only First 2 Frames Animated -> Unpins Seamlessly into Pillars */}
      {reducedMotion ? (
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pt-[120px] pb-20 sm:px-8 lg:px-12">
          <img
            src={mistHero}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(244,246,242,0.72)_0%,rgba(244,246,242,0.35)_55%,rgba(244,246,242,0.1)_100%)]" />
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
              An upcoming project by{" "}
              <span className="font-semibold text-[#1a2b22]">Swastik Realty Group</span> with
              codename <span className="font-semibold text-[#1f3329]">The Hidden Forest</span>.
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

            {/* FRAME 2: Inward-Swinging Classic Hinged Double Door — Misty Hero */}
            <HingedDoorStage
              progress={smoothStage}
              openStart={0.56}
              openEnd={0.94}
              revealRange={[0.04, 0.36]}
              zIndex={20}
            >
              <section className="relative isolate flex h-full w-full items-center overflow-hidden bg-[#f4f6f2] px-5 pt-[var(--site-header,63px)] sm:px-8 md:pt-[var(--site-header,84px)] lg:px-12">
                <img
                  src={mistHero}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(244,246,242,0.72)_0%,rgba(244,246,242,0.35)_55%,rgba(244,246,242,0.1)_100%)]" />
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
                    An upcoming project by{" "}
                    <span className="font-semibold text-[#1a2b22]">Swastik Realty Group</span>{" "}
                    with codename{" "}
                    <span className="font-semibold text-[#1f3329]">The Hidden Forest</span>.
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

            {/* REVEALED BEHIND FRAME 2 -> Unpins Seamlessly into Scrollable Page */}
            <motion.section
              style={{ scale: pillarsScale, y: pillarsY, opacity: pillarsOpacity }}
              className="absolute inset-0 z-10 flex h-full w-full items-center bg-[#f4f6f2] px-5 pt-[var(--site-header,63px)] sm:px-8 md:pt-[var(--site-header,84px)] lg:px-12"
            >
              <div className="mx-auto w-full max-w-[1180px]">
                <div className="mb-10 text-center sm:mb-14">
                  <p className="ui inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-[#5c7a66]">
                    <span className="h-px w-8 bg-[#5c7a66]/50" />
                    The Sanctuary
                    <span className="h-px w-8 bg-[#5c7a66]/50" />
                  </p>
                  <h2 className="poster-serif mt-4 text-[clamp(34px,4.4vw,58px)] font-normal leading-[1.02] tracking-[-0.03em] text-[#1a2b22]">
                    Designed Around <em className="italic text-[#5c7a66]">Everyday Calm</em>
                  </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#1a2b22]/12">
                  {pillars.map((pillar) => (
                    <div key={pillar.number} className="md:px-10 md:first:pl-0 md:last:pr-0">
                      <p className="ui text-[11px] font-bold tracking-[0.2em] text-[#5c7a66]">
                        {pillar.number}
                      </p>
                      <h3 className="poster-serif mt-3 text-[26px] leading-tight text-[#1a2b22]">
                        {pillar.title}
                      </h3>
                      <p className="ui mt-2 text-[14px] leading-[1.7] text-[#5a6b60]">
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
