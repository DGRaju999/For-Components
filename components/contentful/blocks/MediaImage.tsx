import React from "react";
import Image from "next/image";
import { MediaImage as MediaImageModel } from "@/components/types/models";

interface MediaImageProps {
  fields: MediaImageModel["fields"];
}

const MediaImage: React.FC<MediaImageProps> = ({ fields }) => {
  if (!fields) return null;

  const {
    images = [],
    altText = "",
    caption = "",
    classes = "",
    inlineStyles = "",
  } = fields;

  const image = images[0];

  if (!image?.fields?.file?.url) return null;
  const imageUrl = image.fields.file.url;
  const finalImageUrl = imageUrl.startsWith("//")
    ? `https:${imageUrl}`
    : imageUrl;
  const imageWidth = image.fields?.file?.details?.image?.width || 1200;
  const imageHeight = image.fields?.file?.details?.image?.height || 600;

  return (
    <figure
      className={`m-0 ${classes}`}
      style={inlineStyles ? JSON.parse(inlineStyles) : { margin: 0 }}
    >
      <Image
        src={finalImageUrl}
        alt={altText || "Image"}
        width={imageWidth}
        height={imageHeight}
        loading="lazy"
        className="w-full h-auto"
      />
      {caption && (
        <figcaption className="text-lg text-gray-600 mt-0">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default MediaImage;
