"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { MediaVideo as MediaVideoModel, MediaImage as MediaImageModel } from '@/components/types/models';

interface MediaVideoProps {
  fields: MediaVideoModel['fields'];
}

const MediaVideo: React.FC<MediaVideoProps> = ({ fields }) => {
  const [showTranscript, setShowTranscript] = useState(false);

  if (!fields) return null;

  const {
    videos = [],
    posterImage,
    title = '',
    description = '',
    duration = '',
    transcript = '',
    isAutoPlay = false,
    classes = '',
    inlineStyles = '',
  } = fields;

  const video = videos[0];

  if (!video?.url) return null;

  const getPosterUrl = (): { url: string; width: number; height: number } | null => {
    if (!posterImage) return null;

    const posterFields = (posterImage as MediaImageModel).fields || posterImage;
    const images = posterFields?.images;

    if (images?.[0]?.url) {
      return {
        url: images[0].url,
        width: images[0].details?.image?.width || 1200,
        height: images[0].details?.image?.height || 600,
      };
    }

    return null;
  };

  const poster = getPosterUrl();

  return (
    <figure
      className={`w-full ${classes}`}
      style={inlineStyles ? JSON.parse(inlineStyles) : undefined}
    >
      <div className="relative bg-black rounded-lg overflow-hidden">
        <video
          width="100%"
          height="auto"
          controls
          autoPlay={isAutoPlay}
          poster={poster?.url}
          className="w-full h-auto"
        >
          <source src={video.url} type={video.mimeType || 'video/mp4'} />
          Your browser does not support the video tag.
        </video>
      </div>

      {(title || description) && (
        <div className="mt-4">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          {description && <p className="text-gray-700 mb-2">{description}</p>}
          {duration && <p className="text-sm text-gray-500">Duration: {duration}</p>}
        </div>
      )}

      {transcript && (
        <div className="mt-4">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
          </button>

          {showTranscript && (
            <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{transcript}</p>
            </div>
          )}
        </div>
      )}
    </figure>
  );
};

export default MediaVideo;
