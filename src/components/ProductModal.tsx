import React, { useEffect } from 'react';
import { BookOpen, Phone, X } from 'lucide-react';
import { ProductItem } from '../data/catalogData';
import { Language, UI_TEXT } from '../data/translations';

interface ProductModalProps {
  lang: Language;
  product: ProductItem | null;
  onClose: () => void;
  onJumpToPage?: (page: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  lang,
  product,
  onClose,
  onJumpToPage,
}) => {
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141212]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl border border-[#231F20]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Crimson Strip */}
        <div className="bg-[#A12229] text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium text-white/80 tracking-wide">
              {product.categoryName} · {t.pageWord} {product.page}
            </div>
            <h2 id="product-modal-title" className="text-base sm:text-lg font-bold leading-snug truncate">
              {product.brand} — {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-5 gap-6 items-center">
          <div className="sm:col-span-2 bg-white border border-[#E5DFDC] rounded-lg p-4 flex items-center justify-center h-56 sm:h-64">
            <img
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="sm:col-span-3 flex flex-col gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A12229]">
                {t.technicalSpecs}
              </div>
              <dl className="mt-2.5 divide-y divide-[#ECE6E3] border-y border-[#ECE6E3]">
                {product.specs.map((spec, idx) => {
                  const colonIdx = spec.indexOf(':');
                  const label = colonIdx > 0 ? spec.slice(0, colonIdx) : t.featureLabel(idx + 1);
                  const value = colonIdx > 0 ? spec.slice(colonIdx + 1).trim() : spec;
                  return (
                    <div key={idx} className="py-2.5 flex flex-col gap-0.5 text-sm">
                      <dt className="text-xs font-semibold text-[#6B6562]">{label}</dt>
                      <dd className="text-[#1C1917] font-medium leading-snug">{value}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {onJumpToPage && (
                <button
                  type="button"
                  onClick={() => {
                    onJumpToPage(product.page);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#231F20] hover:bg-[#A12229] rounded-lg transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t.goToPageInCatalog(product.page)}</span>
                </button>
              )}
              <a
                href="tel:+903123854808"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#A12229] bg-[#F5EAE9] hover:bg-[#ead8d6] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{t.quoteAndInfo}: {t.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
