import AreaHeading from "@/components/contentful/AreaHeading";
import GenericBadge from "@/components/contentful/blocks/GenericBadge";
import GenericCard from "@/components/contentful/blocks/GenericCard";
import GenericCta from "@/components/contentful/blocks/GenericCta";
import GenericHeading from "@/components/contentful/blocks/GenericHeading";
import MediaImage from "@/components/contentful/blocks/MediaImage";
import MediaVideo from "@/components/contentful/blocks/MediaVideo";
import Cards from "@/components/contentful/Cards";
import type { ComponentType } from "react";
import React from "react";

/**
 * Registered component map
 * Maps Contentful content type IDs to React components
 */
export const componentRegistry: Record<string, ComponentType<any>> = {
  // Template components
  templateHubCategory: () => null,
  templateHubArticle: () => null,
  templateHubPage: () => null,
  templateHubUnified: () => null,

  // Layout & Structure
  areaHeading: AreaHeading,
  navigation: () => null,
  cards: Cards,

  // Content
  genericCard: GenericCard,
  genericCta: GenericCta,
  accordion: () => null,
  accordionItem: () => null,
  footnotes: () => null,
  footnoteItem: () => null,

  // Media
  mediaImage: MediaImage,
  mediaVideo: MediaVideo,

  // Metadata & Utility
  metadata: () => null,
  genericHeading: GenericHeading,
  genericBadge: GenericBadge,
  microCopy: () => null,
  microCopyItem: () => null,
  socialShare: () => null,
};

/**
 * Normalize Contentful content type into a stable cache key.
 * - trims whitespace
 * - returns "" for invalid inputs
 */
function normalizeContentType(input: unknown): string {
  if (typeof input !== "string") return "";
  return input.trim();
}

/**
 * Validate + normalize into an ID.
 * Returns normalized id if valid; otherwise returns null.
 * Logs warnings for invalid/unknown types.
 */
export function validateComponentType(
  contentType: unknown,
): string | null {
  const id = normalizeContentType(contentType);

  if (!id) {
    console.warn("Invalid contentType (empty or non-string)", {
      contentType,
    });
    return null;
  }

  if (!(id in componentRegistry)) {
    console.warn("Unknown Contentful contentType received", {
      contentType: id,
      registeredTypes: Object.keys(componentRegistry),
    });
    return null;
  }

  return id;
}

/**
 * Per-render resolver cache (fast)
 * Warns/logs when unknown content type arrives
 */
export function createComponentResolver() {
  const cache = new Map<string, ComponentType<any> | null>();

  // avoid warning/log spamming for same invalid content types in one render pass
  const warned = new Set<string>();

  return (contentType: unknown): ComponentType<any> | null => {
    const normalized = normalizeContentType(contentType);

    // If non-string or empty string, use a special cache key per "kind"
    // so multiple bad values don't all collapse into "".
    const cacheKey =
      normalized ||
      (contentType === null
        ? "__invalid:null"
        : `__invalid:${typeof contentType}`);

    if (cache.has(cacheKey)) return cache.get(cacheKey)!;

    const id = validateComponentType(contentType);

    // If invalid/unknown, cache null and optionally warn once per cacheKey
    if (!id) {
      if (!warned.has(cacheKey)) warned.add(cacheKey);
      cache.set(cacheKey, null);
      return null;
    }

    const component = componentRegistry[id] ?? null;
    cache.set(cacheKey, component);
    return component;
  };
}
