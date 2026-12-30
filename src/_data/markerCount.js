require("dotenv").config();

module.exports = async function () {
  const apiBase = (process.env.API_URL || "https://api.lahistoricalmarkers.com/").replace(/\/?$/, "/");
  const url = `${apiBase}api/markers/count`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(35000) });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const text = (await response.text()).trim();
    const parsed = Number.parseInt(text, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      return parsed.toLocaleString("en-US");
    }
  } catch (err) {
    console.warn(`markerCount fetch failed (${url}): ${err.message}; using fallback.`);
  }

  return "479";
};
