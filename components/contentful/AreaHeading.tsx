import React from "react";
import {
  AreaHeading as AreaHeadingModel,
  GenericCta as GenericCtaModel,
  GenericHeading as GenericHeadingModel,
} from "@/components/types/models";
import GenericHeading from "./blocks/GenericHeading";
import Description from "./blocks/Description";
import GenericCta from "./blocks/GenericCta";
import convertStyleStringToObject from "@/components/contentful/styles/ConvertStyles";

interface AreaHeadingProps {
  fields: AreaHeadingModel["fields"];
  includes?: any;
}

const AreaHeading: React.FC<AreaHeadingProps> = ({ fields, includes }) => {
  if (!fields) return null;

  const {
    heading,
    description,
    cta = [],
    classes = "",
    inlineStyles = "",
  } = fields;

  // Safely parse inline styles
  let parsedStyles: React.CSSProperties | undefined;
  if (inlineStyles) {
    try {
      parsedStyles = JSON.parse(inlineStyles);
    } catch (error) {
      console.warn("Failed to parse inline styles:", error);
      parsedStyles = undefined;
    }
  }

  return (
    <section
      className={`bg-neutral-primary py-8 px-4 mx-auto max-w-screen-2xl lg:py-16 ${classes}`}
      style={
        parsedStyles ? convertStyleStringToObject(parsedStyles) : undefined
      }
    >
      <div className="py-8 px-4 mx-auto max-w-screen-2xl lg:py-16">
        {<GenericHeading {...(heading as GenericHeadingModel)} />}

        {description && (
          <Description description={description} includes={includes} />
        )}

        {cta?.length > 0 && (
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 md:space-x-4">
            <GenericCta cta={cta} />
          </div>
        )}
      </div>
    </section>
  );
};

export default AreaHeading;
