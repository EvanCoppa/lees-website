import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? "production";
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION ?? "2026-05-21";

export const hasSanityConfig = Boolean(projectId && dataset);

export const sanityClient = hasSanityConfig
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    })
  : null;

const builder =
  hasSanityConfig && projectId
    ? createImageUrlBuilder({ projectId, dataset })
    : null;

export const urlForSanityImage = (source: unknown): string | undefined => {
  if (!builder || !source) return undefined;

  try {
    return builder.image(source).auto("format").fit("max").url();
  } catch {
    return undefined;
  }
};
