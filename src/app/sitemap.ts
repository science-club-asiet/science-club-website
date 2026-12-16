import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { createPublicClient } from "@/lib/supabase/public";

export const revalidate = 300;

type SitemapFreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

function toValidDate(value: unknown): Date | undefined {
  if (typeof value !== "string" || !value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function makeEntry(
  path: string,
  opts: {
    lastModified?: Date;
    changeFrequency: SitemapFreq;
    priority: number;
  }
): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${path}`,
    ...(opts.lastModified ? { lastModified: opts.lastModified } : {}),
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
  };
}

/** Build the XML sitemap for static public pages and CMS-published routes. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    makeEntry("/", { changeFrequency: "weekly", priority: 1 }),
    makeEntry("/events", { changeFrequency: "weekly", priority: 0.9 }),
    makeEntry("/news", { changeFrequency: "weekly", priority: 0.8 }),
    makeEntry("/gallery", { changeFrequency: "monthly", priority: 0.7 }),
    makeEntry("/info/about", { changeFrequency: "monthly", priority: 0.7 }),
    makeEntry("/info/mission", { changeFrequency: "monthly", priority: 0.7 }),
    makeEntry("/info/execom", { changeFrequency: "monthly", priority: 0.7 }),
  ];

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return staticRoutes;
  }

  try {
    const sb = createPublicClient();
    const [eventsRes, postsRes, pagesRes, cmsItemsRes] = await Promise.all([
      sb
        .from("events")
        .select("slug, updated_at")
        .eq("is_published", true)
        .not("slug", "is", null),
      sb
        .from("posts")
        .select("slug, updated_at, published_at")
        .eq("status", "published")
        .not("slug", "is", null),
      sb
        .from("pages")
        .select("slug, updated_at")
        .eq("is_published", true)
        .not("slug", "is", null),
      sb
        .from("collection_items")
        .select("slug, updated_at, collections!inner(slug)")
        .eq("is_published", true)
        .not("slug", "is", null),
    ]);

    const dynamicRoutes: MetadataRoute.Sitemap = [];
    const slugSections: Array<{
      rows: Array<{ slug: string | null; updated_at?: unknown; published_at?: unknown }>;
      prefix: string;
      changeFrequency: SitemapFreq;
      priority: number;
    }> = [
      { rows: eventsRes.data ?? [], prefix: "/events/", changeFrequency: "weekly", priority: 0.8 },
      { rows: postsRes.data ?? [], prefix: "/news/", changeFrequency: "monthly", priority: 0.7 },
      { rows: pagesRes.data ?? [], prefix: "/p/", changeFrequency: "monthly", priority: 0.6 },
    ];

    for (const section of slugSections) {
      for (const row of section.rows) {
        if (!row.slug) continue;
        dynamicRoutes.push(
          makeEntry(`${section.prefix}${encodeURIComponent(row.slug)}`, {
            lastModified: toValidDate(row.updated_at) ?? toValidDate(row.published_at),
            changeFrequency: section.changeFrequency,
            priority: section.priority,
          })
        );
      }
    }

    for (const row of cmsItemsRes.data ?? []) {
      if (!row.slug) continue;
      const collectionRel = row.collections as
        | { slug: string }
        | { slug: string }[]
        | null;
      const collectionSlug = Array.isArray(collectionRel)
        ? collectionRel[0]?.slug
        : collectionRel?.slug;
      if (!collectionSlug) continue;
      dynamicRoutes.push(
        makeEntry(
          `/c/${encodeURIComponent(collectionSlug)}/${encodeURIComponent(row.slug)}`,
          {
            lastModified: toValidDate(row.updated_at),
            changeFrequency: "monthly",
            priority: 0.6,
          }
        )
      );
    }

    return [...staticRoutes, ...dynamicRoutes];
  } catch (err) {
    console.error("[sitemap] Failed to load dynamic routes:", err);
    return staticRoutes;
  }
}
