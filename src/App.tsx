import { useEffect, useMemo, useState } from 'react';
import { CatalogHeader } from './components/CatalogHeader';
import { FlipBook } from './components/FlipBook';
import { PageDescriptor } from './components/PageContent';
import { ProductModal } from './components/ProductModal';
import { TocDrawer } from './components/TocDrawer';
import { PRODUCTS, ProductItem } from './data/catalogData';
import { getCategories, getProducts } from './data/localizedCatalog';
import { Language, UI_TEXT } from './data/translations';

const TOTAL_BROCHURE_PAGES = 24;
const FILTERED_ITEMS_PER_PAGE = 6;
const LANG_STORAGE_KEY = 'kraftteknik-lang';

function readInitialLanguage(): Language {
  try {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'tr') return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'tr';
}

function normalizeSearch(str: string): string {
  return str
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

export default function App() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);
  const [filteredPageIdx, setFilteredPageIdx] = useState<number>(0);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);

  const t = UI_TEXT[lang];

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  const categories = useMemo(() => getCategories(lang), [lang]);
  const localizedProducts = useMemo(() => getProducts(lang), [lang]);

  const originalById = useMemo(() => {
    const map = new Map<string, ProductItem>();
    for (const p of PRODUCTS) {
      map.set(p.id, p);
    }
    return map;
  }, []);

  const selectedProduct = useMemo(
    () =>
      selectedProductId
        ? localizedProducts.find((p) => p.id === selectedProductId) ?? null
        : null,
    [localizedProducts, selectedProductId]
  );

  const trimmedQuery = searchQuery.trim();
  const isFiltered = trimmedQuery.length > 0 || selectedCategory !== 'all';

  const matchedProducts = useMemo(() => {
    if (!isFiltered) return localizedProducts;
    const nq = normalizeSearch(trimmedQuery);
    return localizedProducts.filter((prod) => {
      if (selectedCategory !== 'all' && prod.categoryId !== selectedCategory) {
        return false;
      }
      if (!nq) return true;
      const orig = originalById.get(prod.id);
      const haystack = normalizeSearch(
        `${prod.brand} ${prod.name} ${prod.categoryName} ${prod.specs.join(' ')} ${
          orig ? `${orig.name} ${orig.categoryName} ${orig.specs.join(' ')}` : ''
        }`
      );
      return haystack.includes(nq);
    });
  }, [isFiltered, localizedProducts, trimmedQuery, selectedCategory, originalById]);

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.id === selectedCategory),
    [categories, selectedCategory]
  );

  const pages: PageDescriptor[] = useMemo(() => {
    if (!isFiltered) {
      return Array.from({ length: TOTAL_BROCHURE_PAGES }, (_, i) => ({
        kind: 'standard',
        pageNumber: i + 1,
      }));
    }

    const filterLabel = trimmedQuery
      ? activeCategoryObj
        ? `${activeCategoryObj.name} · "${trimmedQuery}"`
        : t.searchPrefix(trimmedQuery)
      : activeCategoryObj
        ? activeCategoryObj.name
        : t.filteredProducts;

    if (matchedProducts.length === 0) {
      return [{ kind: 'empty', filterLabel }];
    }

    const totalFilteredPages = Math.ceil(
      matchedProducts.length / FILTERED_ITEMS_PER_PAGE
    );
    const result: PageDescriptor[] = [];
    for (let p = 0; p < totalFilteredPages; p++) {
      result.push({
        kind: 'filtered',
        pageIndex: p + 1,
        totalPages: totalFilteredPages,
        items: matchedProducts.slice(
          p * FILTERED_ITEMS_PER_PAGE,
          (p + 1) * FILTERED_ITEMS_PER_PAGE
        ),
        filterLabel,
        totalMatched: matchedProducts.length,
      });
    }
    return result;
  }, [isFiltered, matchedProducts, trimmedQuery, activeCategoryObj, t]);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setFilteredPageIdx(0);
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setFilteredPageIdx(0);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setFilteredPageIdx(0);
  };

  const handleJumpToCatalogPage = (pageNumber: number) => {
    const safePage = Math.max(1, Math.min(TOTAL_BROCHURE_PAGES, pageNumber));
    setSearchQuery('');
    setSelectedCategory('all');
    setCurrentPageIdx(safePage - 1);
  };

  const activeIdx = isFiltered
    ? Math.min(filteredPageIdx, Math.max(0, pages.length - 1))
    : currentPageIdx;

  const handlePageIdxChange = (nextIdx: number) => {
    if (isFiltered) {
      setFilteredPageIdx(nextIdx);
    } else {
      setCurrentPageIdx(nextIdx);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ECE8E3] text-[#1C1917]">
      <CatalogHeader
        lang={lang}
        onLanguageChange={setLang}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        categories={categories}
        totalMatched={matchedProducts.length}
        isFiltered={isFiltered}
        onResetFilters={handleResetFilters}
        onOpenToc={() => setTocOpen(true)}
        onGoHome={() => handleJumpToCatalogPage(1)}
      />

      <main className="flex-1 flex flex-col">
        <FlipBook
          pages={pages}
          lang={lang}
          isFiltered={isFiltered}
          currentPageIdx={activeIdx}
          onPageChange={handlePageIdxChange}
          onJumpToCatalogPage={handleJumpToCatalogPage}
          onSelectProduct={(prod) => setSelectedProductId(prod.id)}
          onResetFilters={handleResetFilters}
          onJumpFromFilterToPage={handleJumpToCatalogPage}
        />
      </main>

      <TocDrawer
        open={tocOpen}
        lang={lang}
        onClose={() => setTocOpen(false)}
        categories={categories}
        currentPage={isFiltered ? 0 : currentPageIdx + 1}
        onJumpToPage={handleJumpToCatalogPage}
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        onClose={() => setSelectedProductId(null)}
        onJumpToPage={isFiltered ? handleJumpToCatalogPage : undefined}
      />
    </div>
  );
}
