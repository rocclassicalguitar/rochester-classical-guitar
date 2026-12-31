import { client } from "./client";

export type SiteBranding = {
  logoUrl: string | null;
  faviconUrl: string | null;
};

const brandingQuery = `*[_type == "siteSettings"][0] {
  "logoUrl": logo.asset->url,
  "faviconUrl": favicon.asset->url
}`;

/**
 * Navigation logo and favicon uploaded in Sanity Site settings.
 * Either is null until an image is uploaded there (or if Sanity is
 * not configured / can't be reached), and the site falls back to its
 * built-in mark and icon.
 */
export async function getSiteBranding(): Promise<SiteBranding> {
  if (!client) {
    return { logoUrl: null, faviconUrl: null };
  }

  try {
    const branding = await client.fetch<SiteBranding | null>(
      brandingQuery,
      {},
      {
        next: { tags: ["sanity", "siteSettings"] },
      },
    );
    return {
      logoUrl: branding?.logoUrl ?? null,
      faviconUrl: branding?.faviconUrl ?? null,
    };
  } catch {
    return { logoUrl: null, faviconUrl: null };
  }
}
