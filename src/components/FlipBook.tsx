import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { ProductItem } from '../data/catalogData';
import { Language, UI_TEXT } from '../data/translations';
import { PageContent, PageDescriptor } from './PageContent';

interface FlipBookProps {
  pages: PageDescriptor[];
  lang: Language;
  isFiltered: boolean;
  currentPageIdx: number; // 0-based index into `pages`
  onPageChange: (idx: number) => void;
  onJumpToCatalogPage: (pageNumber: number) => void;
  onSelectProduct: (product: ProductItem) => void;
  onResetFilters: () => void;
  onJumpFromFilterToPage: (pageNumber: number) => void;
}

interface SpreadPair {
  left: PageDescriptor | null;
  right: PageDescriptor | null;
  leftIdx: number | null;
  rightIdx: number | null;
}

function buildSpreads(pages: PageDescriptor[], isFiltered: boolean): SpreadPair[] {
  if (pages.length === 0) return [];
  if (isFiltered) {
    // Filtered catalog: pair pages [0|1], [2|3]...
    const pairs: SpreadPair[] = [];
    for (let i = 0; i < pages.length; i += 2) {
      pairs.push({
        left: pages[i],
        right: pages[i + 1] ?? null,
        leftIdx: i,
        rightIdx: pages[i + 1] ? i + 1 : null,
      });
    }
    return pairs;
  }

  // Full 24-page printed brochure binding:
  // Spread 0: Cover [1] (right cover centered)
  // Spread 1: [2 | 3]
  // Spread 2: [4 | 5]
  // ...
  // Spread 11: [22 | 23]
  // Spread 12: Back Cover [24]
  const spreads: SpreadPair[] = [];
  spreads.push({
    left: null,
    right: pages[0],
    leftIdx: null,
    rightIdx: 0,
  });

  for (let i = 1; i < pages.length - 1; i += 2) {
    spreads.push({
      left: pages[i],
      right: pages[i + 1] ?? null,
      leftIdx: i,
      rightIdx: pages[i + 1] ? i + 1 : null,
    });
  }

  if (pages.length > 1 && pages.length % 2 === 0) {
    spreads.push({
      left: pages[pages.length - 1],
      right: null,
      leftIdx: pages.length - 1,
      rightIdx: null,
    });
  }
  return spreads;
}

export const FlipBook: React.FC<FlipBookProps> = ({
  pages,
  lang,
  isFiltered,
  currentPageIdx,
  onPageChange,
  onJumpToCatalogPage,
  onSelectProduct,
  onResetFilters,
  onJumpFromFilterToPage,
}) => {
  const t = UI_TEXT[lang];
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  // Desktop 3D flip animation state
  const [flipAnim, setFlipAnim] = useState<{
    direction: 'forward' | 'backward';
    fromSpreadIdx: number;
    toSpreadIdx: number;
  } | null>(null);

  // Mobile turn animation state
  const [mobileAnim, setMobileAnim] = useState<'next' | 'prev' | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  const spreads = buildSpreads(pages, isFiltered);

  // Determine which spread corresponds to currentPageIdx
  const activeSpreadIdx = Math.max(
    0,
    spreads.findIndex(
      (s) => s.leftIdx === currentPageIdx || s.rightIdx === currentPageIdx
    )
  );

  const goToSpread = (targetSpreadIdx: number) => {
    if (
      targetSpreadIdx < 0 ||
      targetSpreadIdx >= spreads.length ||
      targetSpreadIdx === activeSpreadIdx ||
      flipAnim
    ) {
      return;
    }

    const direction = targetSpreadIdx > activeSpreadIdx ? 'forward' : 'backward';
    const currentSpread = spreads[activeSpreadIdx];
    const targetSpread = spreads[targetSpreadIdx];

    // If flipping between full 2-page spreads, run 3D leaf animation
    const can3DFlip =
      currentSpread.left &&
      currentSpread.right &&
      targetSpread.left &&
      targetSpread.right;

    if (can3DFlip) {
      setFlipAnim({
        direction,
        fromSpreadIdx: activeSpreadIdx,
        toSpreadIdx: targetSpreadIdx,
      });
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      animTimerRef.current = window.setTimeout(() => {
        const nextIdx = targetSpread.leftIdx ?? targetSpread.rightIdx ?? 0;
        onPageChange(nextIdx);
        setFlipAnim(null);
      }, 500);
    } else {
      const nextIdx = targetSpread.leftIdx ?? targetSpread.rightIdx ?? 0;
      onPageChange(nextIdx);
    }
  };

  const goMobilePage = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= pages.length || targetIdx === currentPageIdx) {
      return;
    }
    setMobileAnim(targetIdx > currentPageIdx ? 'next' : 'prev');
    onPageChange(targetIdx);
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => setMobileAnim(null), 340);
  };

  const handleNext = () => {
    if (isDesktop) {
      goToSpread(activeSpreadIdx + 1);
    } else {
      goMobilePage(currentPageIdx + 1);
    }
  };

  const handlePrev = () => {
    if (isDesktop) {
      goToSpread(activeSpreadIdx - 1);
    } else {
      goMobilePage(currentPageIdx - 1);
    }
  };

  // Keyboard Left / Right Arrows
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Touch Swipe Handlers for Mobile/Tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const currentSpread = spreads[activeSpreadIdx];
  const isFirst = isDesktop ? activeSpreadIdx === 0 : currentPageIdx === 0;
  const isLast = isDesktop
    ? activeSpreadIdx === spreads.length - 1
    : currentPageIdx === pages.length - 1;

  const isSingleCoverDesktop =
    isDesktop && currentSpread && (!currentSpread.left || !currentSpread.right);

  // Page Indicator Label
  const pageLabel = (() => {
    if (pages.length === 0) return '0 / 0';
    if (!isDesktop) {
      return `${t.pageWord} ${currentPageIdx + 1} / ${pages.length}`;
    }
    if (!currentSpread) return '';
    if (currentSpread.leftIdx !== null && currentSpread.rightIdx !== null) {
      return `${t.pageWord} ${currentSpread.leftIdx + 1}–${currentSpread.rightIdx + 1} / ${pages.length}`;
    }
    const singleIdx = currentSpread.leftIdx ?? currentSpread.rightIdx ?? 0;
    return `${t.pageWord} ${singleIdx + 1} / ${pages.length}`;
  })();

  // Determine spread pages to render underneath during 3D animation
  const displayLeft = (() => {
    if (!flipAnim) return currentSpread?.left ?? null;
    return flipAnim.direction === 'forward'
      ? spreads[flipAnim.fromSpreadIdx].left
      : spreads[flipAnim.toSpreadIdx].left;
  })();

  const displayRight = (() => {
    if (!flipAnim) return currentSpread?.right ?? null;
    return flipAnim.direction === 'forward'
      ? spreads[flipAnim.toSpreadIdx].right
      : spreads[flipAnim.fromSpreadIdx].right;
  })();

  return (
    <div className="flex-1 flex flex-col justify-between py-3 sm:py-5 px-2 sm:px-6">
      {/* Main Book Stage */}
      <div className="flex-1 flex items-center justify-center relative book-stage">
        {/* Desktop Side Arrow Buttons */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={isFirst || Boolean(flipAnim)}
          aria-label={t.prevPageAria}
          className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-[#231F20]/15 text-[#231F20] hover:bg-[#A12229] hover:text-white hover:border-[#A12229] disabled:opacity-30 disabled:pointer-events-none shadow-md transition-all mr-3 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Book Volume */}
        {isDesktop ? (
          <div
            className={`relative transition-all duration-300 ${
              isSingleCoverDesktop ? 'w-full max-w-[660px]' : 'w-full max-w-[1340px]'
            } h-[calc(100vh-158px)] min-h-[600px] max-h-[820px]`}
          >
            {isSingleCoverDesktop ? (
              // Closed Front Cover or Closed Back Cover
              <div className="w-full h-full rounded-xl overflow-hidden book-shadow bg-white relative">
                <PageContent
                  descriptor={(currentSpread.right || currentSpread.left)!}
                  lang={lang}
                  side="single"
                  onJumpToPage={onJumpToCatalogPage}
                  onSelectProduct={onSelectProduct}
                  onOpenNextCover={() => goToSpread(1)}
                  onResetFilters={onResetFilters}
                  onJumpFromFilterToPage={onJumpFromFilterToPage}
                />
                {/* Subtle clickable corner curl on front cover */}
                {!isLast && (
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.flipNextAria}
                    className="group absolute bottom-0 right-0 w-14 h-14 overflow-hidden cursor-pointer z-20"
                  >
                    <span className="block w-full h-full corner-curl-right opacity-70 group-hover:opacity-100 group-hover:scale-110 origin-bottom-right" />
                  </button>
                )}
              </div>
            ) : (
              // Open Two-Page Book Spread
              <div className="relative w-full h-full grid grid-cols-2 rounded-xl overflow-hidden book-shadow bg-white">
                {/* Left Page */}
                <div className="relative h-full overflow-hidden border-r border-[#231F20]/10">
                  {displayLeft && (
                    <PageContent
                      descriptor={displayLeft}
                      lang={lang}
                      side="left"
                      onJumpToPage={onJumpToCatalogPage}
                      onSelectProduct={onSelectProduct}
                      onResetFilters={onResetFilters}
                      onJumpFromFilterToPage={onJumpFromFilterToPage}
                    />
                  )}
                  {/* Left Bottom Corner Curl */}
                  {!isFirst && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t.flipPrevAria}
                      className="group absolute bottom-0 left-0 w-12 h-12 overflow-hidden cursor-pointer z-20"
                    >
                      <span className="block w-full h-full corner-curl-left opacity-0 group-hover:opacity-95 origin-bottom-left" />
                    </button>
                  )}
                </div>

                {/* Right Page */}
                <div className="relative h-full overflow-hidden">
                  {displayRight ? (
                    <PageContent
                      descriptor={displayRight}
                      lang={lang}
                      side="right"
                      onJumpToPage={onJumpToCatalogPage}
                      onSelectProduct={onSelectProduct}
                      onResetFilters={onResetFilters}
                      onJumpFromFilterToPage={onJumpFromFilterToPage}
                    />
                  ) : (
                    <div className="h-full w-full bg-[#F5F2EE] flex items-center justify-center text-xs text-[#6B6562]">
                      {t.endOfCatalog}
                    </div>
                  )}

                  {/* Right Bottom Corner Curl */}
                  {!isLast && (
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t.flipNextAria}
                      className="group absolute bottom-0 right-0 w-12 h-12 overflow-hidden cursor-pointer z-20"
                    >
                      <span className="block w-full h-full corner-curl-right opacity-55 group-hover:opacity-100 origin-bottom-right" />
                    </button>
                  )}
                </div>

                {/* Center Binding Spine Highlight */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 z-10"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(20,18,18,0.08), rgba(20,18,18,0.01) 45%, rgba(255,255,255,0.35) 50%, rgba(20,18,18,0.09) 100%)',
                  }}
                />

                {/* 3D Animated Turning Leaf */}
                {flipAnim && (
                  <div
                    className={`flip-leaf absolute top-0 bottom-0 w-1/2 z-30 pointer-events-none ${
                      flipAnim.direction === 'forward'
                        ? 'right-0 animate-flip-forward'
                        : 'left-0 animate-flip-backward'
                    }`}
                  >
                    {/* Front Face of Turning Leaf */}
                    <div className="flip-leaf-face absolute inset-0 bg-white overflow-hidden shadow-2xl border-l border-[#231F20]/10">
                      {flipAnim.direction === 'forward'
                        ? spreads[flipAnim.fromSpreadIdx].right && (
                            <PageContent
                              descriptor={spreads[flipAnim.fromSpreadIdx].right!}
                              lang={lang}
                              side="right"
                              onJumpToPage={onJumpToCatalogPage}
                              onSelectProduct={onSelectProduct}
                            />
                          )
                        : spreads[flipAnim.fromSpreadIdx].left && (
                            <PageContent
                              descriptor={spreads[flipAnim.fromSpreadIdx].left!}
                              lang={lang}
                              side="left"
                              onJumpToPage={onJumpToCatalogPage}
                              onSelectProduct={onSelectProduct}
                            />
                          )}
                    </div>

                    {/* Back Face of Turning Leaf */}
                    <div className="flip-leaf-back absolute inset-0 bg-white overflow-hidden shadow-2xl border-r border-[#231F20]/10">
                      {flipAnim.direction === 'forward'
                        ? spreads[flipAnim.toSpreadIdx].left && (
                            <PageContent
                              descriptor={spreads[flipAnim.toSpreadIdx].left!}
                              lang={lang}
                              side="left"
                              onJumpToPage={onJumpToCatalogPage}
                              onSelectProduct={onSelectProduct}
                            />
                          )
                        : spreads[flipAnim.toSpreadIdx].right && (
                            <PageContent
                              descriptor={spreads[flipAnim.toSpreadIdx].right!}
                              lang={lang}
                              side="right"
                              onJumpToPage={onJumpToCatalogPage}
                              onSelectProduct={onSelectProduct}
                            />
                          )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          // Mobile & Tablet Single-Page Swipeable Book View
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`w-full max-w-[600px] min-h-[540px] rounded-xl overflow-hidden book-shadow bg-white ${
              mobileAnim === 'next'
                ? 'animate-mobile-next'
                : mobileAnim === 'prev'
                  ? 'animate-mobile-prev'
                  : ''
            }`}
          >
            {pages[currentPageIdx] && (
              <PageContent
                descriptor={pages[currentPageIdx]}
                lang={lang}
                side="single"
                onJumpToPage={onJumpToCatalogPage}
                onSelectProduct={onSelectProduct}
                onOpenNextCover={() => goMobilePage(1)}
                onResetFilters={onResetFilters}
                onJumpFromFilterToPage={onJumpFromFilterToPage}
              />
            )}
          </div>
        )}

        {/* Desktop Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          disabled={isLast || Boolean(flipAnim)}
          aria-label={t.nextPageAria}
          className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-[#231F20]/15 text-[#231F20] hover:bg-[#A12229] hover:text-white hover:border-[#A12229] disabled:opacity-30 disabled:pointer-events-none shadow-md transition-all ml-3 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Ergonomic Book Navigation Bar */}
      <nav
        aria-label={t.pageNavAria}
        className="max-w-[1340px] w-full mx-auto mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4 bg-white/90 backdrop-blur-xs border border-[#231F20]/10 rounded-xl px-3 sm:px-5 py-2 shadow-xs"
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => (isDesktop ? goToSpread(0) : goMobilePage(0))}
            disabled={isFirst || Boolean(flipAnim)}
            aria-label={t.firstPageAria}
            className="h-10 w-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-[#231F20] hover:bg-[#F5EAE9] hover:text-[#A12229] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handlePrev}
            disabled={isFirst || Boolean(flipAnim)}
            className="h-10 sm:h-9 px-3 sm:px-4 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[#231F20] bg-[#F7F4F1] hover:bg-[#A12229] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{t.prevLabel}</span>
          </button>
        </div>

        {/* Center Scrubber & Page Indicator */}
        <div className="flex items-center gap-3 flex-1 max-w-md justify-center min-w-[140px]">
          <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums whitespace-nowrap">
            {pageLabel}
          </span>
          {pages.length > 1 && (
            <input
              type="range"
              min={0}
              max={isDesktop ? spreads.length - 1 : pages.length - 1}
              value={isDesktop ? activeSpreadIdx : currentPageIdx}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (isDesktop) goToSpread(val);
                else goMobilePage(val);
              }}
              aria-label={t.pageScrubberAria}
              className="hidden sm:block w-full max-w-[200px] accent-[#A12229] cursor-pointer"
            />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleNext}
            disabled={isLast || Boolean(flipAnim)}
            className="h-10 sm:h-9 px-3 sm:px-4 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-white bg-[#A12229] hover:bg-[#7E171D] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.nextLabel}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              isDesktop
                ? goToSpread(spreads.length - 1)
                : goMobilePage(pages.length - 1)
            }
            disabled={isLast || Boolean(flipAnim)}
            aria-label={t.lastPageAria}
            className="h-10 w-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-[#231F20] hover:bg-[#F5EAE9] hover:text-[#A12229] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </nav>
    </div>
  );
};
