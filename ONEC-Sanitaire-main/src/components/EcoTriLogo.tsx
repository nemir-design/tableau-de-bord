import React from 'react';
import { ECSSLogo } from './ECSSLogo';

interface EcoTriLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hideText?: boolean;
}

export default function EcoTriLogo({ className = '', size = 'md', hideText = false }: EcoTriLogoProps) {
  return (
    <ECSSLogo
      className={className}
      size={size}
      showSubtitle={!hideText}
      subtitleText="Surveillance Sanitaire"
      variant="white-card"
    />
  );
}

