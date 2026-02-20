import React from "react";
import type { GenericCard as GenericCardModel } from "@/components/types/models";
import GenericHeading from "./blocks/GenericHeading";
import Description from "./blocks/Description";
import MediaImage from "./blocks/MediaImage";
import type {
  GenericHeading as GenericHeadingModel,
  Component as ContentfulComponent,
} from "@/components/types/models";
import GenericCta from "./blocks/GenericCta";

interface FeatureProps {
  card: GenericCardModel; // a single card entry, not CardsModel['fields']
  includes?: any;
}

// type guards (no runtime changes, tiny helpers)
function isEntryWithFields<T extends { fields?: any }>(x: any): x is T {
  return !!x && typeof x === "object" && "fields" in x;
}

const Feature: React.FC<FeatureProps> = ({ card, includes }) => {
  if (!card) return null;

  const resolvedFields = card?.fields ?? {};

  const {
    badge,
    heading,
    description,
    cta = [],
    asset,
    classes = "",
    inlineStyles = "",
  } = resolvedFields;

  const alignment = classes.includes("right") ? "right" : "left";

  // Heading: model says GenericHeading has `.fields`
  const headingFields: GenericHeadingModel["fields"] | null =
    heading && isEntryWithFields<GenericHeadingModel>(heading)
      ? heading.fields
      : heading && isEntryWithFields<ContentfulComponent>(heading)
        ? (heading.fields as GenericHeadingModel["fields"])
        : null;

  return (
    <div className="my-2 p-4 mx-auto max-w-screen-2xl border border-gray-200">
      <div
        className={`columns-2 md:flex ${alignment === "left" ? "flex-row" : "flex-row-reverse"} gap-8 items-center`}
      >
        <div className="gap-4">
          <MediaImage fields={asset?.fields} />
        </div>
        <div className="p-8">
          {headingFields && <GenericHeading fields={headingFields} />}
          {description && (
            <Description description={description} includes={includes} />
          )}
          {cta?.length > 0 && <GenericCta cta={cta} />}
        </div>
      </div>
    </div>
    // <section className="py-8 px-4 mx-auto max-w-screen-2xl">
    //   <div className={`md:flex ${alignment === 'left' ? 'flex-row' : 'flex-row-reverse'}`}>
    //     <GenericCard card={card} alignment={alignment as 'left' | 'right'} />
    //   </div>
    // </section>
  );
};

export default Feature;
