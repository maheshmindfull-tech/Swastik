import forestCourtyard from "../assets/coming-soon-forest-preview.jpg";
import collageImage from "../assets/hidden-forest-collage.jpg";
import dearPuneHero from "../assets/hidden-forest.jpg";
import ComingSoonFooter from "../components/ComingSoonFooter";
import ComingSoonForm from "../components/ComingSoonForm";
import useSeo from "../hooks/useSeo";
import { pageGraph } from "../seo";

const seo = {
  title: "Coming Soon | The Hidden Forest — Swastik Realty Group",
  description:
    "An upcoming residential project by Swastik Realty Group with codename The Hidden Forest, coming soon to Pune.",
  image: dearPuneHero,
  path: "/coming-soon2",
  robots: "noindex, nofollow",
  jsonLd: pageGraph({
    path: "/coming-soon2",
    title: "Coming Soon | The Hidden Forest — Swastik Realty Group",
    description:
      "An upcoming residential project by Swastik Realty Group with codename The Hidden Forest, coming soon to Pune.",
    crumbs: [
      { name: "Home", path: "/" },
      { name: "The Hidden Forest — Coming Soon", path: "/coming-soon2" },
    ],
  }),
};

const highlights = [
  {
    number: "01",
    title: "Lush Surroundings",
    text: "Mornings framed by dense greenery, open skies, and quiet pathways.",
  },
  {
    number: "02",
    title: "Thoughtful Craft",
    text: "Contemporary residences composed for natural light, air, and calm.",
  },
  {
    number: "03",
    title: "Swastik Legacy",
    text: "Backed by 26+ years of trusted residential development in Pune.",
  },
];

export default function ComingSoon2() {
  useSeo(seo);

  return (
    <main className="coming-soon relative overflow-hidden bg-[#fbf6ec] text-[#2b1710]">
      <section className="grid pt-[84px] lg:min-h-[100svh] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="poster-serif flex flex-col justify-between bg-[#fbf6ec] px-6 py-12 sm:px-12 lg:px-[5vw] lg:py-14">
          <p className="ui flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#91452d]">
            <span className="h-px w-10 bg-[#91452d]/60" />
            Swastik Realty Group · Pune
          </p>

          <div className="my-10 lg:my-0">
            <p className="ui text-[13px] font-bold uppercase tracking-[0.34em] text-[#7a5847]">
              Codename
            </p>
            <h1 className="mt-3 text-[clamp(48px,6.2vw,92px)] font-medium leading-[0.93] tracking-[-0.03em] text-[#2b1710]">
              The Hidden
              <br />
              <em className="font-normal italic text-[#91452d]">Forest.</em>
            </h1>
            <div className="mt-8 flex gap-4">
              <span className="w-[3px] shrink-0 bg-[#91452d]" />
              <p className="ui max-w-[440px] text-[15px] leading-[1.7] text-[#4e382e]">
                An upcoming project by{" "}
                <strong className="font-semibold text-[#2b1710]">Swastik Realty Group</strong>{" "}
                with codename{" "}
                <strong className="font-semibold text-[#91452d]">The Hidden Forest</strong>.
              </p>
            </div>
            <div className="mt-9">
              <a
                href="#early-access-2"
                className="ui inline-flex h-12 items-center justify-center bg-[#91452d] px-9 text-center text-[12px] font-bold uppercase tracking-[0.18em] text-[#fbf6ec] transition hover:bg-[#753520]"
              >
                Register for Early Access
              </a>
            </div>
          </div>

          <div className="ui flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#2b1710]/15 pt-5 text-[11px] uppercase tracking-[0.2em] text-[#7a5847]">
            <span>Pune</span>
            <span aria-hidden="true" className="text-[#91452d]/50">·</span>
            <span>Nature-Inspired Living</span>
            <span aria-hidden="true" className="text-[#91452d]/50">·</span>
            <span>Coming Soon</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center bg-[#efe3cf] p-6 sm:p-10 lg:p-14">
          <div className="relative h-full min-h-[420px] w-full overflow-hidden border-[10px] border-[#fbf6ec] shadow-[0_24px_60px_rgba(43,23,16,0.18)]">
            <img
              src={dearPuneHero}
              alt="A kingfisher flying with a golden leaf over lush forest at The Hidden Forest, Pune"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2b1710]/65 via-transparent to-transparent" />
            <div className="ui absolute bottom-5 left-5 border border-[#fbf6ec]/60 bg-[#2b1710]/80 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#fbf6ec] backdrop-blur-sm">
              Codename: The Hidden Forest · Coming Soon
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f2e7d3] px-5 py-14 text-[#2b1710] sm:px-[5vw] sm:py-20 xl:px-[76px]">
        <div className="mx-auto max-w-[1180px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="ui text-[11px] font-bold uppercase tracking-[0.26em] text-[#91452d]">
              A Sanctuary Coming Soon
            </p>
            <h2 className="poster-serif mt-3 text-[clamp(34px,4vw,56px)] font-normal leading-[1.04] tracking-[-0.03em]">
              Where Nature Becomes <em className="text-[#91452d]">Home</em>
            </h2>
            <p className="mt-4 text-[clamp(16px,1.5vw,20px)] italic leading-[1.55] text-[#5e463a]">
              Wake up to lush greenery, open skies, and everyday calm.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 sm:mt-12">
            <div className="overflow-hidden border-8 border-[#fbf6ec] bg-[#fbf6ec] shadow-[0_18px_42px_rgba(43,23,16,0.12)]">
              <div className="aspect-[665/437] overflow-hidden">
                <img
                  src={collageImage}
                  alt="The Hidden Forest collage of a kingfisher, forest trails, and sealed letter"
                  className="block h-full w-full object-cover object-[3%_center]"
                />
              </div>
            </div>
            <div className="overflow-hidden border-8 border-[#fbf6ec] bg-[#fbf6ec] shadow-[0_18px_42px_rgba(43,23,16,0.12)]">
              <div className="aspect-[665/437] overflow-hidden">
                <img
                  src={forestCourtyard}
                  alt="Sun-dappled forest residential courtyard with warm stone, timber walkway, and reflecting pool"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#2b1710]/15 pt-10 md:grid-cols-3 md:gap-0">
            {highlights.map((item, index) => (
              <div
                key={item.number}
                className={`${index > 0 ? "md:border-l md:border-[#2b1710]/15 md:pl-9" : ""} md:pr-9`}
              >
                <p className="poster-serif text-[26px] leading-none text-[#91452d]">
                  {item.number}
                </p>
                <h3 className="poster-serif mt-4 text-[24px] leading-tight text-[#2b1710]">
                  {item.title}
                </h3>
                <p className="ui mt-2.5 text-[14px] leading-[1.65] text-[#5e463a]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#2b1710] px-5 py-14 text-[#f7ece0] sm:px-[5vw] sm:py-20 xl:px-[76px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(226,192,134,0.16),transparent_55%)]"
        />
        <div className="relative mx-auto grid max-w-[1160px] items-center gap-10 lg:grid-cols-[1fr_430px] lg:gap-16">
          <div>
            <p className="ui text-[11px] font-bold uppercase tracking-[0.26em] text-[#e2c086]">
              Priority Pre-Launch List
            </p>
            <h2 className="poster-serif mt-4 text-[clamp(38px,4.4vw,64px)] font-normal leading-[0.98] tracking-[-0.03em] text-[#fbf6ec]">
              Be first at the
              <br />
              <em className="font-normal italic text-[#e6b385]">unveiling.</em>
            </h2>
            <p className="ui mt-5 max-w-[440px] text-[15px] leading-[1.7] text-[#dfd1c3]">
              Pre-launch details for Codename: The Hidden Forest will be shared
              exclusively with registered guests before the public reveal.
            </p>
          </div>

          <ComingSoonForm
            id="early-access-2"
            source="Coming Soon (Demo 2) — The Hidden Forest"
            returnPath="/coming-soon2"
            variant="cream"
            className="w-full shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
          />
        </div>
      </section>

      <ComingSoonFooter variant="terracotta" />
    </main>
  );
}
