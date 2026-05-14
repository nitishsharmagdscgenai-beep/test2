import dotenv from "dotenv";
dotenv.config();

/**
 * Browsers send Origin without a trailing slash; env files often include one.
 * CORS requires an exact string match, so we strip trailing slashes.
 * @param {string | undefined} value
 */
export function normalizeCorsOrigin(value) {
  if (value == null) return value;
  const s = String(value).trim();
  if (!s) return undefined;
  return s.replace(/\/+$/, "");
}

export function getCorsOptions() {
  const origin = normalizeCorsOrigin(
    process.env.ShareA_Frontend_Local_URL || process.env.ShareA_Frontend_URL
  );

  return {
    origin,
    methods: ["GET", "POST"],
    credentials: true,
  };
}
