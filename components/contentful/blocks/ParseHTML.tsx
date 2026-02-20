import React from 'react';

interface ParseHTMLProps {
  content?: string;
}

const ParseHTML: React.FC<ParseHTMLProps> = ({ content }) => {
  if (!content) return null;

  return (
    <span 
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: content }} 
    />
  );
};

export default ParseHTML;
