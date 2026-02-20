import React from 'react';
import { GenericBadge as GenericBadgeModel } from '@/components/types/models';

interface GenericBadgeProps extends GenericBadgeModel {}

const GenericBadge: React.FC<GenericBadgeProps> = ({
  text = '',
  classes = '',
  inlineStyles = '',
}) => {
  if (!text) return null;

  return (
    <span
      className={`inline-flex items-center bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm ${classes}`}
      style={inlineStyles ? { ...JSON.parse(inlineStyles) } : undefined}
    >
      {text}
    </span>
  );
};

export default GenericBadge;
