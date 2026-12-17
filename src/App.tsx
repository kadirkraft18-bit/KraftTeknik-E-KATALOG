import { useMemo, useState } from 'react';
import { CatalogHeader } from './components/CatalogHeader';
import { FlipBook } from './components/FlipBook';
import { PageDescriptor } from './components/PageContent';
import { ProductModal } from './components/ProductModal';
import { TocDrawer } from './components/TocDrawer';
import { CATEGORIES, PRODUCTS, ProductItem } from './data/catalogData';

const TOTAL_BROCHURE_PAGES = 24;
const FILTERED_ITEMS_PER_PAGE = 6;

function normalizeTurkish(str: string): string {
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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);
  const [filteredPageIdx, setFilteredPageIdx] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [tocOpen, setTocOpen] = useState(false);

  const trimmedQuery = searchQuery.trim();
  const isFiltered = trimmedQuery.length > 0 || selectedCategory !== 'all';

  const matchedProducts = useMemo(() => {
    if (!isFiltered) return PRODUCTS;
    const nq = normalizeTurkish(trimmedQuery);
    return PRODUCTS.filter((prod) => {
      if (selectedCategory !== 'all' && prod.categoryId !== selectedCategory) {
        return false;
      }
      if (!nq) return true;
      const haystack = normalizeTurkish(
        `${prod.brand} ${prod.name} ${prod.categoryName} ${prod.specs.join(' ')}`
      );
      return haystack.includes(nq);
    });
  }, [isFiltered, trimmedQuery, selectedCategory]);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory),
    [selectedCategory]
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
        : `Arama: "${trimmedQuery}"`
      : activeCategoryObj
        ? activeCategoryObj.name
        : 'Filtrelenmiş Ürünler';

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
  }, [isFiltered, matchedProducts, trimmedQuery, activeCategoryObj]);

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
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        categories={CATEGORIES}
        totalMatched={matchedProducts.length}
        isFiltered={isFiltered}
        onResetFilters={handleResetFilters}
        onOpenToc={() => setTocOpen(true)}
        onGoHome={() => handleJumpToCatalogPage(1)}
      />

      <main className="flex-1 flex flex-col">
        <FlipBook
          pages={pages}
          isFiltered={isFiltered}
          currentPageIdx={activeIdx}
          onPageChange={handlePageIdxChange}
          onJumpToCatalogPage={handleJumpToCatalogPage}
          onSelectProduct={setSelectedProduct}
          onResetFilters={handleResetFilters}
          onJumpFromFilterToPage={handleJumpToCatalogPage}
        />
      </main>

      <TocDrawer
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        categories={CATEGORIES}
        currentPage={isFiltered ? 0 : currentPageIdx + 1}
        onJumpToPage={handleJumpToCatalogPage}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onJumpToPage={isFiltered ? handleJumpToCatalogPage : undefined}
      />
    </div>
  );
}
