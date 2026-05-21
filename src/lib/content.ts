import snapshot from "../data/siteContent.snapshot.json";
import { hasSanityConfig, sanityClient } from "./sanity";

export type Locale = "en" | "ko";

export interface SiteSettings {
  _id: string;
  _type: "siteSettings";
  brand: {
    mark: string;
    sub: string;
    homeAriaLabel: string;
  };
  bookingUrl: string;
  instagramUrl: string;
  instagramLabel: string;
  nav: Record<Locale, Record<string, string>>;
  serviceNav: Array<{
    key: string;
    href: string;
    label: Record<Locale, string>;
  }>;
  footer: Record<Locale, Record<string, string>>;
  inProgress: Record<Locale, string>;
}

export interface PageContent {
  _id: string;
  _type: "page";
  locale: Locale;
  slug: string;
  route: string;
  template: string;
  seo: {
    title: string;
    description: string;
  };
  sections: any[];
}

const fallbackSettings = snapshot.siteSettings as SiteSettings;
const fallbackPages = snapshot.pages as PageContent[];

const pageById = new Map(fallbackPages.map((page) => [page._id, page]));

const pageQuery = `*[_type == "page" && _id == $id][0]`;
const settingsQuery = `*[_type == "siteSettings"][0]`;

export const getSiteSettings = async (): Promise<SiteSettings> => {
  if (hasSanityConfig && sanityClient) {
    try {
      const settings = await sanityClient.fetch<SiteSettings | null>(
        settingsQuery,
      );
      if (settings) return settings;
    } catch (error) {
      console.warn("Sanity siteSettings fetch failed; using snapshot.", error);
    }
  }

  return fallbackSettings;
};

export const getPageContent = async (
  locale: Locale,
  slug: string,
): Promise<PageContent> => {
  const id = `page.${locale}.${slug}`;

  if (hasSanityConfig && sanityClient) {
    try {
      const page = await sanityClient.fetch<PageContent | null>(pageQuery, {
        id,
      });
      if (page) return page;
    } catch (error) {
      console.warn(`Sanity page fetch failed for ${id}; using snapshot.`, error);
    }
  }

  const page = pageById.get(id);
  if (!page) {
    throw new Error(`Missing page content for ${id}`);
  }
  return page;
};
