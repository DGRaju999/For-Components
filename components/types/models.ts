/**
 * Contentful Type Definitions
 * Auto-generated TypeScript interfaces based on Contentful content models
 * Export Date: 2026-02-06T20:31:39.680Z
 * Space ID: ri4db8kokucw
 */

import { ComponentType } from "react";

/**
 * Base Contentful entry with system metadata
 */
export interface ContentfulEntry {
  sys: {
    id: string;
    type: string;
    spaceId?: string;
    environmentId?: string;
    publishedVersion?: number;
    createdAt?: string;
    updatedAt?: string;
    revision?: number;
    locale?: string;
    publishedAt?: string;
  };
  fields: Record<string, any>;
}

/**
 * Rich text document
 * @see https://www.contentful.com/developers/docs/references/rich-text-api/
 */
export interface RichTextDocument {
  nodeType: string;
  data: Record<string, any>;
  content: RichTextNode[];
  includes?: Record<string, any>;
}

export interface RichTextNode {
  nodeType: string;
  value?: string;
  data?: Record<string, any>;
  marks?: Array<{ type: string }>;
  content?: RichTextNode[];
  includes?: Record<string, any>;
}

/**
 * Base Component interface
 */
export interface Component {
  sys: {
    id: string;
    __typename?: string;
    contentType: {
      sys: {
        id: string;
        linkType: string;
        type: string;
      };
    };
  };
  [key: string]: any;
  fields?: Record<string, any>;
}

/**
 * Generic Badge Component
 */
export interface GenericBadge {
  text?: string;
  classes?: string;
  inlineStyles?: string;
}

/**
 * Generic Heading Component
 */
export interface GenericHeading {
  fields: {
    id?: string;
    tag?: "H1" | "H2" | "H3" | "H4";
    text?: string;
    classes?: string;
    inlineStyles?: string;
  };
}

/**
 * Generic CTA (Call-to-Action)
 */
export interface GenericCta extends ContentfulEntry {
  fields: {
    type?:
      | "Breadcrumb"
      | "Button filled"
      | "Button outline"
      | "CTA with Chevron"
      | "CTA with Icon"
      | "Inline Link";
    text?: string;
    ariaLabel?: string;
    link?: string;
    ecn?: string;
    ehn?: string;
    hn?: string;
    openInNewTab?: boolean;
    classes?: string;
    inlineStyles?: string;
    icon?: MediaImage | Component;
  };
}

/**
 * Media Image Component
 */
export interface MediaImage extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    images?: any[];
    altText?: string;
    caption?: string;
  };
}

/**
 * Media Video Component
 */
export interface MediaVideo extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    title?: string;
    description?: string;
    videos?: any[];
    posterImage?: any;
    uploadedDate?: string;
    duration?: string;
    ttml?: any;
    transcript?: any;
    isAutoPlay?: boolean;
  };
}

/**
 * Micro Copy Item
 */
export interface MicroCopyItem {
  key?: string;
  value?: string;
}

/**
 * Micro Copy Container
 */
export interface MicroCopy extends ContentfulEntry {
  fields: {
    internalName?: string;
    items?: MicroCopyItem[];
  };
}

/**
 * Metadata for SEO
 */
export interface Metadata extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    title: string;
    description?: string;
    keywords?: string;
    noIndex?: boolean;
    noFollow?: boolean;
    formCode?: string;
    asset?: MediaImage | Component;
  };
}

/**
 * Generic Card Component
 */
export interface GenericCard extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    badge?: GenericBadge | Component;
    heading?: GenericHeading | Component;
    description?: RichTextDocument;
    cta?: GenericCta[];
    asset?: MediaImage | MediaVideo | Component;
    isClickable?: boolean;
  };
}

/**
 * Accordion Item
 */
export interface AccordionItem {
  id?: string;
  question?: string;
  answer?: RichTextDocument;
  ecn?: string;
  ehn?: string;
  hn?: string;
}

/**
 * Accordion Container
 */
export interface Accordion extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    items?: AccordionItem[];
  };
}

/**
 * Footnote Item
 */
export interface FootnoteItem {
  internalName?: string;
  id?: string;
  text?: RichTextDocument;
  ariaLabel?: string;
}

/**
 * Footnotes Container
 */
export interface Footnotes extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    items?: FootnoteItem[];
  };
}

/**
 * Area Heading Component
 */
export interface AreaHeading extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    heading?: GenericHeading | Component;
    description?: RichTextDocument;
    cta?: GenericCta[];
  };
}

/**
 * Navigation Component
 */
export interface Navigation extends ContentfulEntry {
  fields: {
    internalName?: string;
    id?: string;
    classes?: string;
    inlineStyles?: string;
    label?: string;
    items?: GenericCta[];
  };
}

/**
 * Social Share Component
 */
export interface SocialShare extends ContentfulEntry {
  fields: {
    id?: string;
    classes?: string;
    inlineStyles?: string;
    variation?: "Horizontal" | "Vertical Sticky";
    items?: GenericCta[];
    heading?: GenericHeading | Component;
  };
}

/**
 * Cards Component (2/3/4 up cards, Features, Highlight, Small Cards)
 */
export interface Cards extends ContentfulEntry {
  fields: {
    internalName?: string;
    type?: "Cards" | "Features" | "Highlight" | "Small Cards";
    id?: string;
    classes?: string;
    inlineStyles?: string;
    cards?: GenericCard[];
  };
}

/**
 * Template Hub Category
 */
export interface TemplateHubCategory extends ContentfulEntry {
  fields: {
    internalName?: string;
    slug: string;
    metadata?: Metadata | Component;
    name?: string;
    description?: RichTextDocument;
    cta?: GenericCta | Component;
    displayAsPage?: boolean;
    footnotes?: Footnotes | Component;
  };
}

/**
 * Template Hub Article
 */
export interface TemplateHubArticle extends ContentfulEntry {
  fields: {
    internalName?: string;
    slug: string;
    externalArticleLink?: string;
    metadata?: Metadata | Component;
    category: TemplateHubCategory | Component;
    datePublished: string;
    readTime?: string;
    dateModified?: string;
    title: string;
    cardTitle?: string;
    cardDescription?: RichTextDocument;
    asset: MediaImage | MediaVideo | Component;
    content?: RichTextDocument;
    smallCards?: Cards | Component;
    relatedArticles?: TemplateHubArticle[];
  };
}

/**
 * Template Hub Page
 */
export interface TemplateHubPage extends ContentfulEntry {
  fields: {
    internalName?: string;
    slug: string;
    metadata?: Metadata | Component;
    components?: Component[];
  };
}

/**
 * Template Hub Unified (common items container)
 */
export interface TemplateHubUnified extends ContentfulEntry {
  fields: {
    internalName?: string;
    slug: string;
    microCopy?: MicroCopy | Component;
    articleComposerBar?: GenericCta | Component;
    articleSeeAll?: GenericCta[];
    articleSocialShare?: SocialShare | Component;
    categoryComposerBar?: GenericCta | Component;
    categorySocialShare?: SocialShare | Component;
    allCategories?: TemplateHubCategory[];
    genericComposerBar?: GenericCta | Component;
  };
}

/**
 * Query response types
 */
export interface CollectionResponse<T> {
  total: number;
  limit: number;
  skip: number;
  items: T[];
}

export interface SingleResponse<T> {
  items: T[];
}

/**
 * Contentful GraphQL Response
 */
export interface ContentfulResponse<T = any> {
  data: T;
  errors?: Array<{
    message: string;
    path?: string[];
  }>;
}

/**
 * Your registry keys (Contentful content type IDs).
 * If you want this to be the single source of truth, keep this union here.
 */
export type ContentTypeId =
  | "templateHubCategory"
  | "templateHubArticle"
  | "templateHubPage"
  | "templateHubUnified"
  | "areaHeading"
  | "navigation"
  | "cards"
  | "genericCard"
  | "genericCta"
  | "accordion"
  | "accordionItem"
  | "footnotes"
  | "footnoteItem"
  | "mediaImage"
  | "mediaVideo"
  | "metadata"
  | "genericHeading"
  | "genericBadge"
  | "microCopy"
  | "microCopyItem"
  | "socialShare";

/**
 * Registry value type.
 * We keep it React component type (function/class component), but you can
 * control props typing later if needed.
 */
export type RegistryComponent = ComponentType<any>;

/**
 * Final registry object type: keys are known content type ids.
 * Use `Partial<>` if you intentionally allow missing registrations.
 */
export type ComponentRegistry = Record<ContentTypeId, RegistryComponent>;

/**
 * If you need to accept "unknown" strings from Contentful (runtime),
 * you can use this helper type.
 */
export type AnyContentTypeId = ContentTypeId | (string & {});
