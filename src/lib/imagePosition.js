function clampPercent(value, fallback = 50) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, num));
}

export function stripImagePosition(url) {
  if (!url || typeof url !== "string") return "";
  return url.replace(/#pos=[^#]*$/, "");
}

export function parseFeaturedImage(value) {
  if (!value || typeof value !== "string") {
    return { url: "", x: 50, y: 50 };
  }

  const match = value.match(/#pos=([0-9.]+),([0-9.]+)$/);
  if (!match) {
    return { url: value, x: 50, y: 50 };
  }

  return {
    url: stripImagePosition(value),
    x: clampPercent(match[1], 50),
    y: clampPercent(match[2], 50),
  };
}

export function withImagePosition(url, x = 50, y = 50) {
  const cleanUrl = stripImagePosition(url);
  if (!cleanUrl) return "";

  const rx = Math.round(clampPercent(x, 50));
  const ry = Math.round(clampPercent(y, 50));

  if (rx === 50 && ry === 50) {
    return cleanUrl;
  }

  return `${cleanUrl}#pos=${rx},${ry}`;
}