import React from "react";
import { RichTextDocument, RichTextNode } from "@/components/types/models";
import RichTextRenderer from "../RichTextRenderer";

interface DescriptionProps {
  description?: RichTextDocument | any;
  classes?: string;
  id?: string;
  includes?: any;
}

const Description: React.FC<DescriptionProps> = ({
  description,
  classes = "",
  id,
  includes = {},
}) => {
  if (!description) return null;

  return (
    <div id={id} className={`prose max-w-none ${classes}`}>
      {description.content.map((node: RichTextNode, idx: number) => (
        <RichTextRenderer key={idx} document={node} includes={includes} />
      ))}
    </div>
  );
};

export default Description;
