const COMING_SOON_PREFIXES = [
  "/coming-soon",
  "/coming-soon2",
  "/coming-soon3",
  "/coming-soon4",
  "/comming-soon",
  "/comming-soon2",
  "/comming-soon3",
  "/comming-soon4",
];

function normalize(pathname) {
  return (
    String(pathname || "/")
      .split("?")[0]
      .split("#")[0]
      .replace(/\/+$/, "") || "/"
  );
}

export function isComingSoonPath(pathname) {
  const bare = normalize(pathname);
  return COMING_SOON_PREFIXES.some(
    (prefix) => bare === prefix || bare.startsWith(`${prefix}/`),
  );
}

export function getComingSoonHeaderBg(pathname) {
  const bare = normalize(pathname);
  if (bare.startsWith("/coming-soon2") || bare.startsWith("/comming-soon2")) {
    return "#2b1710";
  }
  if (bare.startsWith("/coming-soon3") || bare.startsWith("/comming-soon3")) {
    return "#0d110f";
  }
  if (bare.startsWith("/coming-soon4") || bare.startsWith("/comming-soon4")) {
    return "#1f3329";
  }
  return "#071b13";
}
