export type Language = 'tr' | 'en';

export const CATEGORY_EN: Record<string, { name: string; summary: string }> = {
  manometreler: {
    name: 'Pressure Gauges',
    summary: 'Reference digital pressure gauges, precision laboratory and process indicators',
  },
  'basinc-olcum': {
    name: 'Pressure Measurement Instruments',
    summary: 'Diaphragm, glycerin-filled, differential pressure and industrial transmitters',
  },
  'werth-kalibrator': {
    name: 'WERTH Calibrator Family',
    summary: 'Pneumatic and hydraulic benchtop / handheld pressure calibration systems',
  },
  'gaz-alarm': {
    name: 'Gas Alarm Systems',
    summary: 'Explosion-proof fixed gas detectors and multi-channel control panels',
  },
  'gaz-olcum': {
    name: 'Gas Measurement Instruments',
    summary: 'Portable single/multi-gas detectors, flue gas and laser methane analyzers',
  },
  'sicaklik-olcum': {
    name: 'Temperature Measurement Instruments',
    summary: 'Thermocouples, dry-block calibrators, data loggers and thermometers',
  },
  'meteorolojik-olcum': {
    name: 'Meteorological Instruments',
    summary: 'Wind, solar irradiance, pyranometers and integrated weather stations',
  },
  'malzeme-test': {
    name: 'Material Testing Instruments',
    summary: 'Shore A/D durometers, metal hardness and coating thickness gauges',
  },
  'pozisyon-sensorleri': {
    name: 'Position Sensors',
    summary: 'Draw-wire, LVDT, laser, magnetic scale and eddy-current sensors',
  },
  'kuvvet-olcum': {
    name: 'Force Measurement Instruments',
    summary: 'High-accuracy load cells, torque indicators and digital dynamometers',
  },
  'kutle-teraziler': {
    name: 'Mass & Balances',
    summary: 'OIML E2, F1, M1 calibration weight sets, analytical and precision balances',
  },
  'boyut-olcum': {
    name: 'Dimensional Measurement',
    summary: 'Digital calipers, micrometers, dial indicators and precision gauges',
  },
};

export const PAGE_TITLES_EN: Record<number, string> = {
  1: 'Cover',
  2: 'Categories & Contents',
  3: 'About Us',
  4: 'PRESSURE GAUGES',
  5: 'PRESSURE MEASUREMENT INSTRUMENTS',
  6: 'PRESSURE MEASUREMENT INSTRUMENTS',
  7: 'WERTH CALIBRATOR FAMILY',
  8: 'GAS ALARM SYSTEMS',
  9: 'GAS MEASUREMENT INSTRUMENTS',
  10: 'GAS MEASUREMENT SYSTEMS',
  11: 'TEMPERATURE MEASUREMENT INSTRUMENTS',
  12: 'TEMPERATURE MEASUREMENT INSTRUMENTS',
  13: 'TEMPERATURE MEASUREMENT INSTRUMENTS',
  14: 'METEOROLOGICAL INSTRUMENTS',
  15: 'METEOROLOGICAL INSTRUMENTS',
  16: 'MATERIAL TESTING INSTRUMENTS',
  17: 'POSITION SENSORS',
  18: 'POSITION SENSORS',
  19: 'POSITION SENSORS',
  20: 'FORCE MEASUREMENT INSTRUMENTS',
  21: 'MASS & BALANCES',
  22: 'DIMENSIONAL MEASUREMENT',
  23: 'WE ARE PROUD · REFERENCE PROJECTS',
  24: 'CONTACT & SHOWROOMS',
};

export const ABOUT_PARAGRAPHS_EN: string[] = [
  'As Kraft Teknik, we take pride in being one of Turkey’s leading companies in measurement, quality control, and calibration instruments. Alongside our in-house manufactured products, we serve a broad customer base with instruments imported from world-leading manufacturers. We are a trusted solution partner for industrial organizations, public institutions, laboratories, and businesses of all sizes in Turkey and around the world.',
  'We continuously update and refine our product portfolio and workflows to keep pace with evolving technology. We stand out in the industry through turnkey laboratory installations completed both domestically and internationally. In addition, we successfully execute meteorological weather station projects across 50 different locations and provide comprehensive support for fire resistance and reaction-to-fire laboratories—covering equipment selection, facility layout planning, personnel coordination, budget management, and standards training.',
  'Under the leadership of our founder and director with 37 years of domestic and international experience, we go beyond product supply and laboratory installation by offering accurate guidance, technical briefings, training, and consultancy. Developing cost-effective solutions, providing remote or on-site technical diagnostics and support, and guiding customers on proper application fields form the foundation of our customer-first service philosophy.',
  'As a domestic and national enterprise, we remain firmly committed to R&D activities aimed at contributing to our country’s industrial progress. With our comprehensive service portfolio and expert team, we are always pleased to stand by your side.',
];

export const OFFICES_EN = [
  {
    company: 'KRAFTTEKNİK ÖLÇÜM CİHAZLARI İMALAT SANAYİ TİC. LTD. ŞTİ.',
    image: '/assets/catalog/showroom-ankara.jpg',
    primaryTitle: 'HEAD OFFICE (ANKARA)',
    primaryAddress: 'Melih Gökçek Bul. Eminel İş Merk. No:18/16 06378 İvedik-Yenimahalle / ANKARA, Turkey',
    primaryTel: '+90 312 385 48 08',
    primaryTelHref: '+903123854808',
    secondaryTitle: 'MARMARA REGION (ISTANBUL)',
    secondaryAddress: 'Evliya Çelebi Mah. Müştak Sok. No:12/A Tuzla / İSTANBUL, Turkey',
    secondaryTel: '+90 216 446 04 62',
    secondaryTelHref: '+902164460462',
    web: 'www.kraftteknik.com',
  },
  {
    company: 'EUROBLAST MAKİNE SANAYİ TİCARET A.Ş.',
    image: '/assets/catalog/showroom-istanbul.jpg',
    primaryTitle: 'HEAD OFFICE (ISTANBUL)',
    primaryAddress: 'Evliya Çelebi Mah. Müştak Sok. No:12/A Tuzla / İSTANBUL, Turkey',
    primaryTel: '+90 216 446 04 62',
    primaryTelHref: '+902164460462',
    secondaryTitle: 'CENTRAL ANATOLIA (ANKARA)',
    secondaryAddress: 'Melih Gökçek Bul. Eminel İş Merk. No:18/16 06378 İvedik-Yenimahalle / ANKARA, Turkey',
    secondaryTel: '+90 312 385 48 08',
    secondaryTelHref: '+903123854808',
    web: 'www.euroblast.com.tr',
  },
];

export interface UiStrings {
  pageTitle: string;
  backToCover: string;
  logoAlt: string;
  searchPlaceholder: string;
  searchAria: string;
  clearSearch: string;
  filterByCategoryAria: string;
  allCategoriesShort: string;
  allCategoriesLong: string;
  openCategoryFilter: string;
  chooseCategory: string;
  clearFilter: (count: number) => string;
  reset: string;
  contents: string;
  languageSwitchAria: string;
  pageShort: string;
  pageWord: string;
  pagesWord: string;
  productWord: string;
  productsWord: string;
  noResultsTitle: string;
  noResultsBody: (label: string) => string;
  backToFullCatalog: string;
  filteredProducts: string;
  searchPrefix: (query: string) => string;
  coverTagline: string;
  coverPageCount: string;
  coverSubtitle: string;
  coverImageAlt: string;
  openCatalog: string;
  categoriesHeading: string;
  categoriesHint: string;
  tableOfContents: string;
  corporateProfile: string;
  aboutUs: string;
  statYears: string;
  statStations: string;
  statProducts: string;
  corporateIntro: string;
  werthSeriesLabel: string;
  werthCalibratorsHeading: string;
  proudHeading: string;
  proudSubtitle: string;
  project1Title: string;
  project1Alt: string;
  project1Opening: string;
  project2Title: string;
  project2Alt: string;
  project2Opening: string;
  turnkeyLabsFooter: string;
  openProductDetailsAria: (brand: string, name: string) => string;
  close: string;
  technicalSpecs: string;
  featureLabel: (idx: number) => string;
  goToPageInCatalog: (page: number) => string;
  quoteAndInfo: string;
  phoneDisplay: string;
  tocTitle: string;
  tocClose: string;
  tocCorporateSection: string;
  tocCoverPage: string;
  tocCategoriesIndex: string;
  tocAboutItem: string;
  tocCategoriesSection: string;
  tocRefSection: string;
  tocRefProjects: string;
  tocContactItem: string;
  prevPageAria: string;
  nextPageAria: string;
  flipPrevAria: string;
  flipNextAria: string;
  firstPageAria: string;
  lastPageAria: string;
  prevLabel: string;
  nextLabel: string;
  pageNavAria: string;
  pageScrubberAria: string;
  endOfCatalog: string;
  telPrefix: string;
}

export const UI_TEXT: Record<Language, UiStrings> = {
  tr: {
    pageTitle: 'KRAFTTEKNİK | Ölçüm Cihazları E-Katalog',
    backToCover: 'Katalog Kapağına Dön',
    logoAlt: 'KRAFTTEKNİK Ölçüm Cihazları',
    searchPlaceholder: 'Ürün, marka veya özellik ara (ör. Pt100, 4-20 mA, WERTH)...',
    searchAria: 'Ürün, marka veya teknik özellik ara',
    clearSearch: 'Aramayı temizle',
    filterByCategoryAria: 'Kategoriye göre filtrele',
    allCategoriesShort: 'Tüm Kategoriler (159)',
    allCategoriesLong: 'Tüm Kategoriler (159 Ürün)',
    openCategoryFilter: 'Kategori filtresini aç',
    chooseCategory: 'Kategori seçin',
    clearFilter: (count) => `Filtreyi Temizle (${count})`,
    reset: 'Sıfırla',
    contents: 'İçindekiler',
    languageSwitchAria: 'Dil seçimi',
    pageShort: 'S.',
    pageWord: 'Sayfa',
    pagesWord: 'Sayfa',
    productWord: 'Ürün',
    productsWord: 'Ürün',
    noResultsTitle: 'Sonuç Bulunamadı',
    noResultsBody: (label) =>
      `“${label}” aramasına uygun ürün bulunamadı. Farklı bir marka, cihaz adı veya teknik değer deneyebilirsiniz.`,
    backToFullCatalog: 'Tüm Kataloğa Dön',
    filteredProducts: 'Filtrelenmiş Ürünler',
    searchPrefix: (query) => `Arama: "${query}"`,
    coverTagline: 'Ölçüm · Kalite Kontrol · Kalibrasyon',
    coverPageCount: '24 Sayfa E-Katalog',
    coverSubtitle: 'Endüstriyel Ölçüm ve Kalibrasyon Sistemleri Dijital Kataloğu',
    coverImageAlt: 'Kraftteknik Basınç, Sıcaklık, Gaz, Pozisyon ve Kuvvet Ölçüm Cihazları',
    openCatalog: 'Kataloğu Aç',
    categoriesHeading: 'KATEGORİLER',
    categoriesHint: 'İlgili kategori sayfasına geçmek için kategori adına tıklayabilirsiniz.',
    tableOfContents: 'İçindekiler',
    corporateProfile: 'Kurumsal Profil',
    aboutUs: 'Hakkımızda',
    statYears: 'Yıllık Tecrübe',
    statStations: 'Hava İstasyonu',
    statProducts: 'Katalog Ürünü',
    corporateIntro: 'Kurumsal Tanıtım',
    werthSeriesLabel: 'WBP Serisi 0...700 Bar',
    werthCalibratorsHeading: 'WERTH BASINÇ KALİBRATÖRLERİMİZ',
    proudHeading: 'GURURLUYUZ',
    proudSubtitle: 'Anahtar Teslim Uluslararası Test ve Kalibrasyon Laboratuvarı Projelerimiz',
    project1Title: 'TÜRKMENİSTAN DEVLET STANDARTLARI (TDS) TÜRKMENBAŞI MERKEZ LABORATUVARI',
    project1Alt: 'Türkmenistan Devlet Standartları TDS Türkmenbaşı Merkez Laboratuvarı',
    project1Opening: 'Açılış: 2015',
    project2Title: 'TÜRKMENİSTAN YANGINA DAYANIM VE YANGINA TEPKİ TEST LABORATUVARI',
    project2Alt: 'Türkmenistan Yangına Dayanım ve Yangına Tepki Test Laboratuvarı',
    project2Opening: 'Açılış: 23/01/2025',
    turnkeyLabsFooter: 'Anahtar Teslim Laboratuvar Kurulumları',
    openProductDetailsAria: (brand, name) => `${brand} ${name} teknik detaylarını aç`,
    close: 'Kapat',
    technicalSpecs: 'Teknik Özellikler',
    featureLabel: (idx) => `Özellik ${idx}`,
    goToPageInCatalog: (page) => `Katalogda Sayfa ${page}’e Git`,
    quoteAndInfo: 'Teklif & Bilgi',
    phoneDisplay: '0312 385 48 08',
    tocTitle: 'Katalog İçindekiler',
    tocClose: 'İçindekileri kapat',
    tocCorporateSection: 'Kurumsal Bölümler',
    tocCoverPage: 'Kapak Sayfası',
    tocCategoriesIndex: 'Kategoriler Fihristi',
    tocAboutItem: 'Hakkımızda · 37 Yıllık Tecrübe',
    tocCategoriesSection: 'Ürün Kategorileri (Sayfa 4–22)',
    tocRefSection: 'Referanslar ve İletişim',
    tocRefProjects: 'Referans Laboratuvar Projeleri',
    tocContactItem: 'Ankara & İstanbul Showroom / İletişim',
    prevPageAria: 'Önceki Sayfa',
    nextPageAria: 'Sonraki Sayfa',
    flipPrevAria: 'Önceki sayfaya çevir',
    flipNextAria: 'Sonraki sayfaya çevir',
    firstPageAria: 'İlk sayfaya git',
    lastPageAria: 'Son sayfaya git',
    prevLabel: 'Önceki',
    nextLabel: 'Sonraki',
    pageNavAria: 'Sayfa Gezinme Çubuğu',
    pageScrubberAria: 'Sayfa seçici',
    endOfCatalog: 'Katalog Sonu',
    telPrefix: 'Tel',
  },
  en: {
    pageTitle: 'KRAFTTEKNİK | Measurement Instruments E-Catalog',
    backToCover: 'Back to Cover',
    logoAlt: 'KRAFTTEKNİK Measurement Instruments',
    searchPlaceholder: 'Search product, brand or spec (e.g. Pt100, 4-20 mA, WERTH)...',
    searchAria: 'Search by product, brand or technical specification',
    clearSearch: 'Clear search',
    filterByCategoryAria: 'Filter by category',
    allCategoriesShort: 'All Categories (159)',
    allCategoriesLong: 'All Categories (159 Products)',
    openCategoryFilter: 'Open category filter',
    chooseCategory: 'Select category',
    clearFilter: (count) => `Clear Filter (${count})`,
    reset: 'Reset',
    contents: 'Contents',
    languageSwitchAria: 'Language selection',
    pageShort: 'P.',
    pageWord: 'Page',
    pagesWord: 'Pages',
    productWord: 'Product',
    productsWord: 'Products',
    noResultsTitle: 'No Results Found',
    noResultsBody: (label) =>
      `No products matched “${label}”. Try searching for a different brand, instrument name, or technical value.`,
    backToFullCatalog: 'Back to Full Catalog',
    filteredProducts: 'Filtered Products',
    searchPrefix: (query) => `Search: "${query}"`,
    coverTagline: 'Measurement · Quality Control · Calibration',
    coverPageCount: '24-Page E-Catalog',
    coverSubtitle: 'Digital Catalog of Industrial Measurement & Calibration Systems',
    coverImageAlt: 'Kraftteknik Pressure, Temperature, Gas, Position and Force Measurement Instruments',
    openCatalog: 'Open Catalog',
    categoriesHeading: 'CATEGORIES',
    categoriesHint: 'Click any category name to jump directly to its page.',
    tableOfContents: 'Contents',
    corporateProfile: 'Corporate Profile',
    aboutUs: 'About Us',
    statYears: 'Years Experience',
    statStations: 'Weather Stations',
    statProducts: 'Catalog Products',
    corporateIntro: 'Corporate Overview',
    werthSeriesLabel: 'WBP Series 0...700 Bar',
    werthCalibratorsHeading: 'OUR WERTH PRESSURE CALIBRATORS',
    proudHeading: 'WE ARE PROUD',
    proudSubtitle: 'Our Turnkey International Testing & Calibration Laboratory Projects',
    project1Title: 'TURKMENISTAN STATE STANDARDS (TDS) TURKMENBASHI CENTRAL LABORATORY',
    project1Alt: 'Turkmenistan State Standards TDS Turkmenbashi Central Laboratory',
    project1Opening: 'Opening: 2015',
    project2Title: 'TURKMENISTAN FIRE RESISTANCE & REACTION-TO-FIRE TEST LABORATORY',
    project2Alt: 'Turkmenistan Fire Resistance and Reaction-to-Fire Test Laboratory',
    project2Opening: 'Opening: 23/01/2025',
    turnkeyLabsFooter: 'Turnkey Laboratory Installations',
    openProductDetailsAria: (brand, name) => `Open technical details for ${brand} ${name}`,
    close: 'Close',
    technicalSpecs: 'Technical Specifications',
    featureLabel: (idx) => `Specification ${idx}`,
    goToPageInCatalog: (page) => `Go to Page ${page} in Catalog`,
    quoteAndInfo: 'Quote & Info',
    phoneDisplay: '+90 312 385 48 08',
    tocTitle: 'Catalog Contents',
    tocClose: 'Close contents',
    tocCorporateSection: 'Corporate Sections',
    tocCoverPage: 'Cover Page',
    tocCategoriesIndex: 'Categories Index',
    tocAboutItem: 'About Us · 37 Years Experience',
    tocCategoriesSection: 'Product Categories (Pages 4–22)',
    tocRefSection: 'References & Contact',
    tocRefProjects: 'Reference Laboratory Projects',
    tocContactItem: 'Ankara & Istanbul Showrooms / Contact',
    prevPageAria: 'Previous Page',
    nextPageAria: 'Next Page',
    flipPrevAria: 'Turn to previous page',
    flipNextAria: 'Turn to next page',
    firstPageAria: 'Go to first page',
    lastPageAria: 'Go to last page',
    prevLabel: 'Prev',
    nextLabel: 'Next',
    pageNavAria: 'Page Navigation Bar',
    pageScrubberAria: 'Page selector',
    endOfCatalog: 'End of Catalog',
    telPrefix: 'Tel',
  },
};
