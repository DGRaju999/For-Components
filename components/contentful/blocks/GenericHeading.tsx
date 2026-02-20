import React from "react";
import type { GenericHeading as GenericHeadingModel } from "@/components/types/models";
import styleTokens from "../styles/tokens.json";

type GenericHeadingProps = Pick<GenericHeadingModel, "fields">;

const GenericHeading: React.FC<GenericHeadingProps> = ({ fields }) => {
  const {
    tag = "H2",
    text = "",
    classes = "",
    inlineStyles = "",
    id,
  } = fields;

  if (!text) return null;

  const validTags = ["h1", "h2", "h3", "h4"] as const;
  const normalizedTag = tag?.toLowerCase() || "h2";
  const headingTag = validTags.includes(normalizedTag as any) ? normalizedTag : "h2";

  const headingClasses = `${headingTag} ${classes || ""} ${styleTokens.text.heading.h2} block mt-1`;

  return React.createElement(
    headingTag,
    {
      id,
      className: headingClasses,
      style: inlineStyles ? JSON.parse(inlineStyles) : undefined,
    },
    text
  );
};

export default GenericHeading;