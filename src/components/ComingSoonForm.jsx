import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitLead } from "../lib/submitLead";

const initialForm = { name: "", mobile: "", email: "", consent: false };

const formThemes = {
  cream: {
    container: "bg-[#f8f4ea] text-[#1b261d]",
    subtitle: "text-[#6c7268]",
    label: "text-[#5b5346]",
    input: "border-[#cfc6b4] text-[#1b261d] placeholder:text-[#b0a898] focus:border-[#8d4a32]",
    mobileWrap: "border-[#cfc6b4] focus-within:border-[#8d4a32]",
    prefix: "text-[#6c7268]",
    consent: "text-[#5b5a52]",
    checkbox: "accent-[#8d4a32]",
    button: "bg-[#8d4a32] text-[#fbf1e3] hover:bg-[#a0563a]",
    idleStatus: "text-[#8a8478]",
    errorStatus: "text-[#a3402a]",
  },
  obsidian: {
    container: "bg-[#151b18] text-[#f3ece0]",
    subtitle: "text-[#a7b0a9]",
    label: "text-[#c8b288]",
    input: "border-[#f3ece0]/20 text-[#f3ece0] placeholder:text-[#707a73] focus:border-[#d4b47c]",
    mobileWrap: "border-[#f3ece0]/20 focus-within:border-[#d4b47c]",
    prefix: "text-[#a7b0a9]",
    consent: "text-[#b6bfb8]",
    checkbox: "accent-[#d4b47c]",
    button: "bg-[#d4b47c] text-[#0d110f] hover:bg-[#e3c794]",
    idleStatus: "text-[#929d95]",
    errorStatus: "text-[#e58975]",
  },
  sage: {
    container: "rounded-2xl bg-white text-[#1a2b22] ring-1 ring-[#1f3329]/10",
    subtitle: "text-[#5e6e64]",
    label: "text-[#4c5e53]",
    input: "border-[#d4ddd3] text-[#1a2b22] placeholder:text-[#98a69d] focus:border-[#1f3329]",
    mobileWrap: "border-[#d4ddd3] focus-within:border-[#1f3329]",
    prefix: "text-[#5e6e64]",
    consent: "text-[#526258]",
    checkbox: "accent-[#1f3329]",
    button: "rounded-full bg-[#1f3329] text-[#eef2ec] hover:bg-[#2c4739]",
    idleStatus: "text-[#7a897f]",
    errorStatus: "text-[#a3402a]",
  },
};

export default function ComingSoonForm({
  id = "early-access",
  heading = (
    <>
      Register for
      <br />
      early access.
    </>
  ),
  subtitle = "Be first to hear when we launch.",
  buttonText = "Notify me",
  source = "Coming Soon — The Hidden Forest",
  returnPath = "/coming-soon",
  variant = "cream",
  className = "",
}) {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const theme = formThemes[variant] || formThemes.cream;

  const update = (field) => (event) => {
    const value =
      field === "consent"
        ? event.target.checked
        : field === "mobile"
          ? event.target.value.replace(/\D/g, "").slice(0, 10)
          : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
  };

  const fail = (text) => {
    setStatus("error");
    setMessage(text);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) return fail("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return fail("Enter a valid 10-digit mobile number.");
    if (!form.email.trim()) return fail("Please enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return fail("Enter a valid email address.");
    }
    if (!form.consent) return fail("Please tick the box to agree to be contacted.");

    setStatus("sending");
    setMessage("");
    try {
      await submitLead({
        form: "coming-soon",
        name: form.name.trim(),
        mobile: form.mobile,
        email: form.email.trim(),
        consent: String(form.consent),
        source,
        subject: `The Hidden Forest (Coming Soon) — new enquiry from ${form.name.trim()}`,
      });
      navigate("/coming-soon/thank-you", {
        state: { submitted: true, source, returnPath },
      });
    } catch (error) {
      fail(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      className={`poster-serif scroll-mt-[100px] px-5 py-7 sm:px-9 sm:py-9 ${theme.container} ${className}`}
    >
      {heading ? (
        <h2 className="mb-6 text-[clamp(26px,2.6vw,36px)] leading-[1.06] tracking-[-0.02em] sm:mb-7">
          {heading}
        </h2>
      ) : null}
      {subtitle ? (
        <p className={`ui -mt-4 mb-6 text-[13px] sm:-mt-5 sm:mb-7 ${theme.subtitle}`}>{subtitle}</p>
      ) : null}

      <label className={`ui block text-[10px] font-bold uppercase tracking-[0.18em] ${theme.label}`}>
        Name
        <input
          required
          autoComplete="name"
          value={form.name}
          onChange={update("name")}
          placeholder="Your full name"
          className={`poster-serif block h-10 w-full border-0 border-b bg-transparent px-0 text-[16px] font-normal normal-case tracking-normal outline-none transition sm:text-[15px] ${theme.input}`}
        />
      </label>

      <label className={`ui mt-5 block text-[10px] font-bold uppercase tracking-[0.18em] ${theme.label}`}>
        Mobile
        <span className={`flex items-end gap-2 border-b transition ${theme.mobileWrap}`}>
          <span className={`pb-[9px] text-[16px] font-normal tracking-normal sm:text-[15px] ${theme.prefix}`}>
            +91
          </span>
          <input
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={form.mobile}
            onChange={update("mobile")}
            placeholder="10-digit number"
            aria-label="Mobile number"
            className={`poster-serif block h-10 min-w-0 flex-1 border-0 bg-transparent px-0 text-[16px] font-normal normal-case tracking-normal outline-none transition sm:text-[15px] ${theme.input}`}
          />
        </span>
      </label>

      <label className={`ui mt-5 block text-[10px] font-bold uppercase tracking-[0.18em] ${theme.label}`}>
        Email
        <input
          required
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          className={`poster-serif block h-10 w-full border-0 border-b bg-transparent px-0 text-[16px] font-normal normal-case tracking-normal outline-none transition sm:text-[15px] ${theme.input}`}
        />
      </label>

      <label className={`ui mt-6 flex items-start gap-3 text-[11.5px] leading-[1.5] ${theme.consent}`}>
        <input
          required={true}
          type="checkbox"
          checked={form.consent}
          onChange={update("consent")}
          className={`mt-[2px] h-4 w-4 shrink-0 ${theme.checkbox}`}
        />
        I agree to be contacted about The Hidden Forest via call, SMS or email.
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`ui mt-6 flex h-12 w-full cursor-pointer items-center justify-center px-6 text-center text-[12.5px] font-bold uppercase tracking-[0.16em] transition disabled:cursor-wait disabled:opacity-70 ${theme.button}`}
      >
        {status === "sending" ? "Sending…" : buttonText}
      </button>
      <p
        className={`ui mt-3 min-h-[16px] text-[11.5px] ${status === "error" ? theme.errorStatus : status === "sent" ? "text-[#2f6b3f]" : theme.idleStatus}`}
        role="status"
      >
        {message || "Launch updates only. Opt out anytime."}
      </p>
    </form>
  );
}
