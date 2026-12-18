import React, { useState } from 'react';
import { Product } from '../types/store';
import { FramedArtVisual } from './FramedArtVisual';

interface ProductMediaProps {
  product: Product;
  variantId?: string;
  className?: string;
  imgClassName?: string;
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  product,
  variantId,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (product.visualType === 'framed-art') {
    return <FramedArtVisual variantId={variantId} className={className} />;
  }

  if (!product.image || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#EFEFED] text-[#0B0B0B] p-6 text-center ${className}`}
      >
        <div className="w-10 h-10 border border-black/15 flex items-center justify-center mb-3">
          <div className="w-3 h-3 bg-[#C8102E]" />
        </div>
        <span className="text-sm font-semibold text-[#0B0B0B]">{product.name}</span>
        <span className="text-xs text-[#525252] mt-1 font-mono">{product.sku}</span>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${imgClassName}`}
    />
  );
};
