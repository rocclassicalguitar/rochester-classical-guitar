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

export type HeroContent = {
  headline: string | null;
  description: string | null;
  imageUrl: string | null;
  primaryButtonLabel: string | null;
  primaryButtonUrl: string | null;
  secondaryButtonLabel: string | null;
  secondaryButtonUrl: string | null;
};

const heroQuery = `*[_type == "siteSettings"][0] {
  "headline": heroHeadline,
  "description": heroDescription,
  "imageUrl": heroImage.asset->url,
  "primaryButtonLabel": heroPrimaryButtonLabel,
  "primaryButtonUrl": heroPrimaryButtonUrl,
  "secondaryButtonLabel": heroSecondaryButtonLabel,
  "secondaryButtonUrl": heroSecondaryButtonUrl
}`;

const emptyHero: HeroContent = {
  headline: null,
  description: null,
  imageUrl: null,
  primaryButtonLabel: null,
  primaryButtonUrl: null,
  secondaryButtonLabel: null,
  secondaryButtonUrl: null,
};

/**
 * Home page hero content from Sanity Site settings. Fields are null
 * until set there, and the page falls back to its built-in copy.
 */
export async function getHeroContent(): Promise<HeroContent> {
  if (!client) {
    return emptyHero;
  }

  try {
    const hero = await client.fetch<HeroContent | null>(
      heroQuery,
      {},
      {
        next: { tags: ["sanity", "siteSettings"] },
      },
    );
    return { ...emptyHero, ...(hero ?? {}) };
  } catch {
    return emptyHero;
  }
}
