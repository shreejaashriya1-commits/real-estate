"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { getRegistryImage, toBase64, shimmerObj } from "@/data/image-registry";

interface LuxuryImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackType?: "property" | "agent" | "destination" | "insight" | "hero";
  fallbackSeed?: string | number;
}

export function LuxuryImage({ 
  src, 
  fallbackType = "property", 
  fallbackSeed,
  alt,
  ...props 
}: LuxuryImageProps) {
  const [error, setError] = useState(false);

  // If no src is provided, immediately use fallback
  const finalSrc = (!src || error) 
    ? getRegistryImage(fallbackType, fallbackSeed || alt) 
    : (src.startsWith('http') ? src : `https://dicvudufenegbymhzaaw.supabase.co/storage/v1/object/public/properties/${src}`);

  return (
    <Image
      src={finalSrc}
      alt={alt || "Luxury Estate"}
      onError={() => setError(true)}
      placeholder="blur"
      blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmerObj(800, 600))}`}
      {...props}
    />
  );
}
