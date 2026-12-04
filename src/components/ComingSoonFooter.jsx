import { Link } from "react-router-dom";
import { logo } from "../assets/images";

const variants = {
  forest: {
    footer: "border-[#eadcc4] bg-[#10281c] text-[#d5ddd0]",
    quote: "text-[#e6d3a1]",
    divider: "bg-[#f4ead7]/25",
    meta: "text-[#c5d0c2]",
    strong: "text-[#e7efe4]",
    link: "hover:text-[#f4ead7]",
  },
  terracotta: {
    footer: "border-[#e5d2b5] bg-[#1e100b] text-[#dfd1c3]",
    quote: "text-[#e6c79c]",
    divider: "bg-[#f4ead7]/20",
    meta: "text-[#c9b7a6]",
    strong: "text-[#f7ece0]",
    link: "hover:text-[#f7ece0]",
  },
  obsidian: {
    footer: "border-[#d4b47c]/30 bg-[#0a0d0b] text-[#c7cdc8]",
    quote: "text-[#d4b47c]",
    divider: "bg-[#d4b47c]/20",
    meta: "text-[#9ca69f]",
    strong: "text-[#f2ead9]",
    link: "hover:text-[#d4b47c]",
  },
  sage: {
    footer: "border-[#d4ddd2] bg-[#1b2d24] text-[#d6dfd7]",
    quote: "text-[#dce5d5]",
    divider: "bg-[#eef2ec]/20",
    meta: "text-[#bcc8be]",
    strong: "text-[#eef2ec]",
    link: "hover:text-white",
  },
};

export default function ComingSoonFooter({ variant = "forest" }) {
  const theme = variants[variant] || variants.forest;

  return (
    <footer className={`border-t px-5 py-9 sm:px-[5vw] sm:py-12 xl:px-[76px] ${theme.footer}`}>
      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:text-left">
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
          className="inline-block cursor-pointer"
        >
          <img src={logo} alt="Swastik Realty Group" className="h-12 w-auto sm:h-16" />
        </button>
        <p className={`poster-serif text-[clamp(22px,3.1vw,42px)] font-normal italic leading-tight tracking-[-0.02em] ${theme.quote}`}>
          With love, to a city called Pune.
        </p>
      </div>
      <div className={`my-6 h-px sm:my-8 ${theme.divider}`} />
      <div className={`ui flex flex-col items-center gap-2.5 text-center text-[12px] leading-relaxed min-[851px]:flex-row min-[851px]:items-center min-[851px]:justify-between min-[851px]:text-left ${theme.meta}`}>
        <p className="shrink-0">© 2026 Swastik Realty Group. All rights reserved.</p>
        <p className="flex flex-col gap-1 min-[851px]:flex-row min-[851px]:gap-4">
          <span className={theme.strong}>Codename: The Hidden Forest · Coming Soon</span>
          <span>Project details will be unveiled soon.</span>
        </p>
        <p className="shrink-0">
          <Link to="/privacy-policy" className={`underline underline-offset-4 ${theme.link}`}>
            Privacy note
          </Link>
        </p>
      </div>
    </footer>
  );
}
