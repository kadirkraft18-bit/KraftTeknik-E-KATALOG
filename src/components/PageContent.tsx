import React from 'react';
import { ArrowRight, Award, Globe, MapPin, Phone, RotateCcw } from 'lucide-react';
import { ProductItem } from '../data/catalogData';
import {
  getAboutParagraphs,
  getCategories,
  getOffices,
  getPageTitles,
  getProducts,
} from '../data/localizedCatalog';
import { Language, UI_TEXT } from '../data/translations';
import { ProductCard } from './ProductCard';

export type PageDescriptor =
  | { kind: 'standard'; pageNumber: number }
  | {
      kind: 'filtered';
      pageIndex: number;
      totalPages: number;
      items: ProductItem[];
      filterLabel: string;
      totalMatched: number;
    }
  | { kind: 'empty'; filterLabel: string };

interface PageContentProps {
  descriptor: PageDescriptor;
  lang: Language;
  side?: 'left' | 'right' | 'single';
  onJumpToPage: (page: number) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenNextCover?: () => void;
  onResetFilters?: () => void;
  onJumpFromFilterToPage?: (page: number) => void;
}

export const PageContent: React.FC<PageContentProps> = ({
  descriptor,
  lang,
  side = 'single',
  onJumpToPage,
  onSelectProduct,
  onOpenNextCover,
  onResetFilters,
  onJumpFromFilterToPage,
}) => {
  const t = UI_TEXT[lang];
  const spineOverlay =
    side === 'left'
      ? 'page-spine-left'
      : side === 'right'
        ? 'page-spine-right'
        : '';

  if (descriptor.kind === 'empty') {
    return (
      <div className={`relative h-full w-full bg-white flex flex-col items-center justify-center p-8 text-center ${spineOverlay}`}>
        <div className="max-w-md space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#F5EAE9] text-[#A12229] flex items-center justify-center mx-auto font-display font-bold text-lg">
            0
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#1C1917]">
            {t.noResultsTitle}
          </h2>
          <p className="text-sm text-[#6B6562] leading-relaxed">
            {t.noResultsBody(descriptor.filterLabel)}
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#A12229] hover:bg-[#7E171D] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.backToFullCatalog}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (descriptor.kind === 'filtered') {
    const { pageIndex, totalPages, items, filterLabel, totalMatched } = descriptor;
    const productCountLabel = totalMatched === 1 ? t.productWord : t.productsWord;
    return (
      <div className={`relative h-full w-full bg-[#FCFAF8] flex flex-col ${spineOverlay}`}>
        <div className="px-4 sm:px-6 pt-4 pb-2.5 shrink-0">
          <div className="bg-[#141212] text-white rounded-md px-4 py-2 flex items-center justify-between gap-3">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
              {filterLabel}
            </h2>
            <span className="font-mono text-[11px] text-white/80 whitespace-nowrap shrink-0 tabular-nums">
              {totalMatched} {productCountLabel} · {t.pageWord} {pageIndex}/{totalPages}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto catalog-scroll px-4 sm:px-6 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3">
            {items.map((prod) => (
              <ProductCard
                key={prod.id}
                product={{ ...prod, layoutSpan: 'normal' }}
                lang={lang}
                onSelect={onSelectProduct}
                showPageBadge
                onJumpToPage={onJumpFromFilterToPage}
                compact
              />
            ))}
          </div>
        </div>

        <div className="px-4 sm:px-6 py-2.5 border-t border-[#E6E0DC] flex items-center justify-between text-xs text-[#6B6562] shrink-0 bg-white">
          <img
            src="/assets/catalog/kraftteknik-logo.png"
            alt="KRAFTTEKNİK"
            className="h-4 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-semibold text-[#A12229] hover:underline cursor-pointer"
            >
              {t.backToFullCatalog}
            </button>
          )}
        </div>
      </div>
    );
  }

  const pageNumber = descriptor.pageNumber;

  const categories = getCategories(lang);
  const aboutParagraphs = getAboutParagraphs(lang);
  const offices = getOffices(lang);
  const pageTitles = getPageTitles(lang);
  const products = getProducts(lang);

  // ===================== SAYFA 1: KAPAK =====================
  if (pageNumber === 1) {
    return (
      <div className="relative h-full w-full bg-white flex flex-col justify-between overflow-hidden">
        {/* Top Crimson Architectural Frame with Instrument Collage */}
        <div className="relative flex-1 bg-[#A12229] p-3 sm:p-4 flex flex-col justify-between overflow-hidden">
          <div
            className="relative flex-1 bg-white rounded-xl overflow-hidden shadow-inner border border-white/20 flex items-center justify-center"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 93% 100%, 0% 100%)',
            }}
          >
            <img
              src="/assets/catalog/cover-collage.jpg"
              alt={t.coverImageAlt}
              className="w-full h-full object-contain bg-white p-1"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-white/90 text-[11px] font-medium px-1">
            <span>{t.coverTagline}</span>
            <span className="font-mono tabular-nums">{t.coverPageCount}</span>
          </div>
        </div>

        {/* Bottom Corporate Brand Footer */}
        <div className="bg-white px-5 sm:px-7 py-4 sm:py-5 border-t border-[#ECE6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <img
              src="/assets/catalog/kraftteknik-logo.png"
              alt={t.logoAlt}
              className="h-8 sm:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="text-xs text-[#6B6562] mt-1.5">
              {t.coverSubtitle}
            </p>
          </div>
          {onOpenNextCover && (
            <button
              type="button"
              onClick={onOpenNextCover}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#A12229] hover:bg-[#7E171D] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.openCatalog}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // ===================== SAYFA 2: KATEGORİLER =====================
  if (pageNumber === 2) {
    return (
      <div className={`relative h-full w-full bg-white flex flex-col justify-between py-5 sm:py-7 overflow-y-auto catalog-scroll ${spineOverlay}`}>
        <div>
          <div className="px-6 sm:px-10 mb-4">
            <img
              src="/assets/catalog/kraftteknik-logo.png"
              alt="KRAFTTEKNİK"
              className="h-7 sm:h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Left-anchored Crimson Ribbon */}
          <div className="bg-[#A12229] text-white px-6 sm:px-10 py-2 w-[78%] sm:w-[62%] font-display font-bold tracking-wider text-sm sm:text-base uppercase">
            {t.categoriesHeading}
          </div>

          {/* Interactive 12-Category Table */}
          <div className="px-6 sm:px-10 mt-5">
            <div className="border-y border-[#E6E0DC] divide-y divide-[#EFEAE7]">
              {categories.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onJumpToPage(cat.startPage)}
                  className={`w-full px-3.5 py-2 flex items-center justify-between text-left transition-colors group cursor-pointer ${
                    idx % 2 === 0
                      ? 'bg-[#F5EAE9]/75 hover:bg-[#ebd8d6]'
                      : 'bg-white hover:bg-[#F5EAE9]/50'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-medium text-[#032D42] group-hover:text-[#A12229] transition-colors">
                    {cat.name}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#1C1917] tabular-nums group-hover:text-[#A12229]">
                    {cat.startPage}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#6B6562] mt-3">
              {t.categoriesHint}
            </p>
          </div>
        </div>

        <div className="px-6 sm:px-10 pt-4 flex items-center justify-between text-xs text-[#6B6562]">
          <span>{t.tableOfContents}</span>
          <span className="font-mono font-semibold tabular-nums">2</span>
        </div>
      </div>
    );
  }

  // ===================== SAYFA 3: HAKKIMIZDA =====================
  if (pageNumber === 3) {
    return (
      <div className={`relative h-full w-full bg-white flex flex-col justify-between p-6 sm:p-9 overflow-y-auto catalog-scroll ${spineOverlay}`}>
        <div className="max-w-[65ch] mx-auto w-full space-y-4">
          <div className="border-b border-[#E6E0DC] pb-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#A12229]">
              {t.corporateProfile}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#032D42] mt-1">
              {t.aboutUs}
            </h2>
          </div>

          <div className="space-y-3 text-xs sm:text-[13px] leading-[1.65] text-[#292524]">
            {aboutParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Quantitative Highlights */}
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="bg-[#FAF8F6] border border-[#E6E0DC] rounded-lg p-2.5 text-center">
              <div className="font-mono text-lg sm:text-xl font-bold text-[#A12229] tabular-nums">
                37+
              </div>
              <div className="text-[11px] text-[#6B6562] font-medium">{t.statYears}</div>
            </div>
            <div className="bg-[#FAF8F6] border border-[#E6E0DC] rounded-lg p-2.5 text-center">
              <div className="font-mono text-lg sm:text-xl font-bold text-[#032D42] tabular-nums">
                50+
              </div>
              <div className="text-[11px] text-[#6B6562] font-medium">{t.statStations}</div>
            </div>
            <div className="bg-[#FAF8F6] border border-[#E6E0DC] rounded-lg p-2.5 text-center">
              <div className="font-mono text-lg sm:text-xl font-bold text-[#1C1917] tabular-nums">
                159
              </div>
              <div className="text-[11px] text-[#6B6562] font-medium">{t.statProducts}</div>
            </div>
          </div>
        </div>

        {/* Bottom Websites matching PDF Page 3 */}
        <div className="max-w-[65ch] mx-auto w-full pt-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://www.kraftteknik.com"
              target="_blank"
              rel="noreferrer"
              className="bg-[#231F20] hover:bg-[#141212] text-white text-center py-2 px-3 rounded text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">www.kraftteknik.com</span>
            </a>
            <a
              href="https://www.euroblast.com.tr"
              target="_blank"
              rel="noreferrer"
              className="bg-[#A12229] hover:bg-[#7E171D] text-white text-center py-2 px-3 rounded text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">www.euroblast.com.tr</span>
            </a>
          </div>
          <div className="flex items-center justify-between text-xs text-[#6B6562]">
            <span>{t.corporateIntro}</span>
            <span className="font-mono font-semibold tabular-nums">3</span>
          </div>
        </div>
      </div>
    );
  }

  // ===================== SAYFA 23: GURURLUYUZ (REFERANS PROJELER) =====================
  if (pageNumber === 23) {
    return (
      <div className={`relative h-full w-full bg-white flex flex-col justify-between p-4 sm:p-6 overflow-y-auto catalog-scroll ${spineOverlay}`}>
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141212]">
              {t.proudHeading}
            </h2>
            <p className="text-xs text-[#6B6562] mt-0.5">
              {t.proudSubtitle}
            </p>
          </div>

          {/* Proje 1: TDS Türkmenbaşı */}
          <div className="bg-[#EDE6DE] border border-[#DDD3C8] rounded-xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-[#A12229] uppercase leading-snug">
                {t.project1Title}
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#1C1917] tabular-nums">
                {t.project1Opening}
              </span>
            </div>
            <div className="rounded-lg overflow-hidden border border-[#231F20]/10 bg-white">
              <img
                src="/assets/catalog/ref-tds-lab.jpg"
                alt={t.project1Alt}
                className="w-full h-44 sm:h-52 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Proje 2: Yangına Dayanım Laboratuvarı */}
          <div className="bg-[#EDE6DE] border border-[#DDD3C8] rounded-xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-[#A12229] uppercase leading-snug">
                {t.project2Title}
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#1C1917] tabular-nums">
                {t.project2Opening}
              </span>
            </div>
            <div className="rounded-lg overflow-hidden border border-[#231F20]/10 bg-white">
              <img
                src="/assets/catalog/ref-fire-lab.jpg"
                alt={t.project2Alt}
                className="w-full h-40 sm:h-48 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="pt-3 flex items-center justify-between text-xs text-[#6B6562]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917]">
            <Award className="w-3.5 h-3.5 text-[#A12229]" />
            <span>{t.turnkeyLabsFooter}</span>
          </span>
          <span className="font-mono font-semibold tabular-nums">23</span>
        </div>
      </div>
    );
  }

  // ===================== SAYFA 24: ARKA KAPAK (İLETİŞİM) =====================
  if (pageNumber === 24) {
    return (
      <div className="relative h-full w-full bg-[#A12229] text-white flex flex-col justify-between p-5 sm:p-7 overflow-y-auto catalog-scroll">
        <div className="space-y-5">
          {offices.map((office, idx) => (
            <div key={idx} className="space-y-2.5">
              {idx > 0 && <hr className="border-white/25 my-3" />}
              <div>
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight leading-tight">
                  {office.company}
                </h2>
              </div>

              <div className="rounded-lg overflow-hidden border border-white/20 bg-black/20">
                <img
                  src={office.image}
                  alt={office.company}
                  className="w-full h-32 sm:h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1.5 text-[11px] sm:text-xs leading-relaxed">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/80" />
                  <div>
                    <span className="font-bold">{office.primaryTitle}:</span>{' '}
                    <span className="text-white/90">{office.primaryAddress}</span>{' '}
                    <a
                      href={`tel:${office.primaryTelHref}`}
                      className="font-mono font-semibold underline decoration-white/50 hover:decoration-white ml-1 whitespace-nowrap"
                    >
                      {t.telPrefix}: {office.primaryTel}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <Phone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/80" />
                  <div>
                    <span className="font-bold">{office.secondaryTitle}:</span>{' '}
                    <span className="text-white/90">{office.secondaryAddress}</span>{' '}
                    <a
                      href={`tel:${office.secondaryTelHref}`}
                      className="font-mono font-semibold underline decoration-white/50 hover:decoration-white ml-1 whitespace-nowrap"
                    >
                      {t.telPrefix}: {office.secondaryTel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 mt-2 border-t border-white/20 flex items-center justify-between text-xs text-white/85">
          <span>www.kraftteknik.com · www.euroblast.com.tr</span>
          <span className="font-mono font-semibold tabular-nums">24</span>
        </div>
      </div>
    );
  }

  // ===================== SAYFA 4–22: ÜRÜN SAYFALARI =====================
  const pageProducts = products.filter((p) => p.page === pageNumber);
  const title = pageTitles[pageNumber] || (lang === 'en' ? 'PRODUCT CATALOG' : 'ÜRÜN KATALOĞU');
  const isEvenPage = pageNumber % 2 === 0;

  return (
    <div className={`relative h-full w-full bg-[#FCFAF8] flex flex-col ${spineOverlay}`}>
      {/* Signature Dark Charcoal Category Header Bar */}
      <div className="px-4 sm:px-5 pt-3.5 pb-2 shrink-0">
        <div className="bg-[#141212] text-white rounded-md py-1.5 px-4 text-center">
          <h2 className="text-xs sm:text-sm font-extrabold tracking-wider uppercase">
            {title}
          </h2>
        </div>
        {pageNumber === 7 && (
          <div className="text-center mt-1.5">
            <div className="text-[11px] font-mono font-semibold text-[#A12229]">
              {t.werthSeriesLabel}
            </div>
            <div className="text-xs font-bold text-[#1C1917]">
              {t.werthCalibratorsHeading}
            </div>
          </div>
        )}
      </div>

      {/* Product Grid Body */}
      <div className="flex-1 overflow-y-auto catalog-scroll px-4 sm:px-5 py-1.5">
        {pageNumber === 14 ? (
          // Special Authentic Layout for Page 14 (Meteorological Architecture + Modules)
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="flex flex-col gap-2.5">
                {pageProducts.slice(0, 2).map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    lang={lang}
                    onSelect={onSelectProduct}
                    compact
                  />
                ))}
              </div>
              <div className="sm:col-span-2 flex items-stretch">
                {pageProducts[2] && (
                  <ProductCard
                    product={{ ...pageProducts[2], layoutSpan: 'normal' }}
                    lang={lang}
                    onSelect={onSelectProduct}
                    fillHeight
                  />
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {pageProducts.slice(3).map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  lang={lang}
                  onSelect={onSelectProduct}
                  compact
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 ${
              pageNumber === 10 ? 'auto-rows-min' : ''
            }`}
          >
            {pageProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                lang={lang}
                onSelect={onSelectProduct}
                compact={pageNumber === 10}
              />
            ))}
          </div>
        )}
      </div>

      {/* Authentic Alternating Kraftteknik Page Footer */}
      <div
        className={`px-4 sm:px-5 py-2 border-t border-[#E6E0DC] bg-white flex items-center justify-between text-xs text-[#231F20] shrink-0 ${
          isEvenPage ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        <img
          src="/assets/catalog/kraftteknik-logo.png"
          alt="KRAFTTEKNİK"
          className="h-4 sm:h-[18px] w-auto object-contain"
          referrerPolicy="no-referrer"
        />
        <span className="font-mono text-xs font-semibold tabular-nums text-[#1C1917]">
          {pageNumber}
        </span>
      </div>
    </div>
  );
};
