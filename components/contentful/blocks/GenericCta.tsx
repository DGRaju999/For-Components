import React from "react";
import { GenericCta as GenericCtaModel } from "@/components/types/models";
import styleTokens from "../styles/tokens.json";

interface GenericCtaProps {
  cta?: GenericCtaModel[]; // array per models.ts
}

const GenericCta: React.FC<GenericCtaProps> = ({ cta }) => {
  if (!cta?.length) return null;

  return (
    <>
      {cta.map((ctaItem, index) => {
        if (!ctaItem?.fields) return null;

        const {
          link = "#",
          type = "Button filled",
          openInNewTab = false,
          ariaLabel,
          ecn,
          ehn,
          hn,
          text,
          classes = "",
        } = ctaItem.fields;

        const finalClasses =
          type == "Inline Link"
            ? ""
            : `${type} ${styleTokens.button.base} ${styleTokens.button.color.secondary} ${styleTokens.button.size.md}`;

        return (
          <a
            key={index}
            href={link}
            className={finalClasses}
            target={openInNewTab ? "_blank" : "_self"}
            aria-label={ariaLabel || text}
            data-bi-ecn={ecn || text}
            data-bi-ehn={ehn || text}
            data-bi-hn={hn || text}
            rel={openInNewTab ? "noopener noreferrer" : undefined}
          >
            {text}
          </a>
        );
      })}
    </>
  );
};

export default GenericCta;
