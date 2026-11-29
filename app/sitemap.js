import { getAllTrends } from "@/lib/trends";

const BASE_URL = "https://www.studio-aam.com";

export default function sitemap() {
  const lastModified = new Date();
  const posts = getAllTrends();
  const latestPost = posts[0];

  const postEntries = posts.map((post) => ({
    url: `${BASE_URL}/trends/${post.slug}`,
    lastModified: new Date(post.modified || post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/trends`,
      lastModified: latestPost ? new Date(latestPost.modified || latestPost.date) : lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...postEntries,
    {
      url: `${BASE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
