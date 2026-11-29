/* global process */
const SITE_URL = "https://jamiyahusainiya.vercel.app";
const API_BASE =
  process.env.VITE_API_URL ||
  "https://jamiyahusainiya-backend.vercel.app/api/v1";

const STATIC_PATHS = [
  "",
  "/about",
  "/academic",
  "/teachers",
  "/admission",
  "/notice",
  "/results",
  "/top-achievers",
  "/class-routine",
  "/exam-routine",
  "/holiday-calendar",
  "/boarding-rules",
  "/meal-menu",
  "/co-curricular",
  "/photo-gallery",
  "/video-gallery",
  "/expatriate-grants",
  "/financial-report",
  "/former-students",
  "/contact",
];

const fetchList = async (endpoint) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(`${API_BASE}/${endpoint}?page=1&page_size=100`, {
      signal: controller.signal,
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.results || json?.data || (Array.isArray(json) ? json : []);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
};

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export default async function handler(_req, res) {
  const [notices, results, academics] = await Promise.all([
    fetchList("notices"),
    fetchList("results"),
    fetchList("academics"),
  ]);

  const urls = [];
  const today = new Date().toISOString().split("T")[0];

  for (const path of STATIC_PATHS) {
    const priority = path === "" ? "1.0" : "0.8";
    urls.push({ loc: `${SITE_URL}${path || "/"}`, lastmod: today, priority });
    urls.push({ loc: `${SITE_URL}/ar${path}`, lastmod: today, priority });
    urls.push({ loc: `${SITE_URL}/en${path}`, lastmod: today, priority });
  }

  const addDynamic = (items, segment) => {
    for (const item of items) {
      if (!item?.id) continue;
      const lastmod = (item.updated_at || item.created_at || today).slice(0, 10);
      urls.push({ loc: `${SITE_URL}/${segment}/${item.id}`, lastmod, priority: "0.7" });
      urls.push({ loc: `${SITE_URL}/ar/${segment}/${item.id}`, lastmod, priority: "0.7" });
      urls.push({ loc: `${SITE_URL}/en/${segment}/${item.id}`, lastmod, priority: "0.7" });
    }
  };

  addDynamic(notices, "notice");
  addDynamic(results, "results");
  addDynamic(academics, "academic");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).send(xml);
}
