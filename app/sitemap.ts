import type { MetadataRoute } from "next";
import { QUIZZES } from "@/lib/quizzes";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/personality-quizzes/`, changeFrequency: "weekly", priority: 0.9 },
    ...QUIZZES.map((q) => ({
      url: `${BASE}/${q.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
