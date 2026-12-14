import type { MetadataRoute } from "next";
import { PROFILE } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${PROFILE.siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
