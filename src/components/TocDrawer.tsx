import React, { useEffect } from 'react';
import { BookOpen, Building2, MapPin, Award, X } from 'lucide-react';
import { CatalogCategory } from '../data/catalogData';

interface TocDrawerProps {
  open: boolean;
  onClose: () => void;
  categories: CatalogCategory[];
  currentPage: number;
  onJumpToPage: (page: number) => void;
  onSelectCategory?: (catId: string) => void;
}

export const TocDrawer: React.FC<TocDrawerProps> = ({
  open,
  onClose,
  categories,
  currentPage,
  onJumpToPage,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141212]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Katalog İçindekiler"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FCFAF8] h-full shadow-2xl border-l border-[#231F20]/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#231F20] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#F5EAE9]" />
            <h2 className="text-base font-bold tracking-wide">Katalog İçindekiler</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="İçindekileri kapat"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#A12229] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto catalog-scroll p-4 space-y-5">
          {/* Kurumsal Sayfalar */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6562] px-2 mb-2">
              Kurumsal Bölümler
            </div>
            <div className="space-y-1">
              {[
                { page: 1, label: 'Kapak Sayfası', icon: BookOpen },
                { page: 2, label: 'Kategoriler Fihristi', icon: BookOpen },
                { page: 3, label: 'Hakkımızda · 37 Yıllık Tecrübe', icon: Building2 },
              ].map((item) => {
                const active = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => {
                      onJumpToPage(item.page);
                      onClose();
                    }}
                    className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#A12229] text-white font-semibold'
                        : 'hover:bg-[#F5EAE9] text-[#1C1917]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className={`font-mono text-xs tabular-nums ${active ? 'text-white/90' : 'text-[#6B6562]'}`}>
                      S. {item.page}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 12 Ürün Kategorisi */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6562] px-2 mb-2">
              Ürün Kategorileri (Sayfa 4–22)
            </div>
            <div className="divide-y divide-[#ECE6E3] border border-[#E5DFDC] rounded-lg overflow-hidden bg-white">
              {categories.map((cat, idx) => {
                const active = currentPage >= cat.startPage && currentPage <= cat.endPage;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onJumpToPage(cat.startPage);
                      onClose();
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#A12229] text-white'
                        : idx % 2 === 0
                          ? 'bg-[#FAF3F2] hover:bg-[#F1E2DC] text-[#1C1917]'
                          : 'bg-white hover:bg-[#F5EAE9] text-[#1C1917]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{cat.name}</div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          active ? 'text-white/85' : 'text-[#6B6562]'
                        }`}
                      >
                        {cat.summary}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                        active ? 'text-white' : 'text-[#A12229]'
                      }`}
                    >
                      {cat.startPage === cat.endPage
                        ? `S. ${cat.startPage}`
                        : `S. ${cat.startPage}–${cat.endPage}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Referans & İletişim */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6562] px-2 mb-2">
              Referanslar ve İletişim
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(23);
                  onClose();
                }}
                className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                  currentPage === 23
                    ? 'bg-[#A12229] text-white font-semibold'
                    : 'hover:bg-[#F5EAE9] text-[#1C1917]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>Referans Laboratuvar Projeleri</span>
                </span>
                <span className="font-mono text-xs tabular-nums">S. 23</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(24);
                  onClose();
                }}
                className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                  currentPage === 24
                    ? 'bg-[#A12229] text-white font-semibold'
                    : 'hover:bg-[#F5EAE9] text-[#1C1917]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Ankara & İstanbul Showroom / İletişim</span>
                </span>
                <span className="font-mono text-xs tabular-nums">S. 24</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
