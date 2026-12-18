"use client";

import React, { useState } from "react";

interface BrandImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackNode?: React.ReactNode;
}

export function BrandImage({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  className = "",
  fallbackNode,
}: BrandImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallbackNode ?? null}</>;
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

