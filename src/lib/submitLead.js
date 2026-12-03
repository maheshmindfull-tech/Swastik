const SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_URL;
const NOTIFY_EMAIL = "swastikrealtygroup0711@gmail.com";

export async function submitLead(fields) {
  // Fire Google Sheet webhook in parallel if configured
  const sheetPromise = (async () => {
    if (!SHEET_URL) return;
    try {
      const body = new URLSearchParams({
        ...fields,
        page: window.location.href,
        submittedAt: new Date().toISOString(),
      });
      await fetch(SHEET_URL, { method: "POST", mode: "no-cors", body });
    } catch {
      // Ignore sheet errors so form completion is not blocked
    }
  })();

  const payload = {
    name: fields.name || "",
    mobile: fields.mobile || "",
    email: fields.email || "Not provided",
    consent: fields.consent === "true" ? "Yes" : "No",
    form: fields.source || "",
    page: window.location.href,
    _subject:
      fields.subject ||
      `The Hidden Forest — new enquiry from ${fields.name || "website"}`,
    _template: "table",
    _captcha: "false",
  };

  if (fields.email) payload._replyto = fields.email;

  const emailPromise = fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(NOTIFY_EMAIL)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  const erpPromise = fetch("/api/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...(fields.form ? { form: fields.form } : {}),
      name: fields.name || "",
      mobile: fields.mobile || "",
      email: fields.email || "",
      consent: fields.consent === "true" || fields.consent === true,
      source: fields.source || "",
    }),
  });

  const [response, erpResponse] = await Promise.all([emailPromise, erpPromise, sheetPromise]);

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  let erp = {};
  try {
    erp = await erpResponse.json();
  } catch {
    erp = {};
  }
  if (!erpResponse.ok || erp.success !== true) {
    throw new Error(erp.message || "Could not save your enquiry. Please try again.");
  }

  const delivered = response.ok && (data.success === true || data.success === "true");
  if (!delivered) {
    const detail = typeof data.message === "string" ? data.message : "";
    if (/activation/i.test(detail)) {
      throw new Error(
        "One-time email activation is still pending. Open swastikrealtygroup0711@gmail.com, click Activate Form, then submit again.",
      );
    }
    throw new Error(detail || "Could not send your details. Please try again.");
  }
}
