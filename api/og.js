/* global process */
const SITE_URL = "https://jamiyahusainiya.vercel.app";
const API_BASE =
  process.env.VITE_API_URL ||
  "https://jamiyahusainiya-backend.vercel.app/api/v1";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const fetchWithTimeout = async (url, timeoutMs = 4000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

export default async function handler(req, res) {
  const { type = "notice", id = "", lang = "bn" } = req.query || {};
  const isAr = lang === "ar";
  const isEn = lang === "en";
  const siteName = isAr
    ? "الجامعة الحسينية شايستاجنج مدرسة"
    : isEn
    ? "Jamiya Husainiya Shayestaganj Madrasah"
    : "জামিয়া হুসাইনিয়া শায়েস্তাগঞ্জ মাদ্রাসা";

  let title = siteName;
  let description = isAr
    ? "الموقع الرسمي للجامعة الحسينية شايستاجنج مدرسة، حبيب جنج."
    : isEn
    ? "Official website of Jamiya Husainiya Shayestaganj Madrasah, Habiganj."
    : "জামিয়া হুসাইনিয়া শায়েস্তাগঞ্জ মাদ্রাসা, হবিগঞ্জ — অফিসিয়াল ওয়েবসাইট।";
  let image = `${SITE_URL}/logo.png`;
  let pagePath = isAr ? "/ar" : isEn ? "/en" : "/";

  if (id) {
    const prefix = isAr ? "/ar" : isEn ? "/en" : "";
    if (type === "notice") {
      pagePath = `${prefix}/notice/${id}`;
      const json = await fetchWithTimeout(`${API_BASE}/notices/${encodeURIComponent(id)}`);
      const item = json?.data || json;
      if (item?.title) {
        title = `${item.title} | ${siteName}`;
        description = item.description || description;
      }
      if (item?.image) image = item.image;
    } else if (type === "result") {
      pagePath = `${prefix}/results/${id}`;
      const json = await fetchWithTimeout(`${API_BASE}/results/${encodeURIComponent(id)}`);
      const item = json?.data || json;
      const cls = item?.studentClassName || item?.class_name;
      if (cls) {
        title = `${cls} - ${isAr ? "النتائج" : isEn ? "Results" : "ফলাফল"} | ${siteName}`;
        description = item.studentClassDescription || item.description || description;
      }
      const resultImg =
        item?.result_image ||
        item?.image ||
        (Array.isArray(item?.images) && item.images[0]);
      if (resultImg) image = resultImg;
    } else if (type === "academic") {
      pagePath = `${prefix}/academic/${id}`;
      const json = await fetchWithTimeout(`${API_BASE}/academics/${encodeURIComponent(id)}`);
      const item = json?.data || json;
      const cls = item?.class_name || item?.className;
      if (cls) {
        title = `${cls} | ${siteName}`;
        description = item.class_description || item.class_title || description;
      }
    }
  }

  const canonicalUrl = `${SITE_URL}${pagePath}`;
  const cleanTitle = escapeHtml(title);
  const cleanDesc = escapeHtml(String(description).slice(0, 200));
  const cleanImage = escapeHtml(image);
  const cleanUrl = escapeHtml(canonicalUrl);

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

  return res.status(200).send(`<!doctype html>
<html lang="${isAr ? "ar" : isEn ? "en" : "bn"}">
<head>
  <meta charset="utf-8" />
  <title>${cleanTitle}</title>
  <meta name="description" content="${cleanDesc}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="${escapeHtml(siteName)}" />
  <meta property="og:title" content="${cleanTitle}" />
  <meta property="og:description" content="${cleanDesc}" />
  <meta property="og:image" content="${cleanImage}" />
  <meta property="og:url" content="${cleanUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${cleanTitle}" />
  <meta name="twitter:description" content="${cleanDesc}" />
  <meta name="twitter:image" content="${cleanImage}" />
  <meta http-equiv="refresh" content="0;url=${cleanUrl}" />
</head>
<body>
  <p>Redirecting to <a href="${cleanUrl}">${cleanTitle}</a>...</p>
</body>
</html>`);
}
