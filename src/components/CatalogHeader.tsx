import React, { useState } from 'react';
import { BookOpen, Filter, Search, X } from 'lucide-react';
import { CatalogCategory } from '../data/catalogData';

interface CatalogHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (catId: string) => void;
  categories: CatalogCategory[];
  totalMatched: number;
  isFiltered: boolean;
  onResetFilters: () => void;
  onOpenToc: () => void;
  onGoHome: () => void;
}

export const CatalogHeader: React.FC<CatalogHeaderProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  totalMatched,
  isFiltered,
  onResetFilters,
  onOpenToc,
  onGoHome,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#231F20]/10">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Katalog Kapağına Dön"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A12229] rounded"
        >
          <img
            src="/assets/catalog/kraftteknik-logo.png"
            alt="KRAFTTEKNİK Ölçüm Cihazları"
            className="h-6 sm:h-7 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zone 2: Live Search & Category Filter */}
        <div className="flex-1 max-w-2xl flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-[#6B6562] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Ürün, marka veya özellik ara (ör. Pt100, 4-20 mA, WERTH)..."
              aria-label="Ürün, marka veya teknik özellik ara"
              className="w-full h-9 sm:h-10 pl-9 pr-8 text-xs sm:text-sm bg-[#F7F4F1] border border-[#231F20]/12 rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:bg-white focus:border-[#A12229] focus:ring-2 focus:ring-[#A12229]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Aramayı temizle"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#6B6562] hover:text-[#A12229] rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Desktop Category Select */}
          <div className="hidden md:block shrink-0 w-52">
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Kategoriye göre filtrele"
              className="w-full h-10 px-3 text-xs font-medium bg-[#F7F4F1] border border-[#231F20]/12 rounded-lg text-[#1C1917] focus:outline-none focus:bg-white focus:border-[#A12229] cursor-pointer transition-colors"
            >
              <option value="all">Tüm Kategoriler (159)</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Category Filter Toggle */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            aria-label="Kategori filtresini aç"
            aria-expanded={mobileFilterOpen}
            className={`md:hidden shrink-0 h-9 w-9 flex items-center justify-center rounded-lg border transition-colors ${
              selectedCategory !== 'all' || mobileFilterOpen
                ? 'bg-[#A12229] text-white border-[#A12229]'
                : 'bg-[#F7F4F1] text-[#231F20] border-[#231F20]/12'
            }`}
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* Zone 3: Single Primary Navigation Action (İçindekiler + Reset if filtered) */}
        <div className="flex items-center gap-2 shrink-0">
          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="hidden lg:inline-flex items-center gap-1.5 h-10 px-3 text-xs font-semibold text-[#A12229] bg-[#F5EAE9] hover:bg-[#ebd8d6] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>Filtreyi Temizle ({totalMatched})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenToc}
            className="h-9 sm:h-10 px-3 sm:px-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-[#231F20] hover:bg-[#A12229] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">İçindekiler</span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Category Filter Drawer */}
      {mobileFilterOpen && (
        <div className="md:hidden border-t border-[#231F20]/10 bg-[#FAF8F6] px-3 py-2.5 flex items-center gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => {
              onCategoryChange(e.target.value);
              setMobileFilterOpen(false);
            }}
            aria-label="Kategori seçin"
            className="flex-1 h-10 px-3 text-xs font-medium bg-white border border-[#231F20]/15 rounded-lg text-[#1C1917]"
          >
            <option value="all">Tüm Kategoriler (159 Ürün)</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} (S.{cat.startPage})
              </option>
            ))}
          </select>
          {isFiltered && (
            <button
              type="button"
              onClick={() => {
                onResetFilters();
                setMobileFilterOpen(false);
              }}
              className="h-10 px-3 text-xs font-semibold text-[#A12229] bg-[#F5EAE9] rounded-lg whitespace-nowrap shrink-0"
            >
              Sıfırla
            </button>
          )}
        </div>
      )}
    </header>
  );
};
