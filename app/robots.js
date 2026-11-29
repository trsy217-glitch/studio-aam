const BASE_URL = "https://www.studio-aam.com";

export default function robots() {
  const allowAll = {
    allow: "/",
    disallow: ["/api/"],
  };

  return {
    rules: [
      { userAgent: "*", ...allowAll },
      { userAgent: "Googlebot", ...allowAll },
      { userAgent: "Yeti", ...allowAll }, // 네이버 검색로봇
      { userAgent: "GPTBot", ...allowAll },
      { userAgent: "ClaudeBot", ...allowAll },
      { userAgent: "PerplexityBot", ...allowAll },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: "www.studio-aam.com",
  };
}
