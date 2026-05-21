import type { ImageMetadata } from "astro";
import { urlForSanityImage } from "./sanity";

export interface ContentImage {
  image?: unknown;
  localImagePath?: string;
  alt?: string;
}

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP,gif,GIF}",
  { eager: true },
);

export const resolveContentImage = (
  image?: ContentImage,
): ImageMetadata | string | undefined => {
  if (!image) return undefined;

  const sanityUrl = image.image ? urlForSanityImage(image.image) : undefined;
  if (sanityUrl) return sanityUrl;

  if (!image.localImagePath) return undefined;

  const normalized = image.localImagePath.startsWith("/")
    ? image.localImagePath
    : `/${image.localImagePath}`;
  return localImages[normalized]?.default;
};
