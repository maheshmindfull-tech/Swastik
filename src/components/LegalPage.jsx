import { Link } from "react-router-dom";

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Disclaimer", to: "/disclaimer" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
];

export default function LegalPage({
  title,
  subtitle,
  lastUpdated = "December 2026",
  intro,
  sections,
  activePath,
}) {
  return (
    <main className="bg-[#f4f1ea] pt-[var(--site-header,63px)] text-[#260F01] md:pt-[var(--site-header,84px)]">
      <section className="bg-[#6A2915] px-6 py-12 text-white sm:px-10 md:px-20 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-light sm:text-4xl md:text-5xl">{title}</h1>
          <div className="mt-4 h-1 w-40 rounded-full bg-[#D9D9D9] sm:w-56" />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {subtitle}
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/70">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-10 md:px-20 md:py-16">
        <div className="mx-auto max-w-5xl">
          {intro ? (
            <p className="mb-10 text-base leading-relaxed text-[#3a281d] sm:text-lg">
              {intro}
            </p>
          ) : null}

          <div className="space-y-10">
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-[#260F01]">
                  {index + 1}. {section.title}
                </h2>
                {section.body ? (
                  <p className="text-base leading-relaxed text-[#4b3a2e]">
                    {section.body}
                  </p>
                ) : null}
                {section.points?.length ? (
                  <ul className="mt-3 list-disc space-y-2.5 pl-6 text-base leading-relaxed text-[#4b3a2e]">
                    {section.points.map((point, pointIndex) => (
                      <li key={pointIndex}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <section className="mt-12 border-t border-[#260F01]/15 pt-8">
            <h2 className="text-lg font-semibold text-[#260F01]">
              Swastik Realty Group — Official Contact
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4b3a2e] sm:text-base">
              T-3, 4th Floor, KWT, Office No. 406 &amp; 407, Old Mumbai–Pune Highway,
              Pimpri-Chinchwad, Maharashtra 411018
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#6A2915]">
              <a href="mailto:admin@srgpune.in" className="underline underline-offset-4 hover:text-[#260F01]">
                admin@srgpune.in
              </a>
              <a href="mailto:sales@srgpune.in" className="underline underline-offset-4 hover:text-[#260F01]">
                sales@srgpune.in
              </a>
              <a href="tel:+9102066662246" className="underline underline-offset-4 hover:text-[#260F01]">
                Head Office: 020-66662246
              </a>
              <a href="tel:+917770004505" className="underline underline-offset-4 hover:text-[#260F01]">
                Sales: +91 7770004505
              </a>
            </div>
            <p className="mt-2 text-xs text-[#6e5a4d]">
              Office Hours: Monday – Saturday, 9:30 AM – 6:00 PM IST
            </p>
          </section>

          <nav
            aria-label="Legal documents"
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#260F01]/10 pt-6 text-xs uppercase tracking-[0.16em]"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={
                  item.to === activePath
                    ? "font-semibold text-[#6A2915] underline underline-offset-4"
                    : "text-[#6e5a4d] hover:text-[#260F01]"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
