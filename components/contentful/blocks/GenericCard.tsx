import React from "react";
import Image from "next/image";
import type {
  GenericCard as GenericCardModel,
  GenericBadge as GenericBadgeModel,
  GenericHeading as GenericHeadingModel,
  Component as ContentfulComponent,
} from "@/components/types/models";

import GenericBadge from "./GenericBadge";
import GenericHeading from "./GenericHeading";
import Description from "./Description";
import GenericCta from "./GenericCta";
import convertStyleStringToObject from "@/components/contentful/styles/ConvertStyles";
import MediaImage from "./MediaImage";

interface GenericCardProps {
  fields?: GenericCardModel["fields"];
  card?: GenericCardModel;
  alignment?: "left" | "center" | "right";
  includes?: any;
}

// type guards (no runtime changes, tiny helpers)
function isEntryWithFields<T extends { fields?: any }>(x: any): x is T {
  return !!x && typeof x === "object" && "fields" in x;
}

const GenericCard: React.FC<GenericCardProps> = ({
  fields,
  card,
  alignment = "left",
  includes = {},
}) => {
  if (!card?.fields && !fields) return null;

  const resolvedFields = card?.fields ?? fields!;

  const {
    badge,
    heading,
    description,
    cta = [],
    asset,
    classes = "",
    inlineStyles = "",
  } = resolvedFields;

  const getImageUrl = (): {
    url: string;
    width: number;
    height: number;
  } | null => {
    if (!asset) return null;

    const assetFields = (asset as any)?.fields;
    if (!assetFields) return null;

    const images = assetFields.images;

    if (images?.[0]?.fields?.file?.url) {
      return {
        url: images[0].fields.file.url,
        width: images[0].fields.file.details?.image?.width || 500,
        height: images[0].fields.file.details?.image?.height || 300,
      };
    }

    return null;
  };

  const image = getImageUrl();
  const altText = (asset as any)?.fields?.altText || "Card image";

  // Badge: either plain GenericBadgeModel OR a generic Component entry
  const badgeProps: GenericBadgeModel | null =
    badge && !isEntryWithFields<ContentfulComponent>(badge)
      ? (badge as GenericBadgeModel)
      : badge && isEntryWithFields<ContentfulComponent>(badge)
        ? (badge.fields as GenericBadgeModel) // if stored as entry fields
        : null;

  // Heading: model says GenericHeading has `.fields`
  const headingFields: GenericHeadingModel["fields"] | null =
    heading && isEntryWithFields<GenericHeadingModel>(heading)
      ? heading.fields
      : heading && isEntryWithFields<ContentfulComponent>(heading)
        ? (heading.fields as GenericHeadingModel["fields"])
        : null;

  return (
    <div
      className={`col ${classes}`}
      style={
        inlineStyles ? convertStyleStringToObject(inlineStyles) : undefined
      }
    >
      {image && (
        <div>
          <MediaImage fields={asset?.fields} />
        </div>
      )}
      <div
        className={`p-6 ${
          alignment === "right"
            ? "text-right"
            : alignment === "center"
              ? "text-center"
              : "text-left"
        }`}
      >
        {badgeProps && <GenericBadge {...badgeProps} />}

        {headingFields && <GenericHeading fields={headingFields} />}

        {description && <Description description={description} includes={includes} />}

        {cta?.length > 0 && <GenericCta cta={cta} />}
      </div>
    </div>
  );
};

export default GenericCard;
