import {
  ABOUT_PARAGRAPHS,
  CATEGORIES,
  CatalogCategory,
  OFFICES,
  PAGE_TITLES,
  PRODUCTS,
  ProductItem,
} from './catalogData';
import { PRODUCTS_EN } from './catalogTranslationsEn';
import {
  ABOUT_PARAGRAPHS_EN,
  CATEGORY_EN,
  Language,
  OFFICES_EN,
  PAGE_TITLES_EN,
} from './translations';

export function getCategories(lang: Language): CatalogCategory[] {
  if (lang === 'tr') return CATEGORIES;
  return CATEGORIES.map((cat) => {
    const en = CATEGORY_EN[cat.id];
    return en ? { ...cat, name: en.name, summary: en.summary } : cat;
  });
}

export function getProducts(lang: Language): ProductItem[] {
  if (lang === 'tr') return PRODUCTS;
  return PRODUCTS.map((prod) => {
    const enProd = PRODUCTS_EN[prod.id];
    const enCat = CATEGORY_EN[prod.categoryId];
    return {
      ...prod,
      categoryName: enCat ? enCat.name : prod.categoryName,
      name: enProd ? enProd.name : prod.name,
      specs: enProd ? enProd.specs : prod.specs,
    };
  });
}

export function getPageTitles(lang: Language): Record<number, string> {
  return lang === 'en' ? PAGE_TITLES_EN : PAGE_TITLES;
}

export function getAboutParagraphs(lang: Language): string[] {
  return lang === 'en' ? ABOUT_PARAGRAPHS_EN : ABOUT_PARAGRAPHS;
}

export interface LocalizedOffice {
  company: string;
  image: string;
  primaryTitle: string;
  primaryAddress: string;
  primaryTel: string;
  primaryTelHref: string;
  secondaryTitle: string;
  secondaryAddress: string;
  secondaryTel: string;
  secondaryTelHref: string;
  web: string;
}

export function getOffices(lang: Language): LocalizedOffice[] {
  if (lang === 'en') return OFFICES_EN;
  return OFFICES.map((o) => ({
    ...o,
    primaryTelHref: o.primaryTel.replace(/\s+/g, ''),
    secondaryTelHref: o.secondaryTel.replace(/\s+/g, ''),
  }));
}
