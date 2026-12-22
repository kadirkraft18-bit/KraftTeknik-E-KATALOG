import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { ProductItem } from '../data/catalogData';
import { Language, UI_TEXT } from '../data/translations';

interface ProductCardProps {
  lang: Language;
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
  showPageBadge?: boolean;
  onJumpToPage?: (page: number) => void;
  compact?: boolean;
  fillHeight?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  lang,
  product,
  onSelect,
  showPageBadge = false,
  onJumpToPage,
  compact = false,
  fillHeight = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const t = UI_TEXT[lang];

  const isFull = product.layoutSpan === 'full';
  const isWide = product.layoutSpan === 'wide-2';

  return (
    <article
      className={`group relative flex flex-col bg-white border border-[#DED8D4] hover:border-[#A12229]/65 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        fillHeight ? 'h-full w-full' : ''
      } ${isFull ? 'col-span-full' : isWide ? 'sm:col-span-2' : ''}`}
    >
      {/* Product Visual Frame */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={t.openProductDetailsAria(product.brand, product.name)}
        className={`relative w-full bg-white flex items-center justify-center p-2.5 sm:p-3 overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#A12229] cursor-pointer ${
          fillHeight
            ? 'flex-1 min-h-[340px] sm:min-h-[260px]'
            : isFull
              ? 'h-36 sm:h-44 lg:h-40'
              : compact
                ? 'h-24 sm:h-28'
                : 'h-28 sm:h-32 lg:h-[116px]'
        }`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`${
              fillHeight
                ? 'max-h-[340px] sm:max-h-none sm:absolute sm:inset-2.5 sm:w-[calc(100%-1.25rem)] sm:h-[calc(100%-1.25rem)]'
                : 'max-h-full max-w-full'
            } object-contain transition-transform duration-200 group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F7F4F1] text-[#6B6562] text-xs px-2 text-center rounded">
            <span className="font-semibold text-[#231F20]">{product.brand}</span>
            <span className="truncate max-w-full mt-0.5">{product.name}</span>
          </div>
        )}

        <span
          className="absolute top-1.5 right-1.5 w-6 h-6 rounded bg-white/90 border border-[#231F20]/10 text-[#6B6562] group-hover:text-[#A12229] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          aria-hidden="true"
        >
          <Maximize2 className="w-3 h-3" />
        </span>
      </button>

      {/* Kraftteknik Crimson Title Strip */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="w-full shrink-0 bg-[#A12229] group-hover:bg-[#8E1B22] text-white px-2.5 py-1.5 text-center transition-colors cursor-pointer"
      >
        <div className="text-[10px] font-semibold tracking-wider uppercase text-white/85 leading-tight truncate">
          {product.brand}
        </div>
        <h3 className="text-[11px] sm:text-xs font-bold leading-tight text-white line-clamp-2 mt-0.5">
          {product.name}
        </h3>
      </button>

      {/* 2-3 Lines of Technical Information */}
      <div
        className={`${
          fillHeight ? 'shrink-0' : 'flex-1'
        } bg-[#FAF8F6] px-2.5 py-2 border-t border-[#E6E0DC] flex flex-col justify-between gap-1.5`}
      >
        <ul className="space-y-0.5 text-[10.5px] sm:text-[11px] leading-[1.35] text-[#3B3633]">
          {product.specs.map((line, idx) => {
            const colonIdx = line.indexOf(':');
            return (
              <li key={idx} className="line-clamp-1" title={line}>
                {colonIdx > 0 ? (
                  <>
                    <span className="font-semibold text-[#1C1917]">
                      {line.slice(0, colonIdx + 1)}
                    </span>
                    <span>{line.slice(colonIdx + 1)}</span>
                  </>
                ) : (
                  line
                )}
              </li>
            );
          })}
        </ul>

        {showPageBadge && (
          <div className="pt-1 border-t border-[#E6E0DC] flex items-center justify-between text-[10px] text-[#6B6562]">
            <span className="truncate">{product.categoryName}</span>
            {onJumpToPage ? (
              <button
                type="button"
                onClick={() => onJumpToPage(product.page)}
                className="font-mono font-semibold text-[#A12229] hover:underline whitespace-nowrap shrink-0 ml-2 cursor-pointer"
              >
                {t.pageWord} {product.page} →
              </button>
            ) : (
              <span className="font-mono tabular-nums whitespace-nowrap shrink-0 ml-2">
                {t.pageShort}{product.page}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
