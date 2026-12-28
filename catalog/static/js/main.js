/**
 * ЄДИНА КОНФІГУРАЦІЯ ПРОФІЛЮ, КОНТАКТІВ ТА ЮРИДИЧНОЇ ІНФОРМАЦІЇ ЄВИ ТАРАН
 * Залишайте незаповнені поля порожніми ('') - сайт не показуватиме фіктивні дані
 * або неактивні кнопки відвідувачам. Банківський IBAN на сторінці не виводиться.
 */
const CLD_OVERRIDES = (typeof window !== 'undefined' && window.EVA_CLOUDINARY_OVERRIDES) ? window.EVA_CLOUDINARY_OVERRIDES : {};

function cldUrl(url, width = 900, mode = 'default') {
  if (!url) return '';
  const normalized = String(url).replace(/^http:\/\//i, 'https://');
  const marker = '/upload/';
  if (!normalized.includes(marker)) return normalized;
  const cleanUrl = normalized.replace(/\/upload\/(?:[a-z]{1,3}_[^/]+)(?:,[a-z]{1,3}_[^/]+)*\//, marker);
  let transform = `f_auto,q_auto:good,c_limit,w_${width}`;
  if (mode === 'bg') {
    transform = `f_auto,q_auto:eco,c_limit,w_${width}`;
  } else if (mode === 'portrait') {
    transform = `f_auto,q_auto:good,c_fill,g_face,w_${width}`;
  } else if (mode === 'avatar') {
    transform = `f_auto,q_auto:good,c_thumb,g_face,z_0.72,w_${width},h_${width}`;
  }
  return cleanUrl.replace(marker, `${marker}${transform}/`);
}

function cldSrcset(url, widths = [400, 700, 1000], mode = 'default') {
  if (!url || !String(url).includes('/upload/')) return '';
  return widths.map(w => `${cldUrl(url, w, mode)} ${w}w`).join(', ');
}

function cldVideoUrl(url, width = 480) {
  if (!url) return '';
  const normalized = String(url).replace(/^http:\/\//i, 'https://');
  const marker = '/upload/';
  if (!normalized.includes(marker)) return normalized;
  const cleanUrl = normalized.replace(/\/upload\/(?:[a-z]{1,3}_[^/]+)(?:,[a-z]{1,3}_[^/]+)*\//, marker);
  return cleanUrl.replace(marker, `${marker}f_auto,q_auto:eco,ac_none,c_limit,w_${width}/`);
}

function playCardVideo(container) {
  const vid = container && container.querySelector('video[data-hover-video]');
  if (!vid) return;
  if (!vid.src && vid.dataset.src) {
    vid.src = vid.dataset.src;
  }
  vid.classList.remove('opacity-0');
  vid.classList.add('opacity-100');
  const p = vid.play();
  if (p && typeof p.catch === 'function') p.catch(() => {});
}

function stopCardVideo(container) {
  const vid = container && container.querySelector('video[data-hover-video]');
  if (!vid) return;
  vid.pause();
  vid.classList.remove('opacity-100');
  vid.classList.add('opacity-0');
}

const CLD_ASSETS = {
  evaHero: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703796/eva_lr_shop/brand/eva-portrait-hero.webp',
  evaAbout: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703797/eva_lr_shop/brand/eva-portrait-about.webp',
  heroAloeBg: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703798/eva_lr_shop/backgrounds/hero-botanical-aloe.webp',
  businessMeeting: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703799/eva_lr_shop/backgrounds/lr-business-meeting.webp',
  mindMasterGold: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703800/eva_lr_shop/backgrounds/lr-mind-master-gold.webp',
  superOmegaTulips: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703800/eva_lr_shop/backgrounds/lr-super-omega-tulips.webp',
  aloeDrinkingGel: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703801/eva_lr_shop/backgrounds/lr-aloe-vera-drinking-gel.webp',
  aloeViaSpecialCare: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703798/eva_lr_shop/products/lr-aloe-via-special-care.webp',
  aloeViaChristmasBox: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703802/eva_lr_shop/products/lr-aloe-via-christmas-box.webp',
  zeitgardRacineQ10: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703802/eva_lr_shop/products/lr-zeitgard-racine-q10.webp',
  beautyElixir5in1: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703803/eva_lr_shop/products/lr-5in1-beauty-elixir.webp',
  figuActive: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703804/eva_lr_shop/products/lr-figu-active.webp',
  proBalance: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703804/eva_lr_shop/products/lr-lifetakt-pro-balance.webp',
  superOmegaRoses: 'https://res.cloudinary.com/delonpzna/image/upload/v1797946093/eva_lr_shop/products/lr-super-omega-roses.webp'
};

const EVA_CONTACTS = {
  ownerShortName: 'Єва Таран',
  ownerFullName: 'Єва Віталіївна Таран',
  partnerStatus: 'Незалежна партнерка LR Health & Beauty в Україні за договором співпраці',
  portraitUrl: cldUrl(CLD_OVERRIDES.heroPortrait || CLD_ASSETS.evaHero, 900, 'portrait'),
  aboutPortraitUrl: cldUrl(CLD_OVERRIDES.aboutPortrait || CLD_ASSETS.evaAbout, 900, 'portrait'),
  legal: {
    entrepreneurName: 'Єва Віталіївна Таран',
    fopRegistrationDetails: '',
    fopRegistrationAddress: ''
  },
  channels: {
    instagramUrl: '',
    instagramHandle: '',
    tiktokUrl: '',
    tiktokHandle: '',
    telegramUrl: '',
    telegramHandle: '',
    email: '',
    phone: ''
  }
};

const AVAILABILITY_NOTE = 'Наявність уточнюється під час оформлення замовлення';
const PRICE_PENDING_LABEL = 'Уточнюється';

const CLIENT_REVIEWS = [
  {
    author: 'Олена К.',
    series: 'Серія LR Aloe Via',
    rating: 5,
    sourceLabel: '',
    sourceUrl: '',
    date: '',
    isDemo: true,
    text: 'Дуже сподобалася особиста консультація з Євою - швидко розібралися з базовим доглядом, без нав’язування зайвих засобів.'
  },
  {
    author: 'Марія С.',
    series: 'Серія LR Zeitgard',
    rating: 5,
    sourceLabel: '',
    sourceUrl: '',
    date: '',
    isDemo: true,
    text: 'Зручно, що можна пройти короткий підбір і потім уточнити всі деталі напряму. Отримала зрозумілу схему ранкового та вечірнього догляду.'
  },
  {
    author: 'Ірина П.',
    series: 'Лінійка LR Lifetakt',
    rating: 5,
    sourceLabel: '',
    sourceUrl: '',
    date: '',
    isDemo: true,
    text: 'Дякую за уважний супровід та допомогу з вибором подарункового набору. Обов’язково звертатимуся ще.'
  }
];

const FEATURED_VIDEO_REVIEW = null;
const PHOTO_REVIEWS = [];

const SECTION_BACKGROUNDS = {
  hero: cldUrl(CLD_OVERRIDES.heroBg || CLD_ASSETS.heroAloeBg, 1600, 'bg'),
  catalogPreview: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 1400, 'bg'),
  categories: cldUrl(CLD_ASSETS.aloeDrinkingGel, 1400, 'bg'),
  meetings: cldUrl(CLD_OVERRIDES.partnershipBg || CLD_ASSETS.businessMeeting, 1600, 'bg'),
  aboutHome: cldUrl(CLD_OVERRIDES.aboutBg || CLD_ASSETS.mindMasterGold, 1600, 'bg'),
  sets: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 1400, 'bg'),
  reviews: cldUrl(CLD_ASSETS.superOmegaTulips, 1400, 'bg'),
  partnershipHome: cldUrl(CLD_OVERRIDES.partnershipBg || CLD_ASSETS.businessMeeting, 1600, 'bg'),
  blog: cldUrl(CLD_OVERRIDES.blogBg || CLD_ASSETS.superOmegaTulips, 1600, 'bg'),
  faq: cldUrl(CLD_OVERRIDES.faqBg || CLD_ASSETS.aloeDrinkingGel, 1600, 'bg'),
  catalogPage: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 1400, 'bg'),
  productPage: cldUrl(CLD_ASSETS.beautyElixir5in1, 1400, 'bg'),
  checkoutPage: cldUrl(CLD_ASSETS.proBalance, 1400, 'bg'),
  careFinderPage: cldUrl(CLD_OVERRIDES.heroBg || CLD_ASSETS.heroAloeBg, 1600, 'bg'),
  aboutPage: cldUrl(CLD_OVERRIDES.aboutBg || CLD_ASSETS.mindMasterGold, 1600, 'bg'),
  partnershipPage: cldUrl(CLD_OVERRIDES.partnershipBg || CLD_ASSETS.businessMeeting, 1600, 'bg'),
  accountPage: cldUrl(CLD_OVERRIDES.aboutBg || CLD_ASSETS.mindMasterGold, 1600, 'bg'),
  designSystemPage: cldUrl(CLD_ASSETS.superOmegaTulips, 1400, 'bg')
};

function bgPhotoStyle(key) {
  const url = SECTION_BACKGROUNDS[key];
  return url ? `style="background-image: url('${url}');"` : '';
}

const DEMO_MEDIA = {
  aloeSet: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 900),
  faceSerum: cldUrl(CLD_ASSETS.beautyElixir5in1, 900),
  aloeGel: cldUrl(CLD_ASSETS.aloeDrinkingGel, 900),
  nutrition: cldUrl(CLD_ASSETS.figuActive, 900),
  faceCream: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 900),
  bodyCare: cldUrl(CLD_ASSETS.proBalance, 900),
  giftSet: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 900),
  editorialFlatlay: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 900),
  ritual: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 900),
  spaBotanical: cldUrl(CLD_ASSETS.mindMasterGold, 900),
  botanicalOils: cldUrl(CLD_ASSETS.superOmegaTulips, 900),
  minimalBottle: cldUrl(CLD_ASSETS.beautyElixir5in1, 900),
  calmAtmosphere: cldUrl(CLD_ASSETS.superOmegaRoses, 1200),
  newYearPromo: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 1400),
  winterSetsPromo: cldUrl(CLD_ASSETS.superOmegaRoses, 1400)
};

const PROMO_CAMPAIGNS = [
  {
    id: 'new-year',
    title: 'Новорічні товари',
    badge: 'Новорічна акція',
    description: 'Святкові ідеї догляду та сезонні пропозиції з асортименту LR - актуальну наявність і ціни уточнюємо при оформленні.'
  },
  {
    id: 'winter-sets',
    title: 'Зимові набори догляду',
    badge: 'Сезонна пропозиція',
    description: 'Комплексні підбірки засобів для щоденного зимового догляду за шкірою обличчя й тіла.'
  }
];

const PROMO_BANNERS = [
  {
    id: 'banner-new-year',
    campaignId: 'new-year',
    afterSection: 'catalogPreview',
    enabled: true,
    tag: 'Новорічна акція',
    title: 'Святкові пропозиції та подарунки з каталогу LR',
    subtitle: 'Добірка засобів і наборів до зимових свят. Наявність і вартість уточнюємо під час замовлення.',
    ctaLabel: 'Перейти до новорічних товарів →',
    imageUrl: DEMO_MEDIA.newYearPromo
  },
  {
    id: 'banner-winter-sets',
    campaignId: 'winter-sets',
    afterSection: 'aboutHome',
    enabled: true,
    tag: 'Сезонна добірка',
    title: 'Зимові набори для обличчя та тіла',
    subtitle: 'Продумані поєднання засобів для щоденного догляду в холодний сезон.',
    ctaLabel: 'Дивитися акційні набори →',
    imageUrl: DEMO_MEDIA.winterSetsPromo
  }
];

const CATEGORIES = [
  { id: 'all', name: 'Увесь каталог', desc: 'Ознайомча структура розділів каталогу продукції LR', accent: 'ivory', imageUrl: DEMO_MEDIA.editorialFlatlay },
  { id: 'promo', name: 'Акційні товари', desc: 'Сезонні пропозиції та спеціальні акційні підбірки', accent: 'blush', imageUrl: DEMO_MEDIA.newYearPromo },
  { id: 'aloe-via', name: 'LR Aloe Via - Догляд з Алое Вера', desc: '44 товари: серія Aloe Fermented, обличчя, тіло, волосся, діти, чоловіки, спецдогляд', accent: 'sage', imageUrl: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 1000) },
  { id: 'zeitgard', name: 'LR Zeitgard - Догляд за обличчям та Anti-Age', desc: '23 товари: Beauty Diamonds, Serox, Powerlift, сироватки, нічні маски', accent: 'blush', imageUrl: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 1000) },
  { id: 'drinking-gels', name: 'LR Lifetakt - Питні гелі Aloe Vera', desc: 'LR Health Mission: Honey, Peach, Immune Plus, Sivera, Active Freedom', accent: 'sage', imageUrl: cldUrl(CLD_ASSETS.aloeDrinkingGel, 1000) },
  { id: 'vitamins-5in1', name: 'LR Lifetakt - Вітаміни, мінерали та 5в1', desc: 'ProBalance, Mind Master, Super Omega, Vita Active, Colostrum, 5in1 Beauty Elixir', accent: 'parchment', imageUrl: cldUrl(CLD_ASSETS.superOmegaTulips, 1000) },
  { id: 'figuactiv', name: 'LR Figuactiv - Програма Body Mission', desc: '13 товарів: коктейлі, супи, ягідний боул, набори на 1 і 3 місяці', accent: 'ivory', imageUrl: cldUrl(CLD_ASSETS.figuActive, 1000) },
  { id: 'microsilver-sets', name: 'LR Microsilver Plus та сезонні набори', desc: 'Спецдогляд із мікросріблом + лімітовані колекції й акційні набори місяця', accent: 'blush', imageUrl: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 1000) }
];

const PRODUCTS = [
  {
    id: 'lr-aloe-via-special-care',
    name: 'LR Aloe Via - Набір Aloe Vera Special Care / Fermented',
    series: 'LR Aloe Via',
    category: 'aloe-via',
    categoryLabel: 'LR Aloe Via',
    purpose: 'Щоденний догляд',
    promoCampaigns: ['new-year', 'winter-sets'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo'],
    goals: ['hydration', 'soothing'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 900),
    gallery: [cldUrl(CLD_ASSETS.aloeViaSpecialCare, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Флагман догляду з алое: Instant Emergency Spray, Protecting Propolis Cream та Moisturising Concentrate Gel із лінійки LR Aloe Via.',
    description: 'Комплексний набір базового та спеціального догляду з високим вмістом гелю Aloe Vera та ферментованого алое. Точна комплектація, артикул і актуальна ціна уточнюються за каталогом LR в Україні.',
    specs: [
      ['Лінійка', 'LR Aloe Via'],
      ['Категорія', 'Догляд з Алое Вера'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-zeitgard-face',
    name: 'LR Zeitgard - Догляд за обличчям (Beauty Diamonds / Serox / Powerlift / Racine Q10)',
    series: 'LR Zeitgard',
    category: 'zeitgard',
    categoryLabel: 'LR Zeitgard',
    purpose: 'Живлення та догляд',
    promoCampaigns: ['new-year', 'winter-sets'],
    skinTypes: ['dry', 'normal', 'combo'],
    goals: ['antiage', 'cleansing', 'glow', 'hydration'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 900),
    gallery: [cldUrl(CLD_ASSETS.zeitgardRacineQ10, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Об’єднана лінійка догляду за обличчям та Anti-Age: Beauty Diamonds, Serox, Powerlift, Racine Q10, сироватки та нічні маски.',
    description: 'Професійний домашній догляд за шкірою обличчя LR Zeitgard. Допоможу підібрати конкретні засоби серій Beauty Diamonds, Serox, Powerlift або Racine Q10 під ваш тип шкіри.',
    specs: [
      ['Лінійка', 'LR Zeitgard'],
      ['Категорія', 'Догляд за обличчям та Anti-Age'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-lifetakt-aloe-drinking-gel',
    name: 'LR Lifetakt - Питний гель Aloe Vera (Immune Plus / Honey / Peach / Sivera / Freedom)',
    series: 'LR Lifetakt',
    category: 'drinking-gels',
    categoryLabel: 'Питні гелі Aloe Vera',
    purpose: 'Щоденний раціон',
    promoCampaigns: ['new-year'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['balance', 'energy', 'hydration'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.aloeDrinkingGel, 900),
    gallery: [cldUrl(CLD_ASSETS.aloeDrinkingGel, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Питні гелі Aloe Vera серії LR Health Mission: Immune Plus, Honey, Peach, Sivera та Active Freedom. Не є лікарським засобом.',
    description: 'Питні гелі LR Lifetakt для щоденного доповнення раціону. Не є лікарським засобом. Доступні смаки та формули уточнюються за актуальним каталогом LR.',
    specs: [
      ['Лінійка', 'LR Lifetakt'],
      ['Категорія', 'Питні гелі Aloe Vera'],
      ['Примітка', 'Не є лікарським засобом'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-lifetakt-probalance',
    name: 'LR Lifetakt - ProBalance (мінеральний комплекс)',
    series: 'LR Lifetakt',
    category: 'vitamins-5in1',
    categoryLabel: 'Вітаміни та мінерали',
    purpose: 'Щоденний раціон',
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['balance', 'energy'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.proBalance, 900),
    gallery: [cldUrl(CLD_ASSETS.proBalance, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Мінеральний комплекс із мінералами та мікроелементами для щоденного балансу раціону. Не є лікарським засобом.',
    description: 'LR Lifetakt ProBalance - дієтична добавка з мінералами та мікроелементами. Не є лікарським засобом. Склад та рекомендації щодо споживання наводяться відповідно до офіційної етикетки LR.',
    specs: [
      ['Лінійка', 'LR Lifetakt'],
      ['Категорія', 'Вітаміни, мінерали та 5в1'],
      ['Примітка', 'Не є лікарським засобом'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-lifetakt-mind-master',
    name: 'LR Lifetakt - Mind Master (Formula Green / Gold)',
    series: 'LR Lifetakt',
    category: 'vitamins-5in1',
    categoryLabel: 'Вітаміни та мінерали',
    purpose: 'Щоденний раціон',
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['energy', 'balance'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.mindMasterGold, 900),
    gallery: [cldUrl(CLD_ASSETS.mindMasterGold, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Напій для щоденного раціону Formula Green та Formula Gold із вітамінами й мікроелементами. Не є лікарським засобом.',
    description: 'LR Lifetakt Mind Master - популярний функціональний напій серії LR Lifetakt у варіантах Formula Green та Formula Gold. Не є лікарським засобом.',
    specs: [
      ['Лінійка', 'LR Lifetakt'],
      ['Категорія', 'Вітаміни, мінерали та 5в1'],
      ['Примітка', 'Не є лікарським засобом'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-lifetakt-super-omega',
    name: 'LR Lifetakt - Super Omega (комплекс Омега-3)',
    series: 'LR Lifetakt',
    category: 'vitamins-5in1',
    categoryLabel: 'Вітаміни та мінерали',
    purpose: 'Щоденний раціон',
    promoCampaigns: ['winter-sets'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['balance', 'energy'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.superOmegaTulips, 900),
    gallery: [cldUrl(CLD_ASSETS.superOmegaTulips, 1100), cldUrl(CLD_ASSETS.superOmegaRoses, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Комплекс жирних кислот Омега-3 (EPA та DHA) у капсулах для збалансованого раціону. Не є лікарським засобом.',
    description: 'LR Lifetakt Super Omega Capsules - комплекс Омега-3 для щоденного доповнення раціону. Не є лікарським засобом. Точний склад та кількість капсул уточнюються за каталогом LR.',
    specs: [
      ['Лінійка', 'LR Lifetakt'],
      ['Категорія', 'Вітаміни, мінерали та 5в1'],
      ['Примітка', 'Не є лікарським засобом'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-lifetakt-beauty-elixir',
    name: 'LR Lifetakt - 5in1 Beauty Elixir (Еліксир краси 5в1)',
    series: 'LR Lifetakt',
    category: 'vitamins-5in1',
    categoryLabel: 'Еліксир краси 5в1',
    purpose: 'Комплексний догляд',
    promoCampaigns: ['new-year', 'winter-sets'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['glow', 'antiage', 'hydration'],
    badge: 'Акцент UA',
    imageUrl: cldUrl(CLD_ASSETS.beautyElixir5in1, 900),
    gallery: [cldUrl(CLD_ASSETS.beautyElixir5in1, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Еліксир краси 5в1 у питних ампулах - окремий флагманський акцент на офіційному сайті LR в Україні. Не є лікарським засобом.',
    description: 'LR Lifetakt 5in1 Beauty Elixir - зручний формат питних шотів для щоденної б’юті-рутини зсередини. Також у лінійці доступний 5in1 Men’s Shot. Не є лікарським засобом.',
    specs: [
      ['Лінійка', 'LR Lifetakt'],
      ['Категорія', 'Вітаміни, мінерали та 5в1'],
      ['Примітка', 'Не є лікарським засобом'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  },
  {
    id: 'lr-figuactiv-body-mission',
    name: 'LR Figuactiv - Body Mission (коктейлі, супи та програма розумного харчування)',
    series: 'LR Figuactiv',
    category: 'figuactiv',
    categoryLabel: 'LR Figuactiv',
    purpose: 'Щоденний раціон',
    promoCampaigns: ['winter-sets'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo', 'oily'],
    goals: ['balance', 'energy'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.figuActive, 900),
    gallery: [cldUrl(CLD_ASSETS.figuActive, 1100)],
    sku: '',
    price: null,
    volume: '',
    countryOfOrigin: '',
    isDemoPlaceholder: true,
    shortDesc: 'Коктейлі, супи, ягідний боул, пластівці та комплексні набори Body Mission на 1 і 3 місяці.',
    description: 'LR Figuactiv - програма розумного харчування Body Mission: шейки (Tasty Caramel, Lovely Coffee, Smooth Cocoa, Fruity Strawberry, Soft Vanilla), супи (Yummy Veggie, Sweet Potato), Berry Dream Bowl та Crusty Raspberry Flakes.',
    specs: [
      ['Лінійка', 'LR Figuactiv'],
      ['Категорія', 'Програма Body Mission'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  }
];

const DB_DATA = (typeof window !== 'undefined' && window.EVA_CATALOG_DATA) ? window.EVA_CATALOG_DATA : null;

function hydrateCatalogFromDb() {
  if (!DB_DATA || !DB_DATA.fromDb) {
    window.PRODUCTS = PRODUCTS;
    return;
  }
  if (Array.isArray(DB_DATA.campaigns)) {
    PROMO_CAMPAIGNS.length = 0;
    DB_DATA.campaigns.forEach(c => PROMO_CAMPAIGNS.push(c));
  }
  if (Array.isArray(DB_DATA.banners)) {
    PROMO_BANNERS.length = 0;
    DB_DATA.banners.forEach(b => PROMO_BANNERS.push({
      ...b,
      imageUrl: cldUrl(b.imageUrl, 1400)
    }));
  }
  if (Array.isArray(DB_DATA.categories)) {
    const hasPromos = DB_DATA.products?.some(product => product.hasPromo);
    const fixedHeads = CATEGORIES.slice(0, hasPromos ? 2 : 1);
    CATEGORIES.length = 0;
    fixedHeads.forEach(c => CATEGORIES.push(c));
    DB_DATA.categories.forEach(c => CATEGORIES.push({
      ...c,
      imageUrl: cldUrl(c.imageUrl, 1000)
    }));
  }
  if (Array.isArray(DB_DATA.products)) {
    PRODUCTS.length = 0;
    DB_DATA.products.forEach(p => PRODUCTS.push({
      ...p,
      imageUrl: cldUrl(p.imageUrl, 900),
      videoUrl: p.videoUrl ? cldVideoUrl(p.videoUrl, 480) : '',
      gallery: (Array.isArray(p.gallery) ? p.gallery : []).map(u => cldUrl(u, 1100))
    }));
  }
  if (Array.isArray(DB_DATA.reviews) && DB_DATA.reviews.length > 0) {
    CLIENT_REVIEWS.length = 0;
    DB_DATA.reviews.forEach(r => CLIENT_REVIEWS.push(r));
  }
  if (Array.isArray(DB_DATA.countries) && DB_DATA.countries.length > 0) {
    PARTNER_COUNTRIES.length = 0;
    DB_DATA.countries.forEach(c => PARTNER_COUNTRIES.push(c));
  }
  if (Array.isArray(DB_DATA.starterSets) && DB_DATA.starterSets.length > 0) {
    STARTER_SETS.length = 0;
    DB_DATA.starterSets.forEach(s => STARTER_SETS.push({
      ...s,
      imageUrl: s.imageUrl ? cldUrl(s.imageUrl, 900) : ''
    }));
  }
  if (Array.isArray(DB_DATA.certificates) && DB_DATA.certificates.length > 0) {
    QUALITY_CERTIFICATES.length = 0;
    DB_DATA.certificates.forEach(q => QUALITY_CERTIFICATES.push(q));
  }
  if (Array.isArray(DB_DATA.articles) && DB_DATA.articles.length > 0) {
    ARTICLES.length = 0;
    DB_DATA.articles.forEach(a => ARTICLES.push({
      ...a,
      imageUrl: a.imageUrl ? cldUrl(a.imageUrl, 1200) : '',
      coverImageUrl: a.coverImageUrl ? cldUrl(a.coverImageUrl, 1200) : ''
    }));
  }
  window.PRODUCTS = PRODUCTS;
}

const ARTICLES = [];

const PARTNER_COUNTRIES = [
  { name: 'Україна', flag: '🇺🇦', minOrder: '2 999 грн', isDefault: true },
  { name: 'Албанія', flag: '🇦🇱', minOrder: '9 990 лек', isDefault: false },
  { name: 'Австрія', flag: '🇦🇹', minOrder: '', isDefault: false },
  { name: 'Бельгія', flag: '🇧🇪', minOrder: '139,90 €', isDefault: false },
  { name: 'Болгарія', flag: '🇧🇬', minOrder: '79 € / 154,51 BGN', isDefault: false },
  { name: 'Велика Британія', flag: '🇬🇧', minOrder: '200 £', isDefault: false },
  { name: 'Греція', flag: '🇬🇷', minOrder: '', isDefault: false },
  { name: 'Данія', flag: '🇩🇰', minOrder: '799 DKK', isDefault: false },
  { name: 'Іспанія', flag: '🇪🇸', minOrder: '60 €', isDefault: false },
  { name: 'Італія', flag: '🇮🇹', minOrder: '180 €', isDefault: false },
  { name: 'Казахстан', flag: '🇰🇿', minOrder: '32 500 ₸', isDefault: false },
  { name: 'Кіпр', flag: '🇨🇾', minOrder: '99 €', isDefault: false },
  { name: 'Ліхтенштейн', flag: '🇱🇮', minOrder: '', isDefault: false },
  { name: 'Люксембург', flag: '🇱🇺', minOrder: '139,90 €', isDefault: false },
  { name: 'Нідерланди', flag: '🇳🇱', minOrder: '139,90 €', isDefault: false },
  { name: 'Німеччина', flag: '🇩🇪', minOrder: '120 €', isDefault: false },
  { name: 'Норвегія', flag: '🇳🇴', minOrder: '999 NOK', isDefault: false },
  { name: 'Польща', flag: '🇵🇱', minOrder: '330 zł', isDefault: false },
  { name: 'Португалія', flag: '🇵🇹', minOrder: '60 €', isDefault: false },
  { name: 'Південна Корея', flag: '🇰🇷', minOrder: '', isDefault: false },
  { name: 'Румунія', flag: '🇷🇴', minOrder: '350 RON', isDefault: false },
  { name: 'Сенегал', flag: '🇸🇳', minOrder: '', isDefault: false },
  { name: 'Словаччина', flag: '🇸🇰', minOrder: '109 €', isDefault: false },
  { name: 'Туреччина', flag: '🇹🇷', minOrder: '1 799 TL', isDefault: false },
  { name: 'Угорщина', flag: '🇭🇺', minOrder: '25 000 Ft', isDefault: false },
  { name: 'Фінляндія', flag: '🇫🇮', minOrder: '', isDefault: false },
  { name: 'Франція', flag: '🇫🇷', minOrder: '35 €', isDefault: false },
  { name: 'Чехія', flag: '🇨🇿', minOrder: '2 200 Kč', isDefault: false },
  { name: 'Швейцарія', flag: '🇨🇭', minOrder: '149,90 CHF', isDefault: false },
  { name: 'Швеція', flag: '🇸🇪', minOrder: '999 kr', isDefault: false }
];

const STARTER_SETS = [
  {
    slug: 'anti-age-peach',
    title: 'ANTI-AGE Персик',
    priceLabel: '6 515 грн',
    subtitle: '245 СП + 25 СП у подарунок',
    items: [
      'Алое вера з персиком - 3 x 1 000 мл',
      'Mind Master Formula Gold - 5 x 500 мл',
      'SuperOmega - 60 капсул',
      'ProBalance - 360 таблеток'
    ],
    imageUrl: '',
    needsVerification: true
  },
  {
    slug: 'immune-plus-set',
    title: 'Набір Immune Plus',
    priceLabel: '5 359 грн',
    subtitle: '250 СП',
    items: [
      'Алое вера Immune Plus - 3 x 1 000 мл',
      'Colostrum - 60 капсул',
      'Cistus Incanus - 60 капсул',
      'Vita Active - 150 мл'
    ],
    imageUrl: '',
    needsVerification: true
  },
  {
    slug: 'detox-set',
    title: 'DETOX',
    priceLabel: '5 189 грн',
    subtitle: 'Оновлений склад із протеїном',
    items: [
      'Алое вера з персиком - 3 x 1 000 мл',
      'LR FIGUACTIVE - 2 продукти на вибір',
      'Protein Power',
      'Шейкер LR'
    ],
    imageUrl: '',
    needsVerification: true
  }
];

const QUALITY_CERTIFICATES = [
  {
    slug: 'sgs-fssc-22000',
    code: 'SGS FSSC 22000',
    officialText: 'Міжнародно визнана система сертифікації менеджменту безпечності харчових продуктів (Food Safety System Certification). Підтверджує, що виробництво, переробка та контроль дієтичних добавок і харчових продуктів LR відповідають суворим міжнародним вимогам гігієни та безпеки.'
  },
  {
    slug: 'sgs-institut-fresenius',
    code: 'SGS Institut Fresenius',
    officialText: 'Один із провідних незалежних європейських інститутів лабораторного контролю та аналітики. Проводить регулярні незалежні перевірки якості, чистоти сировини та стабільності виробничих процесів для окремих ключових лінійок LR (зокрема питних гелів Aloe Vera).'
  },
  {
    slug: 'iasc',
    code: 'IASC',
    officialText: 'International Aloe Science Council (Міжнародна наукова рада з алое) - незалежна наукова організація, яка сертифікує продукцію з алое вера. Знак IASC на відповідних продуктах LR підтверджує контроль вмісту, чистоти та якості сировини алое вера у складі.'
  },
  {
    slug: 'dermatest',
    code: 'Dermatest',
    officialText: 'Незалежний німецький інститут дерматологічних досліджень, який тестує косметичні засоби на сумісність зі шкірою та безпечність. Підтверджує дерматологічний контроль відповідних косметичних лінійок LR Health & Beauty.'
  },
  {
    slug: 'friend-of-the-sea',
    code: 'Friend of the Sea',
    officialText: 'Міжнародний стандарт сертифікації продуктів, що підтримують відповідальне рибальство та збереження морських екосистем. Застосовується до відповідних продуктів LR із морською сировиною (зокрема джерел омега-3 жирних кислот).'
  },
  {
    slug: 'zahnmaennchen',
    code: 'Zahnmännchen',
    officialText: 'Офіційний знак міжнародної асоціації Toothfriendly International («Дружній до зубів»). Присвоюється продуктам, які пройшли незалежні випробування та підтверджені як безпечні для зубної емалі.'
  }
];

const partnerUiState = {
  selectedFormat: 'business',
  selectedCountry: 'Україна',
  countryQuery: '',
  countriesExpanded: false
};

function getCsrfToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  if (meta && meta.content && meta.content !== 'NOTPROVIDED') return meta.content;
  const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}

const turnstileWidgets = {};

function mountTurnstile(containerId) {
  const siteKey = window.EVA_TURNSTILE_SITE_KEY || '';
  if (!siteKey) return;
  const el = document.getElementById(containerId);
  if (!el) return;
  if (typeof window.turnstile === 'undefined') {
    setTimeout(() => mountTurnstile(containerId), 300);
    return;
  }
  if (turnstileWidgets[containerId] !== undefined) {
    try { window.turnstile.remove(turnstileWidgets[containerId]); } catch (e) {}
  }
  el.innerHTML = '';
  turnstileWidgets[containerId] = window.turnstile.render(el, {
    sitekey: siteKey,
    theme: 'light'
  });
}

function getTurnstileToken(containerId) {
  if (!window.EVA_TURNSTILE_SITE_KEY) return '';
  const widgetId = turnstileWidgets[containerId];
  if (widgetId !== undefined && typeof window.turnstile !== 'undefined') {
    return window.turnstile.getResponse(widgetId) || '';
  }
  const input = document.querySelector(`#${containerId} input[name="cf-turnstile-response"]`);
  return input ? input.value : '';
}

hydrateCatalogFromDb();

function formatProductPrice(product) {
  if (!product || !product.price) return PRICE_PENDING_LABEL;
  if (product.oldPrice) {
    const until = product.promoEndsAt ? `<span class="block text-[10px] font-normal text-olive mt-0.5">Акція до ${escapeHtml(product.promoEndsAt)}</span>` : '';
    return `<span class="text-burgundy font-bold">${escapeHtml(product.price)}</span> <del class="product-old-price text-xs text-olive ml-1 font-normal">${escapeHtml(product.oldPrice)}</del>${until}`;
  }
  return `<span class="text-charcoal font-bold">${escapeHtml(product.price)}</span>`;
}

function formatProductSku(product) {
  return product.sku ? `Арт. ${escapeHtml(product.sku)}` : 'Артикул уточнюється';
}

const state = {
  currentPage: 'home',
  selectedProductId: 'lr-aloe-via-special-care',
  selectedImageIndex: 0,
  productTab: 'description',
  productQty: 1,
  accountTab: 'profile',
  activeFaqIndex: 0,
  customPortraitDataUrl: EVA_CONTACTS.portraitUrl || null,
  catalog: {
    search: '',
    category: 'all',
    promoCampaign: 'all',
    purpose: 'all',
    sort: 'popular',
    viewMode: 'grid'
  },
  cart: [],
  cartQuote: null,
  cartQuoteError: '',
  wishlist: ['lr-zeitgard-face'],
  checkout: {
    step: 1,
    contactByChannel: { instagram: '', telegram: '', phone: '' },
    contact: { firstName: '', lastName: '', channel: 'instagram', channelValue: '', email: '' },
    delivery: { city: '', type: 'branch', branch: '', cityRef: '', pointRef: '', manual: false },
    orderCompleted: false,
    lastOrderId: null
  },
  reviews: {
    activeSlide: 0
  },
  profile: { firstName: '', lastName: '', contact: '', email: '' },
  orders: [],
  savedAddresses: [],
  quiz: {
    step: 1,
    need: 'face-care',
    skinType: 'sensitive',
    goal: 'hydration',
    preferredCat: 'aloe-via'
  }
};

function getUrlForPage(page, subParam = null) {
  switch (page) {
    case 'catalog':
      return subParam && subParam !== 'all' ? `/catalog/?category=${encodeURIComponent(subParam)}` : '/catalog/';
    case 'product':
      return `/product/${encodeURIComponent(state.selectedProductId)}/`;
    case 'care-finder':
      return '/care-finder/';
    case 'about':
      return '/about/';
    case 'partnership':
      return '/partnership/';
    case 'checkout':
      return '/checkout/';
    case 'account':
      return subParam ? `/account/?tab=${encodeURIComponent(subParam)}` : '/account/';
    case 'design-system':
      return '/design-system/';
    default:
      return '/';
  }
}

function syncNavHighlight(page) {
  document.querySelectorAll('.nav-link').forEach(btn => {
    const active = btn.dataset.nav === page;
    btn.classList.toggle('border-burgundy', active);
    btn.classList.toggle('text-burgundy', active);
    btn.classList.toggle('border-transparent', !active);
  });
}

function lockPageScroll() {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function unlockPageScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

function closeAllOverlays() {
  ['mobile-menu', 'search-overlay', 'cart-drawer'].forEach(id => {
    document.getElementById(id)?.classList.remove('is-open');
  });
  ['consult-modal', 'quick-view-modal', 'review-modal', 'legal-modal', 'article-modal'].forEach(id => {
    document.getElementById(id)?.classList.remove('is-open');
  });
  toggleFloatingContact(false);
  unlockPageScroll();
}

function getPersonalMonogramSvg(sizeClass = 'w-14 h-14', tone = '#8C4F52') {
  return `
    <svg viewBox="0 0 96 96" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="44" stroke="${tone}" stroke-opacity="0.32" stroke-width="1"/>
      <circle cx="48" cy="48" r="39" stroke="#C6AD8B" stroke-opacity="0.45" stroke-width="0.8" stroke-dasharray="2 3"/>
      <path d="M24 68C32 58 40 54 48 54C56 54 64 58 72 68" stroke="${tone}" stroke-opacity="0.3" stroke-width="0.9"/>
      <text x="48" y="54" text-anchor="middle" fill="${tone}" font-family="'Playfair Display', Georgia, serif" font-size="27" font-weight="500" letter-spacing="1.5">ЄТ</text>
    </svg>
  `;
}

function getBotanicalCornerSvg(className = 'w-44 h-44', stroke = '#34483B') {
  return `
    <svg viewBox="0 0 220 220" class="${className} pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 202C44 134 94 82 178 44" stroke="${stroke}" stroke-width="1.15" stroke-linecap="round"/>
      <path d="M68 144C46 124 38 96 44 70C68 82 82 106 84 132" stroke="${stroke}" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M104 110C122 86 150 74 176 78C162 102 138 118 112 120" stroke="#8C4F52" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M136 82C122 60 120 38 128 18C146 32 154 54 148 76" stroke="#C6AD8B" stroke-width="1.05" stroke-linecap="round"/>
      <circle cx="186" cy="36" r="3" fill="#8C4F52" fill-opacity="0.45"/>
    </svg>
  `;
}

function getFemaleContourLineSvg(className = 'w-56 h-64') {
  return `
    <svg viewBox="0 0 240 280" class="${className} pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M126 32C86 34 62 66 64 112C66 146 82 174 106 190C114 195 116 212 104 232C94 248 76 258 56 262" stroke="#8C4F52" stroke-width="1.15" stroke-linecap="round"/>
      <path d="M118 52C146 54 166 78 164 112C162 136 148 156 132 164" stroke="#34483B" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M102 106C108 102 116 102 122 106M134 106C140 102 146 102 151 106" stroke="#292A26" stroke-width="1" stroke-linecap="round"/>
      <path d="M128 106C127 118 123 128 118 134C122 136 127 136 131 134" stroke="#292A26" stroke-width="1" stroke-linecap="round"/>
      <path d="M115 148C121 152 129 152 135 148" stroke="#8C4F52" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M156 168C178 156 196 132 202 104C178 112 162 132 156 158" stroke="#C6AD8B" stroke-width="1.05" stroke-linecap="round"/>
    </svg>
  `;
}

function handleMediaFallback(imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = '1';
  imgEl.style.display = 'none';
  const fallback = imgEl.nextElementSibling;
  if (fallback && fallback.dataset.mediaFallback !== undefined) {
    fallback.classList.remove('hidden');
  }
}

function getProductVisualHtml(product, compact = false, customImageUrl = null) {
  const imgSrc = customImageUrl || (product && product.imageUrl) || '';
  const categoryText = product ? escapeHtml(product.categoryLabel) : 'Категорія догляду';
  const fallbackSvg = compact ? `
    <div data-media-fallback class="${imgSrc ? 'hidden ' : ''}w-full h-full flex flex-col items-center justify-center p-2 text-center select-none">
      <svg viewBox="0 0 48 48" class="w-7 h-7 text-forest/70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
        <path d="M16 32C19 23 25 17 33 14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M22 26C19 23 18 19 20 15C24 17 26 21 26 25" stroke="#8C4F52" stroke-width="1.15" stroke-linecap="round"/>
      </svg>
    </div>
  ` : `
    <div data-media-fallback class="${imgSrc ? 'hidden ' : ''}w-full h-full flex flex-col items-center justify-center p-4 text-center select-none">
      <div class="relative w-36 h-44 rounded-t-[72px] rounded-b-2xl bg-ivory/75 border border-champagne/45 flex flex-col items-center justify-center px-3 py-4 shadow-2xs">
        <svg viewBox="0 0 120 120" class="w-16 h-16 mb-2" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="60" cy="60" r="48" stroke="#C6AD8B" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 4"/>
          <path d="M32 92C44 66 64 46 90 32" stroke="#34483B" stroke-width="1.35" stroke-linecap="round"/>
          <path d="M52 68C42 60 39 48 43 36C54 42 60 53 60 65" stroke="#34483B" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M68 54C76 44 87 40 97 43C90 54 80 61 68 62" stroke="#8C4F52" stroke-width="1.2" stroke-linecap="round"/>
          <circle cx="92" cy="29" r="3" fill="#8C4F52" fill-opacity="0.45"/>
        </svg>
        <p class="font-display italic text-sm text-charcoal leading-tight">${categoryText}</p>
        ${product && product.sku ? `<p class="text-[10px] text-olive mt-1">Арт. ${escapeHtml(product.sku)}</p>` : ''}
      </div>
    </div>
  `;

  if (imgSrc) {
    const widths = compact ? [160, 320] : [360, 640, 960];
    const sizesAttr = compact ? '96px' : '(max-width: 639px) 48vw, (max-width: 1023px) 45vw, 25vw';
    const srcset = cldSrcset(imgSrc, widths);
    return `
      <img
        src="${escapeHtml(imgSrc)}"
        ${srcset ? `srcset="${escapeHtml(srcset)}" sizes="${sizesAttr}"` : ''}
        alt="${escapeHtml(product ? product.name : 'Продукція догляду')}"
        loading="lazy"
        decoding="async"
        onload="this.classList.add('is-loaded')"
        onerror="handleMediaFallback(this)"
        class="media-fade w-full h-full object-cover"
      />
      ${fallbackSvg}
    `;
  }
  return fallbackSvg;
}

function handleOwnerPhotoUpload(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.customPortraitDataUrl = e.target.result;
    try {
      localStorage.setItem('eva_lr_custom_portrait', e.target.result);
    } catch (err) {}
    renderApp();
    showToast('Фотографію Єви додано');
  };
  reader.readAsDataURL(input.files[0]);
}

function getEvaEditorialPortraitHtml(variant = 'hero', options = {}) {
  const isAboutVariant = variant === 'about-home' || variant === 'about-page';
  const portraitSrc = state.customPortraitDataUrl && state.customPortraitDataUrl !== EVA_CONTACTS.portraitUrl
    ? state.customPortraitDataUrl
    : (isAboutVariant && EVA_CONTACTS.aboutPortraitUrl ? EVA_CONTACTS.aboutPortraitUrl : (state.customPortraitDataUrl || EVA_CONTACTS.portraitUrl));
  const hasPhoto = Boolean(portraitSrc);
  const inputId = `eva-photo-input-${variant}-${Math.random().toString(36).slice(2, 6)}`;

  if (options.clean) {
    const imgCropClass = options.cropVariant === 'about'
      ? 'w-full h-full object-cover object-center'
      : 'w-full h-full object-cover object-[50%_18%]';
    const isHero = variant === 'hero';
    const portraitSrcset = cldSrcset(portraitSrc, [420, 720, 1080], 'portrait');
    return `
      <div class="group relative w-full h-full select-none overflow-hidden rounded-[4px] border border-charcoal/12 bg-parchment/60">
        ${hasPhoto ? `
          <img
            src="${portraitSrc}"
            ${portraitSrcset ? `srcset="${escapeHtml(portraitSrcset)}" sizes="(max-width: 1023px) 92vw, 42vw"` : ''}
            alt="Єва - незалежна партнерка LR Health & Beauty в Україні"
            ${isHero ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}
            decoding="async"
            class="${imgCropClass}"
          />
        ` : `
          <div class="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-parchment via-ivory to-dusty-blush/50">
            <div class="opacity-20 absolute inset-0 flex items-center justify-center pointer-events-none">
              ${getFemaleContourLineSvg('w-44 h-52')}
            </div>
            <div class="relative z-10 space-y-2.5">
              <div class="mx-auto flex justify-center">${getPersonalMonogramSvg('w-14 h-14', '#7F3D42')}</div>
              <p class="font-display italic text-2xl text-charcoal">Єва</p>
            </div>
          </div>
        `}
      </div>
    `;
  }

  return `
    <div class="relative w-full h-full flex flex-col justify-between p-5 sm:p-7 select-none overflow-hidden">
      <svg viewBox="0 0 440 480" class="pointer-events-none absolute inset-0 w-full h-full object-cover" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="editorialBlushGlow-${variant}" cx="48%" cy="34%" r="62%">
            <stop offset="0%" stop-color="#FAF7F2"/>
            <stop offset="52%" stop-color="#E6D5D1"/>
            <stop offset="100%" stop-color="#F0E8DE"/>
          </radialGradient>
        </defs>
        <rect width="440" height="480" fill="url(#editorialBlushGlow-${variant})"/>
        <path d="M0 365C110 320 205 405 320 355C375 330 412 318 440 324V480H0V365Z" fill="#DCE3D8" fill-opacity="0.45"/>
        <path d="M58 480V196C58 106 126 38 220 38C314 38 382 106 382 196V480" stroke="#8C4F52" stroke-opacity="0.28" stroke-width="1.3"/>
        <path d="M78 480V202C78 124 140 62 220 62C300 62 362 124 362 202V480" fill="#F7F4EE" fill-opacity="0.62"/>
      </svg>

      <svg viewBox="0 0 440 480" class="botanical-draw pointer-events-none absolute inset-0 w-full h-full opacity-25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 390C64 292 114 218 184 176" stroke="#34483B" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M76 286C48 258 38 222 46 190C76 204 94 234 96 268" stroke="#34483B" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M402 350C374 268 326 206 266 168" stroke="#8C4F52" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M358 262C382 238 392 206 384 178C358 190 342 216 340 246" stroke="#C6AD8B" stroke-width="1.2" stroke-linecap="round"/>
      </svg>

      ${hasPhoto ? `
        <img src="${portraitSrc}" alt="Єва - незалежна партнерка LR Health & Beauty в Україні" class="absolute inset-x-8 sm:inset-x-12 bottom-0 top-12 w-[calc(100%-4rem)] sm:w-[calc(100%-6rem)] h-[calc(100%-3rem)] object-cover object-top rounded-t-[160px] border-x border-t border-champagne/40 shadow-sm" />
      ` : `
        <div class="relative z-10 my-auto mx-auto w-56 sm:w-64 h-64 sm:h-72 rounded-t-[130px] rounded-b-2xl bg-parchment/85 border border-champagne/55 flex flex-col items-center justify-center p-5 text-center shadow-xs">
          <div class="opacity-25 absolute inset-0 flex items-center justify-center">
            ${getFemaleContourLineSvg('w-44 h-52')}
          </div>
          <div class="relative z-10 space-y-2">
            <div class="mx-auto flex justify-center">
              ${getPersonalMonogramSvg('w-16 h-16', '#8C4F52')}
            </div>
            <p class="font-display italic text-2xl text-charcoal">Єва</p>
            <p class="text-[11px] text-olive leading-snug">Місце для портретної фотографії власниці</p>
            <label for="${inputId}" class="inline-block mt-1 px-3 py-1.5 rounded-full bg-ivory border border-burgundy/40 text-[10px] font-semibold text-burgundy hover:bg-burgundy hover:text-ivory transition cursor-pointer">
              + Підставити фото Єви
            </label>
            <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
          </div>
        </div>
      `}

      <div class="relative z-20 flex items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-[4px] bg-ivory/95 text-[11px] uppercase tracking-wider text-charcoal border border-hairline">
          Єва · LR Україна
        </span>
        ${hasPhoto ? `
          <label for="${inputId}" class="px-2.5 py-1 rounded-[4px] bg-ivory/90 border border-hairline text-[10px] font-medium text-burgundy hover:border-burgundy cursor-pointer">
            Змінити фото
          </label>
          <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
        ` : ''}
      </div>
    </div>
  `;
}

const UNAVAILABLE_PRODUCT_NOTICE = 'Недоступні товари видалено з кошика та обраного.';

function removeUnavailableProducts(slugs) {
  const removed = new Set(slugs);
  state.cart = state.cart.filter(item => !removed.has(item.productId));
  state.wishlist = state.wishlist.filter(id => !removed.has(id));
  persistDemoState();
  updateHeaderBadges();
  showToast(UNAVAILABLE_PRODUCT_NOTICE);
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem('eva_lr_state_v6') || localStorage.getItem('eva_lr_demo_state_v5');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const available = new Set(PRODUCTS.map(product => product.id));
    const removed = new Set();
    if (Array.isArray(parsed.wishlist)) {
      state.wishlist = parsed.wishlist.filter(id => {
        if (available.has(id)) return true;
        removed.add(id);
        return false;
      });
    }
    if (Array.isArray(parsed.cart)) {
      state.cart = parsed.cart.filter(item => {
        if (!Number.isInteger(item?.qty) || item.qty < 1) return false;
        if (available.has(item.productId)) return true;
        removed.add(item.productId);
        return false;
      }).map(({ productId, qty }) => ({ productId, qty: Math.min(qty, 999) }));
    }
    if (parsed.profile && typeof parsed.profile === 'object') {
      state.profile = { ...state.profile, ...parsed.profile };
      if (!state.checkout.contact.firstName && state.profile.firstName) state.checkout.contact.firstName = state.profile.firstName;
      if (!state.checkout.contact.lastName && state.profile.lastName) state.checkout.contact.lastName = state.profile.lastName;
      if (!state.checkout.contact.channelValue && state.profile.contact) state.checkout.contact.channelValue = state.profile.contact;
      if (!state.checkout.contact.email && state.profile.email) state.checkout.contact.email = state.profile.email;
    }
    if (Array.isArray(parsed.orders)) {
      state.orders = parsed.orders.slice(0, 30);
    }
    if (Array.isArray(parsed.savedAddresses)) {
      state.savedAddresses = parsed.savedAddresses.slice(0, 10);
    }
    if (DB_DATA?.fromDb && removed.size) removeUnavailableProducts(removed);
  } catch (err) {}
}

function persistDemoState() {
  try {
    localStorage.setItem('eva_lr_state_v6', JSON.stringify({
      wishlist: state.wishlist,
      cart: state.cart,
      profile: state.profile,
      orders: state.orders,
      savedAddresses: state.savedAddresses
    }));
  } catch (err) {}
}

function getConfiguredChannels() {
  const ch = EVA_CONTACTS.channels;
  const list = [];
  if (ch.instagramUrl) {
    list.push({
      id: 'instagram',
      label: 'Instagram',
      sub: ch.instagramHandle || 'Профіль Єви',
      href: ch.instagramUrl,
      external: true
    });
  }
  if (ch.tiktokUrl) {
    list.push({
      id: 'tiktok',
      label: 'TikTok',
      sub: ch.tiktokHandle || 'Канал Єви',
      href: ch.tiktokUrl,
      external: true
    });
  }
  if (ch.telegramUrl) {
    list.push({
      id: 'telegram',
      label: 'Telegram',
      sub: ch.telegramHandle || 'Написати в Telegram',
      href: ch.telegramUrl,
      external: true
    });
  }
  if (ch.email) {
    list.push({
      id: 'email',
      label: 'Email',
      sub: ch.email,
      href: `mailto:${ch.email}`,
      external: false
    });
  }
  if (ch.phone) {
    const cleanPhone = ch.phone.replace(/[^+\d]/g, '');
    list.push({
      id: 'phone',
      label: 'Телефон',
      sub: ch.phone,
      href: `tel:${cleanPhone}`,
      external: false
    });
  }
  return list;
}

function applyContactConfiguration() {
  const channels = getConfiguredChannels();

  const footerLinks = document.getElementById('footer-contact-links');
  if (footerLinks) {
    if (channels.length > 0) {
      footerLinks.innerHTML = channels.map(c => `
        <a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ivory/10 border border-ivory/15 text-xs text-ivory hover:bg-ivory/20 transition">
          <span>${escapeHtml(c.label)}</span>
          <span class="text-champagne">${c.external ? '↗' : ''}</span>
        </a>
      `).join('');
      footerLinks.classList.remove('hidden');
    } else {
      footerLinks.innerHTML = '';
      footerLinks.classList.add('hidden');
    }
  }

  const sellerMeta = document.getElementById('footer-seller-meta');
  if (sellerMeta) {
    const lines = [];
    if (EVA_CONTACTS.legal.fopRegistrationDetails) {
      lines.push(`<p>ФОП: ${escapeHtml(EVA_CONTACTS.legal.fopRegistrationDetails)}</p>`);
    }
    if (EVA_CONTACTS.channels.email) {
      lines.push(`<p>Email: <a href="mailto:${escapeHtml(EVA_CONTACTS.channels.email)}" class="underline hover:text-ivory">${escapeHtml(EVA_CONTACTS.channels.email)}</a></p>`);
    }
    if (EVA_CONTACTS.channels.phone) {
      lines.push(`<p>Тел.: <a href="tel:${escapeHtml(EVA_CONTACTS.channels.phone.replace(/[^+\d]/g, ''))}" class="underline hover:text-ivory">${escapeHtml(EVA_CONTACTS.channels.phone)}</a></p>`);
    }
    sellerMeta.innerHTML = lines.join('');
  }

  const floatingLinks = document.getElementById('floating-direct-links');
  if (floatingLinks) {
    if (channels.length > 0) {
      floatingLinks.innerHTML = channels.map(c => `
        <a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} role="menuitem" class="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-hairline bg-parchment/50 text-charcoal hover:border-burgundy transition text-xs font-medium">
          <div>
            <span class="block font-semibold">${escapeHtml(c.label)}</span>
            <span class="text-[10px] text-olive">${escapeHtml(c.sub)}</span>
          </div>
          <span class="text-burgundy">${c.external ? '↗' : '→'}</span>
        </a>
      `).join('');
      floatingLinks.classList.remove('hidden');
    } else {
      floatingLinks.innerHTML = '';
      floatingLinks.classList.add('hidden');
    }
  }

  const modalDirect = document.getElementById('modal-direct-channels');
  if (modalDirect) {
    if (channels.length > 0) {
      modalDirect.innerHTML = channels.map(c => `
        <a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="px-3.5 py-2 rounded-xl border border-burgundy/40 text-burgundy text-xs font-semibold hover:bg-burgundy-soft transition inline-flex items-center gap-1.5">
          <span>${escapeHtml(c.label)}</span>
          <span>${c.external ? '↗' : ''}</span>
        </a>
      `).join('');
      modalDirect.classList.remove('hidden');
    } else {
      modalDirect.innerHTML = '';
      modalDirect.classList.add('hidden');
    }
  }
}

function openLegalModal(docType) {
  closeAllOverlays();
  const modal = document.getElementById('legal-modal');
  const content = document.getElementById('legal-modal-content');
  const ch = EVA_CONTACTS.channels;
  const legal = EVA_CONTACTS.legal;
  const channels = getConfiguredChannels();

  let title = '';
  let badge = 'Правова інформація';
  let body = '';

  if (docType === 'seller') {
    badge = 'Відомості про продавця';
    title = 'Інформація про продавця';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <div class="p-4 rounded-2xl surface-card-parchment space-y-2 text-xs sm:text-sm">
          <p><span class="text-olive">ПІБ:</span> <strong class="text-charcoal">${escapeHtml(legal.entrepreneurName)}</strong></p>
          <p><span class="text-olive">Статус:</span> <strong class="text-charcoal">${escapeHtml(EVA_CONTACTS.partnerStatus)}</strong></p>
          ${legal.fopRegistrationDetails ? `<p><span class="text-olive">Реєстраційні реквізити ФОП:</span> <strong class="text-charcoal">${escapeHtml(legal.fopRegistrationDetails)}</strong></p>` : ''}
          ${legal.fopRegistrationAddress ? `<p><span class="text-olive">Адреса реєстрації:</span> <strong class="text-charcoal">${escapeHtml(legal.fopRegistrationAddress)}</strong></p>` : ''}
          ${ch.email ? `<p><span class="text-olive">Контактний email:</span> <a href="mailto:${escapeHtml(ch.email)}" class="text-burgundy underline">${escapeHtml(ch.email)}</a></p>` : ''}
          ${ch.phone ? `<p><span class="text-olive">Контактний телефон:</span> <a href="tel:${escapeHtml(ch.phone.replace(/[^+\d]/g, ''))}" class="text-burgundy underline">${escapeHtml(ch.phone)}</a></p>` : ''}
        </div>
        ${channels.length > 0 ? `
          <div class="pt-1 flex flex-wrap gap-2">
            ${channels.map(c => `<a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="px-3 py-1.5 rounded-lg border border-hairline bg-ivory text-xs text-charcoal hover:border-burgundy transition">${escapeHtml(c.label)}: ${escapeHtml(c.sub)}</a>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  } else if (docType === 'delivery') {
    badge = 'Оформлення та доставка';
    title = 'Умови доставки та оплати';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <p>Наявність продукції, актуальна роздрібна вартість за каталогом LR та зручний спосіб доставки (Нова Пошта або Укрпошта) уточнюються особисто з Євою Таран після отримання запиту на замовлення.</p>
        <p>Після узгодження деталей Єва оформлює замовлення через офіційний партнерський кабінет LR Health & Beauty в Україні та супроводжує доставку до отримання.</p>
      </div>
    `;
  } else if (docType === 'privacy') {
    badge = 'Персональні дані';
    title = 'Політика конфіденційності';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <p>Контактні дані, залишені у формах консультації, замовлення або відгуків на сайті ${escapeHtml(EVA_CONTACTS.ownerFullName)} (ім’я, обраний канал зв’язку, дані доставки та опис запиту), використовуються виключно для зворотного зв’язку та виконання замовлення Євою Таран.</p>
        <p>Персональні дані та відповіді у підборі догляду не передаються третім особам і не надсилаються в рекламні сервіси.</p>
      </div>
    `;
  } else {
    badge = 'Правила сервісу';
    title = 'Умови користування та продажу';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <p>Цей сайт є персональним простором ${escapeHtml(EVA_CONTACTS.ownerFullName)} (${escapeHtml(EVA_CONTACTS.partnerStatus)}).</p>
        <p>Оформлення запиту на замовлення або консультацію не передбачає автоматичного списання коштів чи автоматичної реєстрації партнерів. Остаточні умови замовлення, наявність та спосіб оплати погоджуються особисто.</p>
      </div>
    `;
  }

  content.innerHTML = `
    <button onclick="closeLegalModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <span class="inline-block px-2.5 py-1 rounded bg-burgundy-soft text-burgundy text-[11px] font-semibold uppercase tracking-wider">${badge}</span>
    <h3 class="font-display text-3xl text-charcoal mt-2 mb-4">${title}</h3>
    ${body}
    <div class="pt-5 mt-5 border-t border-hairline flex justify-end">
      <button onclick="closeLegalModal()" class="px-5 py-2.5 rounded-xl border border-charcoal text-xs font-medium text-charcoal hover:bg-charcoal hover:text-ivory transition">Закрити</button>
    </div>
  `;
  modal.classList.add('is-open');
}

function closeLegalModal() {
  document.getElementById('legal-modal').classList.remove('is-open');
  unlockPageScroll();
}

function toggleFloatingContact(forceState = null) {
  const menu = document.getElementById('floating-contact-menu');
  const trigger = document.getElementById('floating-contact-trigger');
  if (!menu || !trigger) return;
  const shouldOpen = forceState !== null ? forceState : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  trigger.setAttribute('aria-expanded', String(shouldOpen));
}

function showToast(msg) {
  const toast = document.getElementById('toast-notification');
  const text = document.getElementById('toast-message');
  text.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

function updateHeaderBadges(animateCart = false) {
  const cartBadge = document.getElementById('cart-badge');
  const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
  cartBadge.textContent = totalItems;
  cartBadge.classList.toggle('hidden', totalItems === 0);

  if (animateCart) {
    cartBadge.classList.remove('badge-pop');
    void cartBadge.offsetWidth;
    cartBadge.classList.add('badge-pop');
  }

  const wishBadge = document.getElementById('wishlist-badge');
  wishBadge.textContent = state.wishlist.length;
  wishBadge.classList.toggle('hidden', state.wishlist.length === 0);
}

function openMobileMenu() {
  closeAllOverlays();
  document.getElementById('mobile-menu').classList.add('is-open');
}

function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('is-open');
  unlockPageScroll();
}

function openSearchOverlay() {
  closeAllOverlays();
  document.getElementById('search-overlay').classList.add('is-open');
  setTimeout(() => document.getElementById('quick-search-input')?.focus(), 50);
}

function closeSearchOverlay() {
  document.getElementById('search-overlay').classList.remove('is-open');
  unlockPageScroll();
}

function handleQuickSearch(query) {
  const container = document.getElementById('quick-search-results');
  const q = query.trim().toLowerCase();
  if (!q) {
    container.innerHTML = '';
    return;
  }
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.series.toLowerCase().includes(q) ||
    p.categoryLabel.toLowerCase().includes(q)
  );
  if (matches.length === 0) {
    container.innerHTML = `<p class="text-sm text-olive py-2">За запитом «${escapeHtml(query)}» позицій не знайдено.</p>`;
    return;
  }
  container.innerHTML = matches.map(p => `
    <button onclick="closeSearchOverlay(); openProduct(${inlineArgument(p.id)})" class="flex items-center gap-3 p-2.5 rounded-xl surface-card-ivory hover:border-burgundy text-left transition">
      <div class="w-11 h-11 rounded-lg placeholder-art shrink-0 overflow-hidden">${getProductVisualHtml(p, true)}</div>
      <div class="min-w-0">
        <p class="text-xs font-medium text-charcoal truncate">${escapeHtml(p.name)}</p>
        <p class="text-[11px] text-olive">${escapeHtml(p.categoryLabel)} · ${formatProductPrice(p)}</p>
      </div>
    </button>
  `).join('');
}

function applySearchAndGo(term) {
  closeSearchOverlay();
  state.catalog.search = term;
  state.catalog.category = 'all';
  navigate('catalog');
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function inlineArgument(value) {
  return escapeHtml(JSON.stringify(String(value)));
}

function isWebLink(value) {
  return /^https?:\/\//i.test(value || '');
}

let revealObserver = null;
let counterObserver = null;

function animateCounter(el) {
  if (!el || el.dataset.counted === '1') return;
  el.dataset.counted = '1';
  const target = parseInt(el.dataset.counter, 10) || 0;
  const suffix = el.dataset.suffix || '';
  const duration = 950;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = `${current}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = `${target}${suffix}`;
    }
  }
  requestAnimationFrame(tick);
}

function initScrollMotion() {
  if (revealObserver) revealObserver.disconnect();
  if (counterObserver) counterObserver.disconnect();

  const revealEls = document.querySelectorAll('[data-reveal]');
  const counterEls = document.querySelectorAll('[data-counter]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const parentIndexMap = new WeakMap();
  revealEls.forEach(el => {
    const parent = el.parentElement;
    const idx = parent ? (parentIndexMap.get(parent) || 0) : 0;
    if (parent) parentIndexMap.set(parent, idx + 1);
    el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 90}ms`);
  });

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-revealed'));
    counterEls.forEach(el => {
      const target = parseInt(el.dataset.counter, 10) || 0;
      el.textContent = `${target}${el.dataset.suffix || ''}`;
    });
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.remove('reveal-pending');
      el.classList.add('is-revealed');
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.08 });

  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-revealed');
    } else {
      el.classList.add('reveal-pending');
      revealObserver.observe(el);
    }
  });

  counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  counterEls.forEach(el => {
    el.dataset.counted = '0';
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      animateCounter(el);
    } else {
      el.textContent = `0${el.dataset.suffix || ''}`;
      counterObserver.observe(el);
    }
  });

  setTimeout(() => {
    document.querySelectorAll('[data-reveal].reveal-pending').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        el.classList.remove('reveal-pending');
        el.classList.add('is-revealed');
      }
    });
  }, 650);
}

function updateHeaderTheme() {
  const header = document.getElementById('main-header');
  if (!header) return;
  const y = window.scrollY || 0;
  header.classList.toggle('header-scrolled', y > 40);

  const headerInner = document.getElementById('header-inner');
  let probeY = 58;
  if (headerInner && typeof headerInner.getBoundingClientRect === 'function') {
    const nr = headerInner.getBoundingClientRect();
    if (nr.height > 0) probeY = Math.round(nr.top + nr.height * 0.5);
  }

  const darkSections = document.querySelectorAll('section.scrim-dark, section.scrim-sage, .page-view.scrim-dark, .page-view.scrim-sage, [data-dark-section="true"], footer');
  let overDark = false;
  let measuredAny = false;

  darkSections.forEach(el => {
    if (typeof el.getBoundingClientRect !== 'function') return;
    const rect = el.getBoundingClientRect();
    if (rect.height > 0) {
      measuredAny = true;
      if (rect.top <= probeY && rect.bottom >= probeY) {
        overDark = true;
      }
    }
  });

  if (!measuredAny && y <= 40) {
    const darkTopPages = ['home', 'partnership', 'care-finder'];
    overDark = darkTopPages.includes(state.currentPage);
  }

  header.classList.toggle('header-over-dark', overDark);
}

function updateScrollSpyNav() {
  const footer = document.getElementById('footer-contacts');
  if (footer) {
    const fRect = footer.getBoundingClientRect();
    if (fRect.top <= window.innerHeight * 0.55) {
      syncNavHighlight('contacts');
      return;
    }
  }
  if (state.currentPage === 'home') {
    const reviews = document.getElementById('reviews-section');
    if (reviews) {
      const rRect = reviews.getBoundingClientRect();
      if (rRect.top <= 160 && rRect.bottom >= 160) {
        syncNavHighlight('reviews');
        return;
      }
    }
  }
  syncNavHighlight(state.currentPage);
}

function handleWindowScroll() {
  const y = window.scrollY || 0;
  updateHeaderTheme();
  updateScrollSpyNav();

  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }

  const backTop = document.getElementById('back-to-top-btn');
  if (backTop) {
    backTop.classList.toggle('is-visible', y > 420);
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.08;
      el.style.transform = `translate3d(0, ${Math.round(y * speed)}px, 0)`;
    });
  }
}

function trackAnalyticsPageView(page, targetUrl) {
  // Суворе правило приватності: ніколи не передаємо відповіді Care Finder чи дані форм.
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: targetUrl,
        page_title: document.title
      });
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
      if (page === 'product' && state.selectedProductId) {
        window.fbq('track', 'ViewContent', {
          content_type: 'product',
          content_ids: [state.selectedProductId]
        });
      }
    }
  } catch (err) {}
}

function navigate(page, subParam = null, pushHistory = true, scrollTop = true) {
  if (state.currentPage === 'checkout') {
    captureCheckoutContact();
    saveCheckoutDraft();
  }
  closeAllOverlays();
  const targetUrl = getUrlForPage(page, subParam);

  // Якщо цільова сторінка має власний бандл JS/CSS (home.js або care_finder.js) і він не завантажений - реальний перехід по URL
  if (page === 'home' && typeof window.renderHomePage !== 'function') {
    window.location.href = targetUrl;
    return;
  }
  if (page === 'care-finder' && typeof window.renderCareFinderPage !== 'function') {
    window.location.href = targetUrl;
    return;
  }

  state.currentPage = page;
  if (page === 'account' && subParam) state.accountTab = subParam;
  if (page === 'catalog' && subParam) {
    state.catalog.category = CATEGORIES.some(category => category.id === subParam) ? subParam : 'all';
  }
  if (page === 'checkout') {
    refreshCartQuote();
    if (state.checkout.orderCompleted) state.checkout.step = 1;
    state.checkout.orderCompleted = false;
  }

  syncNavHighlight(page);
  renderApp();

  if (pushHistory && window.history && typeof window.history.pushState === 'function') {
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.pushState({ page, subParam, productId: state.selectedProductId }, '', targetUrl);
    }
  }
  trackAnalyticsPageView(page, targetUrl);

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function scrollToSection(id) {
  closeAllOverlays();
  const navKey = id === 'reviews-section' ? 'reviews' : (id === 'footer-contacts' ? 'contacts' : state.currentPage);
  if (state.currentPage !== 'home' && id !== 'footer-contacts') {
    if (typeof window.renderHomePage !== 'function') {
      window.location.href = `/#${encodeURIComponent(id)}`;
      return;
    }
    navigate('home', null, true, false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      syncNavHighlight(navKey);
    });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    syncNavHighlight(navKey);
  }
}

function openProduct(productId) {
  state.selectedProductId = productId;
  state.selectedImageIndex = 0;
  state.productTab = 'description';
  state.productQty = 1;
  navigate('product');
}

function addToCart(productId, qty = 1, triggerBtn = null) {
  const existing = state.cart.find(i => i.productId === productId);
  if (existing) {
    existing.qty = Math.min(999, existing.qty + qty);
  } else {
    state.cart.push({ productId, qty });
  }
  persistDemoState();
  updateHeaderBadges(true);
  refreshCartQuote();

  if (triggerBtn) {
    const originalText = triggerBtn.dataset.originalLabel || triggerBtn.textContent.trim();
    triggerBtn.dataset.originalLabel = originalText;
    triggerBtn.textContent = '✓ Додано';
    setTimeout(() => {
      triggerBtn.textContent = originalText;
    }, 1100);
  }

  const prod = PRODUCTS.find(p => p.id === productId);
  showToast(`Додано до кошика: ${prod ? prod.name : 'Товар'}`);
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex(i => i.productId === productId);
  if (idx === -1) return;
  state.cart[idx].qty = Math.min(999, state.cart[idx].qty + delta);
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  persistDemoState();
  updateHeaderBadges();
  refreshCartQuote();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.productId !== productId);
  persistDemoState();
  updateHeaderBadges();
  refreshCartQuote();
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const nowSaved = idx === -1;
  if (nowSaved) {
    state.wishlist.push(productId);
    showToast('Додано до списку обраного');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Видалено зі списку обраного');
  }
  persistDemoState();
  updateHeaderBadges();

  if (state.currentPage === 'account' && state.accountTab === 'wishlist') {
    renderApp();
    return;
  }

  document.querySelectorAll(`[data-wishlist-btn="${productId}"]`).forEach(btn => {
    const svg = btn.querySelector('svg');
    if (svg) {
      svg.setAttribute('fill', nowSaved ? 'currentColor' : 'none');
      btn.classList.toggle('text-burgundy', nowSaved);
      btn.classList.toggle('opacity-100', nowSaved);
      btn.classList.toggle('text-charcoal', !nowSaved);
      btn.classList.toggle('opacity-85', !nowSaved);
    } else {
      btn.classList.toggle('text-burgundy', nowSaved);
      btn.classList.toggle('bg-burgundy-soft', nowSaved);
      btn.classList.toggle('text-charcoal', !nowSaved);
    }
  });
}

function openCartDrawer() {
  closeAllOverlays();
  document.getElementById('cart-drawer').classList.add('is-open');
  refreshCartQuote();
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('is-open');
  unlockPageScroll();
}

let cartQuoteRequest;
let cartQuoteTimer;

function updateCartPricingViews() {
  renderCartDrawer();
  const summary = document.getElementById('checkout-cart-summary');
  if (summary) summary.innerHTML = renderCheckoutCartSummary();
}

async function refreshCartQuote() {
  cartQuoteRequest?.abort();
  clearTimeout(cartQuoteTimer);
  state.cartQuote = null;
  state.cartQuoteError = '';
  updateCartPricingViews();
  if (!state.cart.length) return;

  const request = new AbortController();
  cartQuoteRequest = request;
  try {
    const response = await fetch('/api/cart/quote/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCsrfToken() },
      body: JSON.stringify({ items: state.cart }),
      signal: request.signal
    });
    const data = await response.json();
    if (request.signal.aborted) return;
    if (Array.isArray(data.unavailable) && data.unavailable.length) {
      removeUnavailableProducts(data.unavailable);
      return refreshCartQuote();
    }
    if (!response.ok || !data.ok) {
      state.cartQuoteError = data.error || 'Не вдалося розрахувати суми кошика.';
    } else {
      state.cartQuote = data.quote;
      cartQuoteTimer = setTimeout(refreshCartQuote, Math.max(100, data.quote.refreshInMs + 100));
    }
  } catch (error) {
    if (request.signal.aborted) return;
    state.cartQuoteError = 'Не вдалося оновити ціни. Перевірте з’єднання.';
  }
  updateCartPricingViews();
}

function renderCartTotals(quote) {
  if (!quote) {
    return state.cartQuoteError
      ? `<p role="alert" class="text-terracotta">${escapeHtml(state.cartQuoteError)}</p>
         <button type="button" onclick="refreshCartQuote()" class="underline">Оновити ціни</button>`
      : '<p role="status">Розраховуємо суму…</p>';
  }
  return `
    <div class="flex justify-between gap-3 font-medium text-charcoal">
      <span>${quote.incomplete ? 'Неповна сума' : 'Загальна сума'}</span>
      <strong>${escapeHtml(quote.total)}</strong>
    </div>
    ${quote.savings ? `<p class="text-forest">Ви економите ${escapeHtml(quote.savings)}</p>` : ''}
    ${quote.incomplete ? '<p class="text-xs text-olive">Сума враховує лише товари з відомою ціною.</p>' : ''}
  `;
}

function renderCartLinePrice(line) {
  if (!line) return '';
  return `
    <p class="text-xs text-olive mt-1">${formatProductPrice(line)}</p>
    ${line.subtotal && line.qty > 1 ? `<p class="text-xs font-medium mt-1">За ${line.qty} шт.: ${escapeHtml(line.subtotal)}</p>` : ''}
    ${line.promoGift ? `<p class="text-xs text-forest mt-1"><strong>Подарунок:</strong> ${escapeHtml(line.promoGift)}${line.qty > 1 ? ` × ${line.qty} шт.` : ''}</p>` : ''}
  `;
}

function renderCheckoutCartSummary(quote = state.cartQuote) {
  const items = quote?.items || state.cart;
  return `
    <div class="divide-y divide-hairline">
      ${items.map(item => {
        const name = item.name || PRODUCTS.find(p => p.id === item.productId)?.name;
        if (!name) return '';
        return `
          <div class="py-3 text-xs">
            <p class="font-medium text-charcoal">${escapeHtml(name)}</p>
            <p class="text-olive mt-0.5">Кількість: ${item.qty} шт.</p>
            ${renderCartLinePrice(quote ? item : null)}
          </div>
        `;
      }).join('')}
    </div>
    <div class="pt-3 border-t border-hairline space-y-1.5 text-sm" aria-live="polite">
      ${quote ? `<p class="text-xs text-olive">Кількість товарів: ${quote.units} шт.</p>` : ''}
      ${renderCartTotals(quote)}
    </div>
  `;
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-drawer-footer');
  const countEl = document.getElementById('cart-drawer-count');
  const unitsEl = document.getElementById('cart-total-units');

  const totalUnits = state.cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = `Кількість товарів: ${totalUnits} шт.`;
  unitsEl.textContent = `${totalUnits} шт.`;

  if (state.cart.length === 0) {
    footer.classList.add('hidden');
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
        <p class="font-display text-2xl text-charcoal">Кошик поки порожній</p>
        <p class="text-sm text-olive">Оберіть засоби у каталозі або скористайтеся підбором догляду.</p>
        <button onclick="closeCartDrawer(); navigate('catalog')" class="px-6 py-3 rounded-xl bg-burgundy text-ivory text-xs uppercase tracking-wider font-medium">
          Перейти до каталогу
        </button>
      </div>
    `;
    return;
  }

  footer.classList.remove('hidden');
  document.getElementById('cart-totals').innerHTML = renderCartTotals(state.cartQuote);
  container.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.productId);
    if (!p) return '';
    return `
      <div class="flex gap-4 p-3.5 rounded-xl surface-card-parchment">
        <div onclick="closeCartDrawer(); openProduct(${inlineArgument(p.id)})" class="w-16 h-20 rounded-lg placeholder-art shrink-0 cursor-pointer overflow-hidden">
          ${getProductVisualHtml(p, true)}
        </div>
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 onclick="closeCartDrawer(); openProduct(${inlineArgument(p.id)})" class="text-sm font-medium text-charcoal leading-snug cursor-pointer hover:text-burgundy">${escapeHtml(p.name)}</h4>
              <button onclick="removeFromCart(${inlineArgument(p.id)})" aria-label="Видалити" class="w-9 h-9 -mr-1.5 -mt-1.5 flex items-center justify-center rounded-lg text-olive hover:text-terracotta hover:bg-sand/50 transition shrink-0">✕</button>
            </div>
            ${renderCartLinePrice(state.cartQuote?.items.find(line => line.productId === item.productId))}
          </div>
          <div class="flex items-center justify-between gap-2 mt-3">
            <div class="inline-flex items-center border border-hairline rounded-lg bg-ivory">
              <button onclick="updateCartQty(${inlineArgument(p.id)}, -1)" aria-label="Зменшити кількість" class="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-sand/60 rounded-l-lg">−</button>
              <span class="w-8 text-center text-xs font-medium tabular-nums">${item.qty}</span>
              <button onclick="updateCartQty(${inlineArgument(p.id)}, 1)" aria-label="Збільшити кількість" class="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-sand/60 rounded-r-lg">+</button>
            </div>
            <span class="text-[10px] text-olive">${formatProductSku(p)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

const CHANNEL_LABELS = {
  instagram: 'Instagram Direct',
  telegram: 'Telegram',
  phone: 'Телефонний дзвінок'
};

function getSelectedRadioValue(name, fallback = 'instagram') {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : fallback;
}

function updateConsultChannelField() {
  const channel = getSelectedRadioValue('consult-channel', 'instagram');
  ['instagram', 'telegram', 'phone'].forEach(ch => {
    const box = document.getElementById(`consult-field-${ch}`);
    const input = document.getElementById(`consult-${ch}`);
    const err = document.getElementById(`err-consult-${ch}`);
    if (box) box.classList.toggle('hidden', ch !== channel);
    if (input && ch !== channel) input.classList.remove('input-error');
    if (err && ch !== channel) err.classList.add('hidden');
  });
}

function openConsultModal(options = {}) {
  closeAllOverlays();
  const config = typeof options === 'string' ? { type: 'consultation', context: options } : options;

  const typeSelect = document.getElementById('consult-type');
  const contextInput = document.getElementById('consult-context');
  const contextBanner = document.getElementById('consult-context-banner');
  const contextText = document.getElementById('consult-context-text');
  const noteInput = document.getElementById('consult-note');

  if (typeSelect && config.type) typeSelect.value = config.type;
  const contextValue = config.context || '';
  contextInput.value = contextValue;

  if (contextValue) {
    contextBanner.classList.remove('hidden');
    contextText.textContent = contextValue;
  } else {
    contextBanner.classList.add('hidden');
    contextText.textContent = '';
  }

  noteInput.value = config.prefillNote || '';
  updateConsultChannelField();
  document.getElementById('consult-form-wrapper').classList.remove('hidden');
  document.getElementById('consult-success-state').classList.add('hidden');
  document.getElementById('err-consult-server')?.classList.add('hidden');

  document.getElementById('consult-modal').classList.add('is-open');
  mountTurnstile('consult-turnstile');
  setTimeout(() => document.getElementById('consult-name')?.focus(), 50);
}

function closeConsultModal() {
  document.getElementById('consult-modal').classList.remove('is-open');
  unlockPageScroll();
}

async function submitConsultForm(e) {
  e.preventDefault();
  const nameInput = document.getElementById('consult-name');
  const typeSelect = document.getElementById('consult-type');
  const noteInput = document.getElementById('consult-note');
  const contextInput = document.getElementById('consult-context');
  const honeypotInput = document.getElementById('consult-website');
  const channel = getSelectedRadioValue('consult-channel', 'instagram');
  const channelInput = document.getElementById(`consult-${channel}`);
  const channelErr = document.getElementById(`err-consult-${channel}`);
  const privacyInput = document.getElementById('consult-privacy');
  const serverErr = document.getElementById('err-consult-server');
  const submitBtn = document.getElementById('consult-submit-btn');

  let valid = true;
  if (!nameInput.value.trim()) {
    nameInput.classList.add('input-error');
    document.getElementById('err-consult-name').classList.remove('hidden');
    valid = false;
  } else {
    nameInput.classList.remove('input-error');
    document.getElementById('err-consult-name').classList.add('hidden');
  }

  if (!channelInput || !channelInput.value.trim()) {
    channelInput?.classList.add('input-error');
    channelErr?.classList.remove('hidden');
    valid = false;
  } else {
    channelInput.classList.remove('input-error');
    channelErr?.classList.add('hidden');
  }

  if (!privacyInput.checked) {
    document.getElementById('err-consult-privacy').classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('err-consult-privacy').classList.add('hidden');
  }

  if (!valid) return;

  if (serverErr) serverErr.classList.add('hidden');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const resp = await fetch('/api/consult/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({
        topic: typeSelect ? typeSelect.value : 'consultation',
        name: nameInput.value.trim(),
        channel,
        contact_value: channelInput.value.trim(),
        note: noteInput ? noteInput.value.trim() : '',
        context: contextInput ? contextInput.value.trim() : '',
        privacy_consent: true,
        website: honeypotInput ? honeypotInput.value : '',
        cf_turnstile_response: getTurnstileToken('consult-turnstile')
      })
    });
    const res = await resp.json();
    if (!resp.ok || !res.ok) {
      if (serverErr) {
        serverErr.textContent = res.error || 'Не вдалося надіслати запит. Спробуйте ще раз.';
        serverErr.classList.remove('hidden');
      }
      return;
    }

    const successText = document.getElementById('consult-success-text');
    if (successText) {
      successText.innerHTML = `Запит збережено. Обраний спосіб зв’язку: <strong class="text-charcoal">${CHANNEL_LABELS[channel]}</strong> (${escapeHtml(channelInput.value.trim())}). Єва зв’яжеться з вами особисто.`;
    }
    document.getElementById('consult-form-wrapper').classList.add('hidden');
    document.getElementById('consult-success-state').classList.remove('hidden');
    showToast(`Запит надіслано (${CHANNEL_LABELS[channel]})`);
  } catch (err) {
    if (serverErr) {
      serverErr.textContent = 'Помилка з’єднання. Перевірте інтернет і спробуйте ще раз.';
      serverErr.classList.remove('hidden');
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function openQuickView(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  closeAllOverlays();
  const modal = document.getElementById('quick-view-modal');
  const content = document.getElementById('quick-view-content');

  content.innerHTML = `
    <button onclick="closeQuickView()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
      <div class="sm:col-span-5 aspect-[4/5] rounded-2xl placeholder-art border border-hairline overflow-hidden relative flex items-center justify-center">
        ${getProductVisualHtml(p)}
      </div>
      <div class="sm:col-span-7 space-y-4">
        <div class="text-xs text-olive">
          <span class="text-burgundy font-semibold uppercase tracking-wider">${escapeHtml(p.categoryLabel)}</span> · <span>${formatProductSku(p)}</span>
        </div>
        <h3 class="font-display text-3xl text-charcoal leading-tight">${escapeHtml(p.name)}</h3>
        <p class="text-sm text-olive leading-relaxed">${escapeHtml(p.shortDesc)}</p>
        <div class="p-3.5 rounded-xl bg-parchment/80 border border-hairline space-y-1">
          <p class="text-sm font-semibold text-charcoal">${formatProductPrice(p)}</p>
          <p class="text-[11px] text-olive">${AVAILABILITY_NOTE}</p>
        </div>
        <div class="pt-1 flex flex-col sm:flex-row gap-2.5">
          <button onclick="addToCart(${inlineArgument(p.id)}, 1, this)" class="flex-1 py-3.5 px-5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
            Додати до кошика
          </button>
          <button onclick="closeQuickView(); openProduct(${inlineArgument(p.id)})" class="py-3.5 px-5 rounded-xl border border-charcoal text-charcoal text-xs font-medium hover:bg-sand transition">
            Детальніше
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('is-open');
}

function closeQuickView() {
  document.getElementById('quick-view-modal').classList.remove('is-open');
  unlockPageScroll();
}

function openPromoCatalog(campaignId = 'all') {
  state.catalog.category = 'promo';
  state.catalog.promoCampaign = campaignId || 'all';
  state.catalog.search = '';
  state.catalog.purpose = 'all';
  navigate('catalog', 'promo');
}

function renderPromoBannersAfter(sectionId) {
  const banners = PROMO_BANNERS.filter(b => b.enabled && b.afterSection === sectionId);
  if (banners.length === 0) return '';
  return banners.map(b => `
    <section data-dark-section="true" class="relative bg-[#1F1A1C] py-5 sm:py-6 overflow-hidden">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-reveal
          onclick="openPromoCatalog(${inlineArgument(b.campaignId)})"
          role="button"
          tabindex="0"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPromoCatalog(${inlineArgument(b.campaignId)});}"
          class="group relative cursor-pointer rounded-md overflow-hidden border border-white/20 min-h-[152px] sm:min-h-[172px] flex items-center hover:border-champagne transition"
        >
          <img
            src="${escapeHtml(b.imageUrl)}"
            ${cldSrcset(b.imageUrl, [640, 1024, 1400]) ? `srcset="${escapeHtml(cldSrcset(b.imageUrl, [640, 1024, 1400]))}" sizes="95vw"` : ''}
            alt="${escapeHtml(b.title)}"
            loading="lazy"
            decoding="async"
            onload="this.classList.add('is-loaded')"
            onerror="this.style.display='none'"
            class="media-fade absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition duration-700"
          />
          <div class="absolute inset-0 transition duration-300" style="background: linear-gradient(90deg, rgba(28, 22, 24, 0.82) 0%, rgba(28, 22, 24, 0.66) 46%, rgba(28, 22, 24, 0.18) 78%, rgba(28, 22, 24, 0) 100%);"></div>
          <div class="relative z-10 w-full p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
            <div class="space-y-1.5 max-w-2xl">
              <span class="editorial-kicker text-champagne">${escapeHtml(b.tag)}</span>
              <h3 class="font-display text-2xl sm:text-3xl text-white leading-tight drop-shadow-xs">${escapeHtml(b.title)}</h3>
              <p class="text-xs sm:text-sm text-white/95 font-medium leading-snug drop-shadow-xs">${escapeHtml(b.subtitle)}</p>
            </div>
            <span class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-ivory text-charcoal text-xs font-bold group-hover:bg-champagne transition shrink-0 self-start md:self-auto">
              <span>${escapeHtml(b.ctaLabel)}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  `).join('');
}

function renderProductCard(product, mode = 'grid') {
  const isSaved = state.wishlist.includes(product.id);
  const hasPromo = Boolean(product.hasPromo || product.oldPrice || (Array.isArray(product.promoCampaigns) && product.promoCampaigns.length > 0));
  const hoverImg = (Array.isArray(product.gallery) && product.gallery.length > 1) ? product.gallery[1] : '';

  if (mode === 'list') {
    return `
      <article data-reveal class="group py-4 border-b border-charcoal/15 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
        <div onclick="openProduct(${inlineArgument(product.id)})" class="w-full sm:w-32 h-32 rounded-[4px] bg-[#E8E1D5] shrink-0 cursor-pointer relative overflow-hidden">
          ${getProductVisualHtml(product)}
          ${hasPromo ? `<span class="absolute top-2 left-2 z-10 px-2 py-0.5 bg-burgundy text-ivory text-[9px] uppercase tracking-[0.14em] font-bold">Акція</span>` : ''}
        </div>
        <div class="flex-1 min-w-0 space-y-1">
          <p class="text-[10px] uppercase tracking-[0.14em] text-olive font-bold">${escapeHtml(product.categoryLabel)}${product.volume ? ` · ${escapeHtml(product.volume)}` : ''}</p>
          <h3 onclick="openProduct(${inlineArgument(product.id)})" class="font-display text-lg sm:text-xl text-charcoal cursor-pointer group-hover:text-burgundy transition">${escapeHtml(product.name)}</h3>
          <p class="text-xs text-olive line-clamp-2 leading-relaxed max-w-2xl">${escapeHtml(product.shortDesc)}</p>
        </div>
        <div class="w-full sm:w-56 shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2.5">
          <div class="text-left sm:text-right text-sm">
            ${formatProductPrice(product)}
          </div>
          <div class="flex items-center gap-2">
            <button onclick="openQuickView(${inlineArgument(product.id)})" class="px-3 py-2 rounded-[5px] border border-charcoal/25 text-[11px] font-bold text-charcoal hover:border-charcoal transition">Огляд</button>
            <button onclick="addToCart(${inlineArgument(product.id)}, 1, this)" class="px-4 py-2 rounded-[5px] bg-burgundy text-ivory text-[11px] font-bold hover:bg-burgundy-hover transition">Додати до кошика</button>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article data-reveal class="group flex flex-col justify-between">
      <div>
        <div class="relative rounded-[4px] bg-[#E8E1D5] overflow-hidden" style="aspect-ratio: 4 / 4.6;" ${product.videoUrl ? 'onmouseenter="playCardVideo(this)" onmouseleave="stopCardVideo(this)"' : ''}>
          <div onclick="openProduct(${inlineArgument(product.id)})" class="w-full h-full cursor-pointer relative">
            ${getProductVisualHtml(product)}
            ${product.videoUrl ? `
              <video
                data-hover-video
                data-src="${escapeHtml(product.videoUrl)}"
                muted
                loop
                playsinline
                preload="none"
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
              ></video>
            ` : (hoverImg ? `
              <img
                src="${escapeHtml(hoverImg)}"
                alt=""
                aria-hidden="true"
                loading="lazy"
                onerror="this.style.display='none'"
                class="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            ` : '')}
          </div>

          ${hasPromo ? `
            <span class="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 bg-burgundy text-ivory text-[9px] uppercase tracking-[0.14em] font-bold">
              Акція
            </span>
          ` : ''}

          <button data-wishlist-btn="${escapeHtml(product.id)}" onclick="toggleWishlist(${inlineArgument(product.id)})" aria-label="Додати в обране" class="absolute top-2 right-2 z-10 w-10 h-10 sm:w-9 sm:h-9 rounded-[4px] bg-ivory/85 backdrop-blur-sm flex items-center justify-center transition ${isSaved ? 'text-burgundy opacity-100' : 'text-charcoal opacity-85 group-hover:opacity-100 hover:text-burgundy'}">
            <svg class="w-4 h-4" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          </button>

          <button onclick="openQuickView(${inlineArgument(product.id)})" class="hidden sm:block opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 absolute bottom-2 inset-x-2 z-10 py-2 px-2 rounded-[4px] bg-ivory/95 text-[11px] font-bold text-charcoal hover:bg-ivory">
            Швидкий огляд
          </button>
        </div>

        <div class="pt-2.5 sm:pt-3 space-y-1">
          <p class="text-[10px] uppercase tracking-[0.12em] text-olive font-bold truncate">${escapeHtml(product.categoryLabel)}${product.volume ? ` · ${escapeHtml(product.volume)}` : ''}</p>
          <h3 onclick="openProduct(${inlineArgument(product.id)})" class="font-sans font-bold text-[13px] sm:text-sm leading-snug text-charcoal cursor-pointer group-hover:text-burgundy transition line-clamp-2">
            ${escapeHtml(product.name)}
          </h3>
        </div>
      </div>

      <div class="pt-2.5 mt-2.5 border-t border-charcoal/12 space-y-2">
        <div class="text-xs sm:text-sm leading-tight">${formatProductPrice(product)}</div>
        <button onclick="addToCart(${inlineArgument(product.id)}, 1, this)" class="w-full min-h-[44px] py-2.5 px-2.5 sm:px-3 rounded-[5px] bg-burgundy text-ivory text-[11px] sm:text-xs font-bold hover:bg-burgundy-hover transition">
          Додати до кошика
        </button>
      </div>
    </article>
  `;
}

function openVideoReviewModal() {
  if (!FEATURED_VIDEO_REVIEW) return;
  closeAllOverlays();
  const modal = document.getElementById('review-modal');
  const content = document.getElementById('review-modal-content');
  content.innerHTML = `
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <span class="text-[11px] uppercase tracking-wider text-forest font-semibold">Відеовідгук клієнта</span>
    <h3 class="font-display text-2xl text-charcoal mt-1 mb-4">${escapeHtml(FEATURED_VIDEO_REVIEW.title)}</h3>
    ${FEATURED_VIDEO_REVIEW.videoUrl ? `
      <video controls class="w-full aspect-video rounded-2xl bg-deep-plum" src="${escapeHtml(FEATURED_VIDEO_REVIEW.videoUrl)}"></video>
    ` : `
      <div class="aspect-video rounded-2xl bg-deep-plum text-ivory flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p class="text-sm font-medium">Відеофайл буде підключено після публікації</p>
      </div>
    `}
  `;
  modal.classList.add('is-open');
}

function openArticleModal(articleId) {
  const article = ARTICLES.find(a => String(a.id) === String(articleId));
  if (!article) return;

  closeAllOverlays();
  const modal = document.getElementById('article-modal');
  const content = document.getElementById('article-modal-content');
  if (!modal || !content) return;

  const heroImage = article.coverImageUrl || article.imageUrl || '';
  const bodyHtml = String(article.body || '')
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

  const relatedList = (article.relatedProducts || [])
    .map(slug => PRODUCTS.find(p => p.id === slug))
    .filter(Boolean);

  content.innerHTML = `
    <div class="article-modal-close-wrap">
      <button onclick="closeArticleModal()" aria-label="Закрити" class="article-modal-close-btn w-11 h-11 flex items-center justify-center rounded-full bg-ivory/90 text-charcoal border border-hairline shadow-md hover:bg-burgundy hover:text-ivory hover:border-burgundy transition">✕</button>
    </div>

    ${heroImage ? `
      <div class="w-full bg-[#E8E1D5] overflow-hidden">
        <img
          src="${escapeHtml(heroImage)}"
          ${cldSrcset(heroImage, [480, 720, 1080]) ? `srcset="${escapeHtml(cldSrcset(heroImage, [480, 720, 1080]))}" sizes="(max-width: 639px) 100vw, 720px"` : ''}
          alt="${escapeHtml(article.title)}"
          class="article-modal-hero"
        />
      </div>
    ` : ''}

    <div class="article-modal-body p-6 sm:p-8 space-y-5">
      <div class="space-y-2 ${heroImage ? '' : 'pr-12'}">
        <p class="text-[11px] uppercase tracking-[0.14em] text-burgundy font-bold">${escapeHtml(article.rubric)}</p>
        <h3 class="font-display text-2xl sm:text-3xl text-charcoal leading-tight">${escapeHtml(article.title)}</h3>
      </div>

      <div class="article-body-prose text-sm sm:text-[15px] text-charcoal/90 leading-relaxed">
        ${bodyHtml}
      </div>

      ${relatedList.length > 0 ? `
        <div class="pt-4 border-t border-hairline space-y-3">
          <p class="text-[11px] uppercase tracking-[0.14em] text-olive font-semibold">Пов’язані товари</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${relatedList.map(prod => `
              <button type="button" onclick="closeArticleModal(); openProduct(${inlineArgument(prod.id)});" class="flex items-center gap-3 p-2.5 rounded-xl bg-parchment/55 border border-hairline hover:border-burgundy/40 text-left transition group">
                ${prod.imageUrl ? `
                  <img src="${escapeHtml(cldUrl(prod.imageUrl, 200))}" alt="${escapeHtml(prod.name)}" class="w-14 h-14 rounded-lg object-cover bg-[#E8E1D5] shrink-0" />
                ` : ''}
                <div class="min-w-0">
                  <p class="text-[10px] uppercase tracking-wider text-burgundy font-semibold truncate">${escapeHtml(prod.series || prod.categoryLabel || '')}</p>
                  <p class="text-xs sm:text-sm font-semibold text-charcoal group-hover:text-burgundy transition line-clamp-2">${escapeHtml(prod.name)}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="pt-4 border-t border-hairline">
        <button type="button" onclick="askEvaAboutArticle(${JSON.stringify(article.id)})" class="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
          Запитати Єву
        </button>
      </div>
    </div>
  `;

  content.scrollTop = 0;
  modal.classList.add('is-open');
  lockPageScroll();
}

function closeArticleModal() {
  document.getElementById('article-modal')?.classList.remove('is-open');
  unlockPageScroll();
}

function askEvaAboutArticle(articleId) {
  const article = ARTICLES.find(a => String(a.id) === String(articleId));
  closeArticleModal();
  if (!article) {
    openConsultModal({ type: 'consultation', context: 'Запит із блоку публікацій' });
    return;
  }
  openConsultModal({
    type: 'consultation',
    context: `Стаття: ${article.title}`,
    prefillNote: `Питання щодо статті «${article.title}»: `
  });
}

function openPhotoLightbox(title, caption, imageUrl = '') {
  closeAllOverlays();
  const modal = document.getElementById('review-modal');
  const content = document.getElementById('review-modal-content');
  content.innerHTML = `
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <h3 class="font-display text-2xl text-charcoal mb-3 pr-10">${title}</h3>
    ${imageUrl ? `
      <img src="${imageUrl}" alt="${title}" class="w-full max-h-[65vh] object-contain rounded-2xl border border-hairline" />
      ${caption ? `<p class="text-xs text-olive mt-3">${caption}</p>` : ''}
    ` : `
      <div class="aspect-square rounded-2xl placeholder-art-warm border border-hairline flex flex-col items-center justify-center p-8 text-center">
        <p class="font-display italic text-2xl text-charcoal">${title}</p>
        <p class="text-xs text-olive mt-2">${caption}</p>
      </div>
    `}
  `;
  modal.classList.add('is-open');
}

function openAddReviewModal() {
  closeAllOverlays();
  const modal = document.getElementById('review-modal');
  const content = document.getElementById('review-modal-content');
  content.innerHTML = `
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <div id="review-form-box">
      <span class="inline-block px-2.5 py-1 rounded bg-burgundy-soft text-burgundy text-[11px] font-semibold uppercase tracking-wider">Ваш досвід</span>
      <h3 class="font-display text-2xl sm:text-3xl text-charcoal mt-2 pr-8">Залишити відгук про продукцію</h3>
      <p class="text-xs text-olive mt-1">Усі відгуки проходять попередню адміністративну модерацію перед публікацією.</p>

      <form onsubmit="submitNewReviewDemo(event)" novalidate class="mt-5 space-y-3.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-charcoal mb-1">Ваше ім’я *</label>
            <input id="rev-author" type="text" placeholder="Олена" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
          </div>
          <div>
            <label class="block text-xs font-medium text-charcoal mb-1">Оцінка *</label>
            <select id="rev-rating" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm">
              <option value="5">★★★★★ (5 / 5)</option>
              <option value="4">★★★★☆ (4 / 5)</option>
              <option value="3">★★★☆☆ (3 / 5)</option>
              <option value="2">★★☆☆☆ (2 / 5)</option>
              <option value="1">★☆☆☆☆ (1 / 5)</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium text-charcoal mb-1">Назва товару або серії LR *</label>
          <input id="rev-product" type="text" placeholder="Наприклад, Aloe Vera Спеціальний набір" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
        </div>

        <div>
          <label class="block text-xs font-medium text-charcoal mb-1">Текст відгуку *</label>
          <textarea id="rev-text" rows="3" placeholder="Поділіться враженнями..." class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm"></textarea>
        </div>

        <input type="text" id="rev-website" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
        <label class="flex items-start gap-2 text-xs text-olive cursor-pointer">
          <input id="rev-consent" type="checkbox" class="mt-0.5 accent-[#8C4F52]" />
          <span>Надаю згоду на обробку персональних даних і публікацію відгуку після перевірки модератором *</span>
        </label>

        <div id="review-turnstile" class="cf-turnstile-slot"></div>
        <p id="rev-error-msg" class="hidden text-xs text-terracotta">Заповніть обов’язкові поля та підтвердіть згоду.</p>

        <button id="rev-submit-btn" type="submit" class="w-full py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
          Надіслати відгук на модерацію
        </button>
      </form>
    </div>

    <div id="review-moderation-success" class="hidden text-center py-6 space-y-3">
      <div class="w-12 h-12 rounded-full bg-sage text-forest mx-auto flex items-center justify-center font-bold">✓</div>
      <h4 class="font-display text-3xl text-charcoal">Відгук надіслано на модерацію</h4>
      <p class="text-sm text-olive max-w-md mx-auto">
        Дякуємо! Відгук збережено та буде опубліковано після перевірки модератором.
      </p>
      <button onclick="closeReviewModal()" class="px-6 py-2.5 rounded-xl border border-charcoal text-xs font-medium">Закрити</button>
    </div>
  `;
  modal.classList.add('is-open');
  mountTurnstile('review-turnstile');
}

function previewReviewPhoto(input) {
  const wrap = document.getElementById('rev-photo-preview-wrap');
  const img = document.getElementById('rev-photo-preview');
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      img.src = e.target.result;
      wrap.classList.remove('hidden');
    };
    reader.readAsDataURL(input.files[0]);
  }
}

async function submitNewReviewDemo(e) {
  e.preventDefault();
  const author = document.getElementById('rev-author').value.trim();
  const product = document.getElementById('rev-product').value.trim();
  const text = document.getElementById('rev-text').value.trim();
  const rating = document.getElementById('rev-rating')?.value || 5;
  const consent = document.getElementById('rev-consent').checked;
  const honeypot = document.getElementById('rev-website')?.value || '';
  const err = document.getElementById('rev-error-msg');
  const btn = document.getElementById('rev-submit-btn');

  if (!author || !product || !text || !consent) {
    err.textContent = 'Заповніть обов’язкові поля та підтвердіть згоду.';
    err.classList.remove('hidden');
    return;
  }
  err.classList.add('hidden');
  if (btn) btn.disabled = true;

  try {
    const resp = await fetch('/api/reviews/submit/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({
        author,
        series: product,
        rating: parseInt(rating, 10) || 5,
        text,
        consent: true,
        website: honeypot,
        cf_turnstile_response: getTurnstileToken('review-turnstile')
      })
    });
    const res = await resp.json();
    if (!resp.ok || !res.ok) {
      err.textContent = res.error || 'Не вдалося надіслати відгук.';
      err.classList.remove('hidden');
      return;
    }
    document.getElementById('review-form-box').classList.add('hidden');
    document.getElementById('review-moderation-success').classList.remove('hidden');
    showToast('Відгук надіслано на модерацію');
  } catch (ex) {
    err.textContent = 'Помилка з’єднання. Спробуйте ще раз.';
    err.classList.remove('hidden');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function closeReviewModal() {
  document.getElementById('review-modal').classList.remove('is-open');
  unlockPageScroll();
}

function getFilteredCatalogState() {
  const { search, category, promoCampaign, purpose, sort, viewMode } = state.catalog;
  const q = search.trim().toLowerCase();

  let filtered = PRODUCTS.filter(p => {
    let matchCat = false;
    if (category === 'all') {
      matchCat = true;
    } else if (category === 'promo') {
      const campaigns = Array.isArray(p.promoCampaigns) ? p.promoCampaigns : [];
      matchCat = promoCampaign === 'all' ? (Boolean(p.hasPromo || p.oldPrice) || campaigns.length > 0) : campaigns.includes(promoCampaign);
    } else {
      matchCat = p.category === category;
    }
    const matchPurpose = purpose === 'all' || p.purpose === purpose;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.series.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q) || (p.sku && p.sku.toLowerCase().includes(q));
    return matchCat && matchPurpose && matchSearch;
  });

  if (sort === 'name-asc') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'uk'));
  } else if (sort === 'new') {
    filtered = [...filtered].sort((a, b) => (b.badge === 'Новинка' ? 1 : 0) - (a.badge === 'Новинка' ? 1 : 0));
  }

  const activeCatObj = CATEGORIES.find(c => c.id === category) || CATEGORIES[0];
  const activePromoObj = category === 'promo' ? PROMO_CAMPAIGNS.find(c => c.id === promoCampaign) : null;
  return { filtered, activeCatObj, activePromoObj, viewMode, category, promoCampaign };
}

function renderCatalogHeaderInner({ filtered, activeCatObj, activePromoObj, category }) {
  return `
    <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-olive">
      <button onclick="navigate('home')" class="hover:text-charcoal">Головна</button>
      <span>/</span>
      <button onclick="setCatalogFilter('category', 'all')" class="hover:text-charcoal ${category === 'all' ? 'text-charcoal font-bold' : ''}">Каталог</button>
      ${category !== 'all' ? `<span>/</span><span class="text-burgundy font-bold">${escapeHtml(activeCatObj.name)}</span>` : ''}
      ${activePromoObj ? `<span>/</span><span class="text-charcoal font-bold">${escapeHtml(activePromoObj.title)}</span>` : ''}
    </div>

    <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
      <div>
        <h1 class="font-display text-3xl sm:text-4xl text-charcoal">${escapeHtml(activePromoObj ? activePromoObj.title : activeCatObj.name)}</h1>
        <p class="text-xs sm:text-sm text-olive mt-1.5 max-w-2xl">
          ${escapeHtml(activePromoObj?.description || 'Пошук, фільтрація за призначенням та акційні підбірки продукції LR.')}
        </p>
      </div>
      <div class="text-xs text-olive shrink-0">
        Показано <strong class="text-charcoal tabular-nums">${filtered.length}</strong> із <strong class="text-charcoal tabular-nums">${PRODUCTS.length}</strong>
      </div>
    </div>
  `;
}

function renderCatalogPromoBarInner({ category, promoCampaign, activePromoObj }) {
  if (category !== 'promo') return '';
  return `
    <div class="bg-paper-sand rounded-[4px] p-4 mt-4 flex flex-wrap items-center justify-between gap-3 border border-charcoal/12">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-[11px] uppercase tracking-[0.14em] font-bold text-burgundy mr-1">Акція:</span>
        <button onclick="setCatalogFilter('promoCampaign', 'all')" class="px-3 py-1.5 rounded-[4px] text-xs font-bold transition ${promoCampaign === 'all' ? 'bg-burgundy text-ivory' : 'bg-paper-ivory text-charcoal border border-charcoal/15 hover:border-burgundy'}">
          Усі акційні товари
        </button>
        ${PROMO_CAMPAIGNS.map(camp => `
          <button onclick="setCatalogFilter('promoCampaign', ${inlineArgument(camp.id)})" class="px-3 py-1.5 rounded-[4px] text-xs font-bold transition ${promoCampaign === camp.id ? 'bg-burgundy text-ivory' : 'bg-paper-ivory text-charcoal border border-charcoal/15 hover:border-burgundy'}">
            ${escapeHtml(camp.title)}
          </button>
        `).join('')}
      </div>
      <button onclick="openConsultModal({ type: 'selection', context: ${inlineArgument(`Запит щодо акції: ${activePromoObj?.title || 'Акційні товари'}`)} })" class="text-xs font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition">
        Уточнити деталі акції у Єви →
      </button>
    </div>
  `;
}

const CATALOG_PAGE_SIZE = 24;

function renderCatalogPagination(totalItems, currentPage, totalPages) {
  if (totalPages <= 1) return '';
  const start = (currentPage - 1) * CATALOG_PAGE_SIZE + 1;
  const end = Math.min(currentPage * CATALOG_PAGE_SIZE, totalItems);

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return `
    <nav aria-label="Навігація сторінками каталогу" class="mt-10 pt-6 border-t border-charcoal/12 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-xs text-olive">Показано ${start}-${end} із ${totalItems} товарів</p>
      <div class="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onclick="setCatalogPage(${currentPage - 1})"
          ${currentPage <= 1 ? 'disabled' : ''}
          aria-label="Попередня сторінка"
          class="min-w-[44px] min-h-[44px] px-3 rounded-[4px] border border-charcoal/15 bg-ivory text-xs font-bold text-charcoal transition ${currentPage <= 1 ? 'opacity-40 cursor-not-allowed' : 'hover:border-burgundy hover:text-burgundy'}"
        >←</button>
        ${pages.map(p => p === '...'
          ? `<span class="px-2 text-xs text-olive select-none">…</span>`
          : `<button
              type="button"
              onclick="setCatalogPage(${p})"
              aria-current="${p === currentPage ? 'page' : 'false'}"
              class="min-w-[44px] min-h-[44px] px-3 rounded-[4px] text-xs font-bold transition ${p === currentPage ? 'bg-burgundy text-ivory' : 'bg-paper-sand text-charcoal hover:bg-burgundy-soft hover:text-burgundy'}"
            >${p}</button>`
        ).join('')}
        <button
          type="button"
          onclick="setCatalogPage(${currentPage + 1})"
          ${currentPage >= totalPages ? 'disabled' : ''}
          aria-label="Наступна сторінка"
          class="min-w-[44px] min-h-[44px] px-3 rounded-[4px] border border-charcoal/15 bg-ivory text-xs font-bold text-charcoal transition ${currentPage >= totalPages ? 'opacity-40 cursor-not-allowed' : 'hover:border-burgundy hover:text-burgundy'}"
        >→</button>
      </div>
    </nav>
  `;
}

function setCatalogPage(pageNum) {
  const data = getFilteredCatalogState();
  const totalPages = Math.max(1, Math.ceil(data.filtered.length / CATALOG_PAGE_SIZE));
  const next = Math.min(Math.max(1, Number(pageNum) || 1), totalPages);
  if (next === (state.catalog.page || 1)) return;
  state.catalog.page = next;
  updateCatalogInPlace();
  const anchor = document.getElementById('catalog-category-bar') || document.getElementById('catalog-header-meta');
  if (anchor) {
    anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderCatalogResultsInner({ filtered, viewMode }) {
  if (filtered.length === 0) {
    return `
      <div class="my-10 p-8 rounded-[4px] bg-paper-sand border border-charcoal/12 text-center max-w-xl mx-auto space-y-4">
        <h3 class="font-display text-2xl sm:text-3xl text-charcoal">За обраними параметрами товарів не знайдено</h3>
        <p class="text-sm text-olive">
          Спробуйте скинути фільтри або зверніться до Єви за консультацією.
        </p>
        <div class="pt-2 flex flex-wrap justify-center gap-3">
          <button onclick="resetCatalogFilters()" class="px-5 py-2.5 rounded-[4px] bg-charcoal text-ivory text-xs uppercase tracking-wider font-bold hover:bg-burgundy transition">
            Скинути фільтри
          </button>
          <button onclick="openConsultModal({ type: 'selection', context: 'Пошук позиції з порожньої видачі каталогу' })" class="px-5 py-2.5 rounded-[4px] border border-charcoal text-charcoal text-xs uppercase tracking-wider font-bold">
            Запитати Єву
          </button>
        </div>
      </div>
    `;
  }
  const totalPages = Math.max(1, Math.ceil(filtered.length / CATALOG_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, state.catalog.page || 1), totalPages);
  state.catalog.page = currentPage;
  const pageItems = filtered.slice((currentPage - 1) * CATALOG_PAGE_SIZE, currentPage * CATALOG_PAGE_SIZE);

  return `
    <div class="${viewMode === 'grid' ? 'grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 sm:gap-x-5 gap-y-6 sm:gap-y-8' : 'border-t border-charcoal/15'}">
      ${pageItems.map(p => renderProductCard(p, viewMode)).join('')}
    </div>
    ${renderCatalogPagination(filtered.length, currentPage, totalPages)}
  `;
}

function markLoadedImages(scope = document) {
  scope.querySelectorAll('img.media-fade').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('is-loaded');
    }
  });
}

function updateCatalogInPlace() {
  const resultsEl = document.getElementById('catalog-results');
  if (!resultsEl) {
    renderApp();
    return;
  }
  const data = getFilteredCatalogState();
  const headerEl = document.getElementById('catalog-header-meta');
  const promoEl = document.getElementById('catalog-promo-bar');

  if (headerEl) headerEl.innerHTML = renderCatalogHeaderInner(data);
  if (promoEl) promoEl.innerHTML = renderCatalogPromoBarInner(data);
  resultsEl.innerHTML = renderCatalogResultsInner(data);

  document.querySelectorAll('[data-cat-btn]').forEach(btn => {
    const isActive = btn.dataset.catBtn === data.category;
    btn.classList.toggle('bg-burgundy', isActive);
    btn.classList.toggle('text-ivory', isActive);
    btn.classList.toggle('hover:bg-burgundy-hover', isActive);
    btn.classList.toggle('bg-paper-sand', !isActive);
    btn.classList.toggle('text-charcoal', !isActive);
    btn.classList.toggle('hover:bg-burgundy-soft', !isActive);
    btn.classList.toggle('hover:text-burgundy', !isActive);
  });

  document.querySelectorAll('[data-view-btn]').forEach(btn => {
    const isActive = btn.dataset.viewBtn === data.viewMode;
    btn.classList.toggle('bg-burgundy', isActive);
    btn.classList.toggle('text-ivory', isActive);
    btn.classList.toggle('border-burgundy', isActive);
    btn.classList.toggle('bg-ivory', !isActive);
    btn.classList.toggle('border-charcoal/20', !isActive);
    btn.classList.toggle('text-charcoal', !isActive);
    btn.classList.toggle('hover:border-burgundy', !isActive);
    btn.classList.toggle('hover:text-burgundy', !isActive);
  });

  resultsEl.querySelectorAll('[data-reveal]').forEach(el => {
    el.classList.remove('reveal-pending');
    el.classList.add('is-revealed');
  });
  markLoadedImages(resultsEl);
}

function renderCatalogPage() {
  const { search, category, purpose, sort, viewMode } = state.catalog;
  const data = getFilteredCatalogState();
  const purposes = [...new Set(PRODUCTS.map(product => product.purpose).filter(Boolean))];

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 pt-6">
        <div id="catalog-header-meta" class="pb-6 mb-5 border-b border-charcoal/12 space-y-3">
          ${renderCatalogHeaderInner(data)}
        </div>

        <div id="catalog-category-bar" class="-mx-4 px-4 sm:mx-0 sm:px-0 pb-4 border-b border-charcoal/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          ${CATEGORIES.map(c => `
            <button data-cat-btn="${escapeHtml(c.id)}" onclick="setCatalogCategory(${inlineArgument(c.id)})" class="min-h-[44px] px-3.5 py-2 rounded-[4px] text-xs font-bold whitespace-nowrap transition shrink-0 ${category === c.id ? 'bg-burgundy text-ivory hover:bg-burgundy-hover' : 'bg-paper-sand text-charcoal hover:bg-burgundy-soft hover:text-burgundy'}">
              ${escapeHtml(c.name)}
            </button>
          `).join('')}
        </div>

        <div id="catalog-promo-bar">
          ${renderCatalogPromoBarInner(data)}
        </div>

        <div class="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div class="md:col-span-5 relative">
            <input
              id="catalog-search-input"
              type="text"
              value="${escapeHtml(search)}"
              oninput="setCatalogFilter('search', this.value)"
              placeholder="Пошук за назвою або серією..."
              class="w-full min-h-[44px] pl-9 pr-4 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-base sm:text-sm focus:outline-none focus:border-burgundy transition"
            />
            <svg class="w-4 h-4 text-olive absolute left-3 top-3.5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.05 6.05a7.5 7.5 0 0 0 10.6 10.6Z" />
            </svg>
          </div>

          <div class="md:col-span-3">
            <select id="catalog-purpose-select" onchange="setCatalogFilter('purpose', this.value)" class="w-full min-h-[44px] px-3 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-base sm:text-sm text-charcoal focus:outline-none focus:border-burgundy">
              <option value="all" ${purpose === 'all' ? 'selected' : ''}>Призначення: Усі</option>
              ${purposes.filter(p => p !== 'all').map(p => `<option value="${escapeHtml(p)}" ${purpose === p ? 'selected' : ''}>${escapeHtml(p)}</option>`).join('')}
            </select>
          </div>

          <div class="md:col-span-2">
            <select id="catalog-sort-select" onchange="setCatalogFilter('sort', this.value)" class="w-full min-h-[44px] px-3 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-base sm:text-sm text-charcoal focus:outline-none focus:border-burgundy">
              <option value="popular" ${sort === 'popular' ? 'selected' : ''}>За популярністю</option>
              <option value="new" ${sort === 'new' ? 'selected' : ''}>Спочатку новинки</option>
              <option value="name-asc" ${sort === 'name-asc' ? 'selected' : ''}>За назвою (А–Я)</option>
            </select>
          </div>

          <div class="md:col-span-2 flex items-center justify-start md:justify-end gap-2">
            <button data-view-btn="grid" onclick="setCatalogFilter('viewMode', 'grid')" aria-label="Сітка" class="min-h-[44px] px-3.5 py-2 rounded-[4px] border text-xs font-bold transition ${viewMode === 'grid' ? 'bg-burgundy text-ivory border-burgundy' : 'bg-ivory border-charcoal/20 text-charcoal hover:border-burgundy hover:text-burgundy'}">Сітка</button>
            <button data-view-btn="list" onclick="setCatalogFilter('viewMode', 'list')" aria-label="Список" class="min-h-[44px] px-3.5 py-2 rounded-[4px] border text-xs font-bold transition ${viewMode === 'list' ? 'bg-burgundy text-ivory border-burgundy' : 'bg-ivory border-charcoal/20 text-charcoal hover:border-burgundy hover:text-burgundy'}">Список</button>
          </div>
        </div>

        <div id="catalog-results">
          ${renderCatalogResultsInner(data)}
        </div>

        <div class="mt-12 pt-6 border-t border-charcoal/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1">
            <p class="editorial-kicker text-burgundy">Якість і перевірки LR</p>
            <p class="text-xs text-olive">Окремі продукти та виробничі процеси LR проходять незалежні перевірки якості.</p>
          </div>
          <button type="button" onclick="navigateToQualitySection()" class="min-h-[44px] text-xs font-bold text-charcoal underline underline-offset-4 hover:text-burgundy transition self-start sm:self-auto shrink-0">
            Переглянути перелік перевірок →
          </button>
        </div>
      </div>
    </div>
  `;
}

function navigateToQualitySection() {
  navigate('about');
  setTimeout(() => {
    document.getElementById('lr-quality-section')?.scrollIntoView({ behavior: 'smooth' });
  }, 120);
}

function setCatalogCategory(catId) {
  state.catalog.category = catId;
  if (catId !== 'promo') state.catalog.promoCampaign = 'all';
  state.catalog.page = 1;
  updateCatalogInPlace();
}

function setCatalogFilter(key, val) {
  state.catalog[key] = val;
  if (key !== 'viewMode') state.catalog.page = 1;
  updateCatalogInPlace();
}

function resetCatalogFilters() {
  state.catalog.search = '';
  state.catalog.category = 'all';
  state.catalog.promoCampaign = 'all';
  state.catalog.purpose = 'all';
  state.catalog.page = 1;
  const searchInput = document.getElementById('catalog-search-input');
  const purposeSelect = document.getElementById('catalog-purpose-select');
  if (searchInput) searchInput.value = '';
  if (purposeSelect) purposeSelect.value = 'all';
  updateCatalogInPlace();
}

function renderProductPage() {
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];
  const isMindMaster = p => /mind master|майнд майстер/i.test(p.name);
  const recommendationRank = p => {
    if (isMindMaster(product) && isMindMaster(p)) return 0;
    if (p.series === product.series) return 1;
    return p.category === product.category ? 2 : 3;
  };
  const related = PRODUCTS.filter(p => p.id !== product.id)
    .sort((a, b) => recommendationRank(a) - recommendationRank(b)).slice(0, 3);
  const isSaved = state.wishlist.includes(product.id);

  const tabs = [
    ...((product.description || product.warnings || product.isSupplement) ? [{ id: 'description', label: 'Опис' }] : []),
    { id: 'specs', label: 'Характеристики' },
    ...((product.ingredients || product.allergens) ? [{ id: 'ingredients', label: 'Склад' }] : []),
    ...((product.usage || product.dailyDose) ? [{ id: 'usage', label: 'Спосіб застосування' }] : []),
    { id: 'reviews', label: 'Відгуки' }
  ];
  if (!tabs.some(t => t.id === state.productTab)) {
    state.productTab = tabs[0].id;
  }

  const tabContent = renderProductTabContent(product, state.productTab);

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 pt-6">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-olive mb-8">
          <button onclick="navigate('home')" class="hover:text-charcoal">Головна</button>
          <span>/</span>
          <button onclick="navigate('catalog')" class="hover:text-charcoal">Каталог</button>
          <span>/</span>
          <span class="text-charcoal font-medium">${escapeHtml(product.name)}</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div class="lg:col-span-6 space-y-4">
            ${(() => {
              const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : (product.imageUrl ? [product.imageUrl] : []);
              const activeImg = gallery[state.selectedImageIndex] || product.imageUrl || '';
              return `
                <div class="relative aspect-[4/4.3] rounded-md placeholder-art overflow-hidden">
                  <div id="product-main-image" class="w-full h-full">
                    ${getProductVisualHtml(product, false, activeImg)}
                  </div>
                  <div class="absolute top-4 inset-x-4 flex justify-between items-center pointer-events-none">
                    ${product.badge ? `<span class="px-3 py-1 rounded-[4px] bg-ivory/95 text-xs font-medium text-charcoal border border-hairline">${escapeHtml(product.badge)}</span>` : '<span></span>'}
                    ${product.volume ? `<span class="px-2.5 py-1 rounded-[4px] bg-ivory/90 text-xs text-olive">${escapeHtml(product.volume)}</span>` : '<span></span>'}
                  </div>
                </div>
                ${gallery.length > 1 ? `
                  <div class="grid grid-cols-3 gap-3">
                    ${gallery.map((imgUrl, idx) => `
                      <button
                        type="button"
                        data-thumb-idx="${idx}"
                        onclick="selectProductImage(${idx})"
                        aria-label="Ракурс ${idx + 1}"
                        class="aspect-[4/3] rounded-md overflow-hidden border-2 transition ${state.selectedImageIndex === idx ? 'border-burgundy shadow-sm' : 'border-hairline opacity-75 hover:opacity-100'}"
                      >
                        <img src="${escapeHtml(imgUrl)}" ${cldSrcset(imgUrl, [240, 480]) ? `srcset="${escapeHtml(cldSrcset(imgUrl, [240, 480]))}" sizes="30vw"` : ''} alt="${escapeHtml(product.name)} - ракурс ${idx + 1}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" class="media-fade w-full h-full object-cover" />
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              `;
            })()}
          </div>

          <div class="lg:col-span-6 space-y-6">
            <div class="space-y-2">
              <div class="flex items-center gap-3 text-xs text-olive">
                <span class="uppercase tracking-wider text-burgundy font-semibold">${escapeHtml(product.series)}</span>
                <span>·</span>
                <span>${formatProductSku(product)}</span>
              </div>
              <h1 class="font-display text-2xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal">${escapeHtml(product.name)}</h1>
            </div>

            <div class="p-5 rounded-2xl surface-card-parchment flex flex-wrap items-center justify-between gap-4">
              <div>
                <p class="text-xs text-olive">Вартість:</p>
                <p class="text-lg sm:text-xl font-semibold text-charcoal mt-0.5">${formatProductPrice(product)}</p>
                ${product.promoGift ? `<p class="mt-2 text-sm text-charcoal"><strong>Подарунок:</strong> ${escapeHtml(product.promoGift)}</p>` : ''}
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sand text-charcoal text-xs font-medium">
                ${AVAILABILITY_NOTE}
              </span>
            </div>

            <p class="text-sm sm:text-base text-olive leading-relaxed">${escapeHtml(product.shortDesc)}</p>

            <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div class="inline-flex items-center justify-between sm:justify-start border border-hairline rounded-xl bg-ivory px-2">
                <button onclick="changeProductQty(-1)" class="w-10 h-12 text-lg text-charcoal hover:text-burgundy">−</button>
                <span id="product-qty-value" class="w-10 text-center text-sm font-semibold tabular-nums">${state.productQty}</span>
                <button onclick="changeProductQty(1)" class="w-10 h-12 text-lg text-charcoal hover:text-burgundy">+</button>
              </div>

              <button onclick="addToCart(${inlineArgument(product.id)}, state.productQty, this)" class="flex-1 py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                Додати до кошика
              </button>

              <button data-wishlist-btn="${escapeHtml(product.id)}" onclick="toggleWishlist(${inlineArgument(product.id)})" aria-label="В обране" class="p-3.5 rounded-xl border border-hairline bg-ivory hover:border-burgundy transition flex items-center justify-center ${isSaved ? 'text-burgundy bg-burgundy-soft' : 'text-charcoal'}">
                ♥
              </button>
            </div>

            <div class="p-4 rounded-xl surface-card-blush flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p class="text-xs text-charcoal leading-relaxed">
                Потрібна порада Єви, чи підійде цей товар саме вашим потребам?
              </p>
              <button onclick="openConsultModal({ type: 'product', context: ${inlineArgument(`Товар: ${product.name}`)} })" class="text-xs font-semibold text-burgundy underline underline-offset-4 shrink-0 hover:text-charcoal">
                Запитати Єву про товар →
              </button>
            </div>

            <div class="pt-4">
              <div class="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-1 sm:gap-2 border-b border-hairline overflow-x-auto no-scrollbar pb-px">
                ${tabs.map(t => `
                  <button data-product-tab="${t.id}" onclick="setProductTab('${t.id}')" class="min-h-[44px] px-3.5 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition shrink-0 ${state.productTab === t.id ? 'border-burgundy text-burgundy' : 'border-transparent text-olive hover:text-charcoal'}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
              <div id="product-tab-content" class="pt-5">${tabContent}</div>
            </div>
          </div>
        </div>

        <div class="mt-16 pt-12 border-t border-charcoal/15">
          <h2 class="font-display text-3xl text-charcoal mb-8">Супутні та рекомендовані товари</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${related.map(p => renderProductCard(p, 'grid')).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProductTabContent(product, tabId) {
  if (tabId === 'description') {
    const warnings = (product.warnings || '').trim().replace(/3-\s+галлату/g, '3-галлату')
      .split(/(?<=[.!?])\s+(?=[А-ЯІЇЄҐA-Z])|\n+/).filter(Boolean);
    if (product.isSupplement && !warnings.some(text => /Не є лікарським засобом/i.test(text))) {
      warnings.push('Не є лікарським засобом.');
    }
    return `
      ${product.description ? `<p class="text-sm sm:text-base text-olive leading-relaxed">${escapeHtml(product.description)}</p>` : ''}
      ${warnings.length ? `
        <aside class="mt-4 p-4 rounded-xl surface-card-blush text-xs text-charcoal">
          <strong>Застереження</strong>
          <ul class="product-warning-list">${warnings.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul>
        </aside>
      ` : ''}
    `;
  }
  if (tabId === 'specs') {
    const displaySpecs = (product.specs || []).filter(([, v]) => Boolean(v));
    return `
      <div class="divide-y divide-hairline border-y border-hairline text-sm">
        ${displaySpecs.map(([k, v]) => `
          <div class="py-3 flex justify-between gap-4">
            <span class="text-olive">${escapeHtml(k)}</span>
            <span class="text-charcoal font-medium text-right">${escapeHtml(v)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }
  if (tabId === 'ingredients') {
    return `
      <div class="space-y-3">
        ${product.ingredients ? `<div class="p-4 rounded-xl surface-card-parchment text-sm text-olive leading-relaxed">${escapeHtml(product.ingredients)}</div>` : ''}
        ${product.allergens ? `<div class="p-4 rounded-xl surface-card-blush text-xs sm:text-sm text-charcoal leading-relaxed"><strong>Алергени:</strong> ${escapeHtml(product.allergens)}</div>` : ''}
      </div>
    `;
  }
  if (tabId === 'usage') {
    return `
      <div class="space-y-3 text-sm sm:text-base text-olive leading-relaxed">
        ${product.usage ? `<p>${escapeHtml(product.usage)}</p>` : ''}
        ${product.dailyDose ? `<p class="text-charcoal"><strong>Добова доза:</strong> ${escapeHtml(product.dailyDose)}</p>` : ''}
      </div>
    `;
  }
  return `
    <div class="p-5 rounded-2xl surface-card-parchment space-y-3">
      <p class="text-sm text-charcoal font-medium">Відгуки клієнтів про «${escapeHtml(product.name)}»</p>
      <p class="text-xs text-olive leading-relaxed">Підтверджені відгуки клієнтів з’являться тут після публікації за їхньою згодою. Усі нові відгуки проходять модерацію.</p>
      <button onclick="openAddReviewModal()" class="px-4 py-2 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
        + Залишити відгук
      </button>
    </div>
  `;
}

function selectProductImage(idx) {
  state.selectedImageIndex = idx;
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];
  const mainBox = document.getElementById('product-main-image');
  if (!mainBox || !product) return;
  const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : (product.imageUrl ? [product.imageUrl] : []);
  const activeImg = gallery[idx] || product.imageUrl || '';
  mainBox.innerHTML = getProductVisualHtml(product, false, activeImg);
  markLoadedImages(mainBox);
  document.querySelectorAll('[data-thumb-idx]').forEach(btn => {
    const isActive = Number(btn.dataset.thumbIdx) === idx;
    btn.classList.toggle('border-burgundy', isActive);
    btn.classList.toggle('shadow-sm', isActive);
    btn.classList.toggle('border-hairline', !isActive);
    btn.classList.toggle('opacity-75', !isActive);
  });
}

function changeProductQty(delta) {
  state.productQty = Math.max(1, state.productQty + delta);
  const qtyEl = document.getElementById('product-qty-value');
  if (qtyEl) qtyEl.textContent = String(state.productQty);
}

function setProductTab(tabId) {
  state.productTab = tabId;
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];
  const box = document.getElementById('product-tab-content');
  if (!box || !product) return;
  box.innerHTML = renderProductTabContent(product, tabId);
  document.querySelectorAll('[data-product-tab]').forEach(btn => {
    const isActive = btn.dataset.productTab === tabId;
    btn.classList.toggle('border-burgundy', isActive);
    btn.classList.toggle('text-burgundy', isActive);
    btn.classList.toggle('border-transparent', !isActive);
    btn.classList.toggle('text-olive', !isActive);
  });
}

const CHECKOUT_CHANNEL_META = {
    instagram: { label: 'Ваш нік в Instagram *', placeholder: '@ваш_нік_в_instagram', type: 'text' },
    telegram: { label: 'Ваш Telegram (@username або номер) *', placeholder: '@username або +380...', type: 'text' },
    phone: { label: 'Ваш номер телефону *', placeholder: '+380 (__) ___ __ __', type: 'tel' }
};

function renderCheckoutPage() {
  const { step, contact, delivery, orderCompleted, lastOrderId } = state.checkout;

  if (orderCompleted) {
    return `
      <div class="page-view section-photo-bg scrim-light min-h-[75vh] py-16 sm:py-24 px-4 sm:px-8" ${bgPhotoStyle('checkoutPage')}>
        <div class="relative z-10 max-w-2xl mx-auto glass-card rounded-xl p-8 sm:p-12 text-center space-y-6">
          <div class="w-16 h-16 rounded-full bg-sage text-forest mx-auto flex items-center justify-center text-2xl font-bold">✓</div>
          <span class="inline-block px-3 py-1 rounded-full bg-burgundy-soft text-burgundy text-xs font-semibold">Запит на замовлення${lastOrderId ? ` #${lastOrderId}` : ''}</span>
          <h1 class="font-display text-3xl sm:text-5xl text-charcoal">Замовлення надіслано Єві</h1>
          <p class="text-sm sm:text-base text-olive leading-relaxed">
            Дякуємо! Єва отримала ваш запит, перевірить наявність товарів і зв’яжеться з вами обраним способом для підтвердження.
          </p>
          <div class="p-5 rounded-xl surface-card-parchment text-left text-xs space-y-2 max-w-md mx-auto">
            <p><span class="text-olive">Отримувач:</span> <strong class="text-charcoal">${escapeHtml(contact.firstName)} ${escapeHtml(contact.lastName)}</strong></p>
            <p><span class="text-olive">Спосіб зв’язку (${CHANNEL_LABELS[contact.channel] || 'Контакт'}):</span> <strong class="text-charcoal">${escapeHtml(contact.channelValue)}</strong></p>
            <p><span class="text-olive">Доставка:</span> <strong class="text-charcoal">${escapeHtml(checkoutDeliveryLabel(delivery))}</strong></p>
          </div>
          ${state.checkout.orderQuote ? `<div class="p-5 rounded-xl surface-card-parchment text-left">${renderCheckoutCartSummary(state.checkout.orderQuote)}</div>` : ''}
          <div class="pt-4 flex flex-wrap justify-center gap-3">
            <button onclick="navigate('account', 'orders')" class="min-h-[44px] px-6 py-3 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
              Мої замовлення
            </button>
            <button onclick="navigate('catalog')" class="min-h-[44px] px-6 py-3 rounded-xl border border-charcoal text-charcoal text-sm font-medium hover:bg-sand transition">
              Повернутися до каталогу
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.cart.length === 0) {
    return `
      <div class="page-view section-photo-bg scrim-light min-h-[70vh] py-20 px-4" ${bgPhotoStyle('checkoutPage')}>
        <div class="relative z-10 max-w-xl mx-auto glass-card rounded-xl p-8 sm:p-12 text-center space-y-4">
          <h1 class="font-display text-3xl text-charcoal">Ваш кошик порожній</h1>
          <p class="text-sm text-olive">Додайте потрібні засоби з каталогу або скористайтеся підбором догляду.</p>
          <button onclick="navigate('catalog')" class="min-h-[44px] px-6 py-3 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">Перейти в каталог</button>
        </div>
      </div>
    `;
  }

  const stepsMeta = [
    { num: 1, title: 'Контактні дані' },
    { num: 2, title: 'Доставка' },
    { num: 3, title: 'Підтвердження' }
  ];

  const chMeta = CHECKOUT_CHANNEL_META[contact.channel];

  return `
    <div class="page-view section-photo-bg scrim-light min-h-[75vh]" ${bgPhotoStyle('checkoutPage')}>
      <div class="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div class="glass-card rounded-xl p-6 sm:p-8 mb-8 space-y-2">
          <p class="editorial-kicker text-burgundy">Особистий супровід Єви</p>
          <h1 class="font-display text-3xl sm:text-4xl text-charcoal">Оформлення замовлення</h1>
          <p class="text-xs sm:text-sm text-charcoal/80 font-medium">Залиште контакти та адресу доставки - Єва підтвердить наявність, актуальну вартість за каталогом LR і погодить зручний спосіб оплати.</p>
        </div>

        <div class="grid grid-cols-3 gap-2 mb-8">
          ${stepsMeta.map(s => `
            <div class="p-3 rounded-xl border ${step === s.num ? 'bg-burgundy text-ivory border-burgundy' : step > s.num ? 'bg-sage/70 text-forest border-hairline' : 'surface-card-ivory text-olive'} flex items-center gap-2 text-xs font-medium">
              <span class="w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${step === s.num ? 'border-ivory/40' : 'border-current/30'} tabular-nums">${step > s.num ? '✓' : s.num}</span>
              <span class="truncate">${s.title}</span>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 surface-card-ivory rounded-xl p-6 sm:p-8">
            ${step === 1 ? `
              <form onsubmit="submitCheckoutStep1(event)" novalidate class="space-y-4">
                <h2 class="font-display text-2xl text-charcoal mb-2">Крок 1. Контактні дані отримувача</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-medium text-charcoal mb-1.5">Ім’я *</label>
                    <input id="chk-fname" type="text" autocomplete="given-name" value="${escapeHtml(contact.firstName)}" placeholder="Ваше ім’я" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                    <p id="err-chk-fname" class="hidden text-xs text-terracotta mt-1">Вкажіть ім’я</p>
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-charcoal mb-1.5">Прізвище *</label>
                    <input id="chk-lname" type="text" autocomplete="family-name" value="${escapeHtml(contact.lastName)}" placeholder="Ваше прізвище" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                    <p id="err-chk-lname" class="hidden text-xs text-terracotta mt-1">Вкажіть прізвище</p>
                  </div>
                </div>
                <div>
                  <span class="block text-xs font-medium text-charcoal mb-1.5">Бажаний спосіб зв’язку *</span>
                  <div class="grid grid-cols-3 gap-2">
                    ${['instagram', 'telegram', 'phone'].map(ch => `
                      <label class="cursor-pointer">
                        <input type="radio" name="chk-channel" value="${ch}" ${contact.channel === ch ? 'checked' : ''} onchange="changeCheckoutChannel('${ch}')" class="peer sr-only" />
                        <span class="min-h-[44px] flex items-center justify-center text-center px-2 py-2 rounded-xl border border-hairline bg-parchment/45 text-[11px] sm:text-xs font-medium text-charcoal leading-tight peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">${CHANNEL_LABELS[ch]}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <label id="chk-channel-label" class="block text-xs font-medium text-charcoal mb-1.5">${chMeta.label}</label>
                  <input id="chk-channel-value" type="${chMeta.type}" value="${escapeHtml(contact.channelValue)}" placeholder="${chMeta.placeholder}" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  <p id="err-chk-channel-value" class="hidden text-xs text-terracotta mt-1">Вкажіть контакт для зворотного зв’язку</p>
                </div>
                <div>
                  <label class="block text-xs font-medium text-charcoal mb-1.5">Email *</label>
                  <input id="chk-email" type="email" autocomplete="email" value="${escapeHtml(contact.email)}" placeholder="name@example.com" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  <p id="err-chk-email" class="hidden text-xs text-terracotta mt-1">Вкажіть електронну пошту</p>
                </div>
                <div class="pt-3">
                  <button type="submit" class="w-full min-h-[44px] py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Продовжити до доставки →
                  </button>
                </div>
              </form>
            ` : ''}

            ${step === 2 ? `
              <form onsubmit="submitCheckoutStep2(event)" novalidate class="space-y-4">
                <h2 class="font-display text-2xl text-charcoal mb-2">Крок 2. Параметри доставки</h2>
                ${state.savedAddresses.length > 0 ? `
                  <div class="space-y-1.5">
                    <span class="block text-xs font-medium text-olive">Швидкий вибір збереженої адреси:</span>
                    <div class="flex flex-wrap gap-2">
                      ${state.savedAddresses.map((addr, idx) => `
                        <button type="button" onclick="applySavedAddress(${idx})" class="px-3 py-1.5 rounded-lg bg-parchment border border-hairline text-xs text-charcoal hover:border-burgundy transition">
                          ${escapeHtml(addr.city)} · ${escapeHtml(addr.branch)}
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
                ${document.getElementById('checkout-delivery-fields').innerHTML}
                <div class="pt-3 flex gap-3">
                  <button type="button" onclick="setCheckoutStep(1)" class="min-h-[44px] px-5 py-3 rounded-xl border border-hairline text-sm text-charcoal">← Назад</button>
                  <button type="submit" class="flex-1 min-h-[44px] py-3 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Перейти до підтвердження →
                  </button>
                </div>
              </form>
            ` : ''}

            ${step === 3 ? `
              <form onsubmit="finalizeOrder(event)" novalidate class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Крок 3. Перевірка та підтвердження</h2>
                <div class="p-4 rounded-xl bg-parchment/55 border border-hairline space-y-2.5 text-sm">
                  <div class="flex justify-between gap-4">
                    <span class="text-olive">Отримувач:</span>
                    <span class="font-medium text-charcoal text-right">${escapeHtml(contact.firstName)} ${escapeHtml(contact.lastName)}</span>
                  </div>
                  <div class="flex justify-between gap-4">
                    <span class="text-olive">${CHANNEL_LABELS[contact.channel] || 'Контакт'}:</span>
                    <span class="font-medium text-charcoal text-right">${escapeHtml(contact.channelValue)}</span>
                  </div>
                  <div class="flex justify-between gap-4">
                    <span class="text-olive">Доставка:</span>
                    <span class="font-medium text-charcoal text-right">${escapeHtml(checkoutDeliveryLabel(delivery))}</span>
                  </div>
                </div>
                <p class="text-xs text-olive leading-relaxed">
                  Оплата не списується автоматично - Єва зв’яжеться з вами, уточнить актуальну вартість і наявність за каталогом LR та погодить зручний спосіб оплати.
                </p>
                <input type="text" id="chk-website" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
                <div>
                  <label class="flex items-start gap-2.5 cursor-pointer text-xs text-olive">
                    <input id="chk-privacy" type="checkbox" class="mt-0.5 rounded border-hairline accent-[#7F3D42]" />
                    <span>Погоджуюся на обробку персональних даних для оформлення та супроводу замовлення *</span>
                  </label>
                  <p id="err-chk-privacy" class="hidden text-xs text-terracotta mt-1">Необхідна згода на обробку персональних даних</p>
                </div>
                <div id="checkout-turnstile" class="cf-turnstile-slot"></div>
                <p id="err-chk-server" class="hidden text-xs text-terracotta"></p>
                <div class="pt-2 flex gap-3">
                  <button type="button" onclick="setCheckoutStep(2)" class="min-h-[44px] px-5 py-3 rounded-xl border border-hairline text-sm text-charcoal">← Назад</button>
                  <button id="chk-submit-btn" type="submit" class="flex-1 min-h-[44px] py-3 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Надіслати замовлення Єві
                  </button>
                </div>
              </form>
            ` : ''}
          </div>

          <div class="lg:col-span-5 surface-card-parchment rounded-xl p-6 space-y-4">
            <h3 class="font-display text-2xl text-charcoal">Обрані товари</h3>
            <div id="checkout-cart-summary">${renderCheckoutCartSummary()}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function applySavedAddress(idx) {
  const addr = state.savedAddresses[idx];
  if (!addr) return;
  const delivery = state.checkout.delivery;
  state.checkout.delivery = {
    ...delivery, city: addr.city, branch: addr.branch, cityRef: '', pointRef: '', manual: true,
  };
  saveCheckoutDraft();
  renderApp();
}

function changeCheckoutChannel(ch) {
  if (!Object.hasOwn(CHECKOUT_CHANNEL_META, ch)) return;
  captureCheckoutContact();
  const contact = state.checkout.contact;
  contact.channel = ch;
  contact.channelValue = state.checkout.contactByChannel[ch];
  const input = document.getElementById('chk-channel-value');
  const meta = CHECKOUT_CHANNEL_META[ch];
  document.getElementById('chk-channel-label').textContent = meta.label;
  input.type = meta.type;
  input.placeholder = meta.placeholder;
  input.value = contact.channelValue;
  input.classList.remove('input-error');
  document.getElementById('err-chk-channel-value').classList.add('hidden');
  saveCheckoutDraft();
}

function setCheckoutStep(num) {
  state.checkout.step = num;
  saveCheckoutDraft();
  renderApp();
}

function submitCheckoutStep1(e) {
  e.preventDefault();
  const fn = document.getElementById('chk-fname');
  const ln = document.getElementById('chk-lname');
  const chVal = document.getElementById('chk-channel-value');
  const em = document.getElementById('chk-email');
  const channel = getSelectedRadioValue('chk-channel', state.checkout.contact.channel || 'instagram');

  let ok = true;
  [['chk-fname', fn], ['chk-lname', ln], ['chk-channel-value', chVal], ['chk-email', em]].forEach(([id, el]) => {
    const err = document.getElementById('err-' + id);
    if (!el.value.trim()) {
      el.classList.add('input-error');
      err.classList.remove('hidden');
      ok = false;
    } else {
      el.classList.remove('input-error');
      err.classList.add('hidden');
    }
  });
  if (!ok) return;

  state.checkout.contact = {
    firstName: fn.value.trim(),
    lastName: ln.value.trim(),
    channel,
    channelValue: chVal.value.trim(),
    email: em.value.trim()
  };
  setCheckoutStep(2);
}

function submitCheckoutStep2(e) {
  e.preventDefault();
  if (!validateCheckoutDelivery(state.checkout.delivery)) return;
  setCheckoutStep(3);
}

async function finalizeOrder(e) {
  e.preventDefault();
  const privacy = document.getElementById('chk-privacy');
  const privacyErr = document.getElementById('err-chk-privacy');
  const serverErr = document.getElementById('err-chk-server');
  const submitBtn = document.getElementById('chk-submit-btn');
  const honeypot = document.getElementById('chk-website')?.value || '';

  if (!privacy || !privacy.checked) {
    privacyErr?.classList.remove('hidden');
    return;
  }
  privacyErr?.classList.add('hidden');
  serverErr?.classList.add('hidden');
  if (submitBtn) submitBtn.disabled = true;

  const { contact, delivery } = state.checkout;

  try {
    const resp = await fetch('/api/consult/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({
        topic: 'order',
        items: state.cart,
        name: `${contact.firstName} ${contact.lastName}`.trim(),
        channel: contact.channel,
        contact_value: contact.channelValue,
        context: 'Замовлення з кошика',
        delivery,
        note: `Email: ${contact.email}`,
        privacy_consent: true,
        website: honeypot,
        cf_turnstile_response: getTurnstileToken('checkout-turnstile')
      })
    });
    const res = await resp.json();
    if (!resp.ok || !res.ok) {
      if (Array.isArray(res.unavailable) && res.unavailable.length) {
        removeUnavailableProducts(res.unavailable);
        refreshCartQuote();
      }
      if (serverErr) {
        serverErr.textContent = res.error || 'Не вдалося надіслати замовлення. Спробуйте ще раз.';
        serverErr.classList.remove('hidden');
      }
      return;
    }

    state.orders.unshift({
      id: res.id || Date.now(),
      date: new Date().toLocaleDateString('uk-UA'),
      items: res.quote.items.map(item => `${item.name} × ${item.qty} шт.`),
      delivery: checkoutDeliveryLabel(res.delivery || delivery),
      channel: CHANNEL_LABELS[contact.channel] || contact.channel
    });
    state.cart = [];
    state.checkout.orderCompleted = true;
    clearCheckoutDraft();
    state.checkout.orderQuote = res.quote;
    refreshCartQuote();
    state.checkout.lastOrderId = res.id || null;
    persistDemoState();
    updateHeaderBadges();
    renderApp();
    showToast('Запит на замовлення надіслано Єві');
  } catch (err) {
    if (serverErr) {
      serverErr.textContent = 'Помилка з’єднання. Перевірте інтернет і спробуйте ще раз.';
      serverErr.classList.remove('hidden');
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function renderAboutPage() {
  const ch = EVA_CONTACTS.channels;
  const legal = EVA_CONTACTS.legal;
  const configuredChannels = getConfiguredChannels();

  return `
    <div class="page-view glass-photo-section min-h-[75vh]">
      <img
        src="${SECTION_BACKGROUNDS.aboutPage}"
        alt=""
        aria-hidden="true"
        loading="lazy"
        onerror="this.style.display='none'"
        class="glass-photo-bg"
      />
      <div class="glass-photo-scrim" aria-hidden="true"></div>
      <div class="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8 pb-16 pt-6 space-y-10">
        <div class="glass-section-panel p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-5">
            <div class="h-[360px] sm:h-[420px] w-full">
              ${getEvaEditorialPortraitHtml('about-page', { clean: true, cropVariant: 'about' })}
            </div>
          </div>

          <div class="lg:col-span-7 space-y-5">
            <p class="editorial-kicker text-burgundy">Єва · Незалежна партнерка LR Health & Beauty в Україні</p>
            <h1 class="font-display text-3xl sm:text-5xl text-charcoal leading-tight">
              Особистий підбір догляду без зайвого тиску
            </h1>
            <p class="text-base text-charcoal/85 font-medium leading-relaxed">
              Мене звати <strong class="text-charcoal font-bold">Єва</strong>. Я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Із продукцією LR я знайома ще з дитинства, і саме з цього досвіду виріс мій персональний онлайн-простір.
            </p>
            <p class="text-base text-charcoal/85 font-medium leading-relaxed">
              Тут я представляю продукцію LR, допомагаю клієнтам із вибором, проводжу особисті консультації, приймаю замовлення та розповідаю зацікавленим людям про партнерську модель LR.
            </p>
            <div class="pt-2 flex flex-wrap gap-3">
              <button onclick="openConsultModal({ type: 'consultation', context: 'Консультація зі сторінки Про мене' })" class="px-6 py-3.5 rounded-[5px] bg-charcoal text-ivory text-sm font-bold hover:bg-burgundy transition">
                Замовити консультацію
              </button>
              <button onclick="navigate('partnership')" class="px-6 py-3.5 rounded-[5px] border border-charcoal text-charcoal text-sm font-bold hover:bg-charcoal hover:text-ivory transition">
                Дізнатися про партнерство
              </button>
            </div>
          </div>
        </div>

        <div id="lr-quality-section" class="glass-section-panel p-6 sm:p-10 space-y-6">
          <div class="space-y-2 max-w-3xl">
            <p class="editorial-kicker text-forest">Незалежний контроль</p>
            <h2 class="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
              Якість продукції LR, підтверджена незалежними перевірками
            </h2>
            <p class="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              Виробничі процеси та окремі продукти LR Health & Beauty проходять незалежні перевірки й сертифікацію. Натисніть на знак, щоб переглянути деталі.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${QUALITY_CERTIFICATES.map(cert => `
              <button
                type="button"
                onclick="openQualityCertModal(${inlineArgument(cert.slug)})"
                class="group text-left p-5 rounded-[6px] border border-charcoal/15 bg-ivory/85 text-charcoal hover:border-burgundy hover:bg-burgundy-soft/45 transition flex flex-col justify-between gap-3 min-h-[144px]"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] uppercase tracking-[0.14em] font-bold text-burgundy">Сертифікація LR</span>
                  <span class="text-xs font-bold text-olive group-hover:text-burgundy group-hover:translate-x-0.5 transition">→</span>
                </div>
                <div class="space-y-1.5">
                  <h3 class="font-display text-xl leading-snug group-hover:text-burgundy transition">${escapeHtml(cert.code)}</h3>
                  <p class="text-xs leading-relaxed text-olive line-clamp-2">
                    ${cert.officialText ? escapeHtml(cert.officialText) : 'Натисніть, щоб переглянути деталі перевірки.'}
                  </p>
                </div>
                <span class="text-[11px] font-bold text-burgundy underline underline-offset-4">Читати детальніше</span>
              </button>
            `).join('')}
          </div>

          <p class="text-xs text-olive">
            Знаки якості стосуються відповідних продуктів або виробничих процесів LR Health & Beauty.
          </p>
        </div>

        <div class="glass-section-panel p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-5 space-y-2">
            <p class="text-xs uppercase tracking-[0.16em] text-forest font-semibold">Статус та реквізити</p>
            <h2 class="font-display text-3xl text-charcoal">Інформація про власницю простору</h2>
            <p class="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              У цьому блоці розміщуються підтверджені контактні та реєстраційні дані підприємця (ФОП).
            </p>
          </div>
          <div class="lg:col-span-7 p-5 rounded-[6px] bg-ivory/75 border border-white/75 space-y-2.5 text-sm">
            <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-hairline">
              <span class="text-olive text-xs">ПІБ</span>
              <span class="text-charcoal font-medium">${escapeHtml(legal.entrepreneurName)}</span>
            </div>
            <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-hairline">
              <span class="text-olive text-xs">Статус діяльності</span>
              <span class="text-charcoal font-medium sm:text-right">${escapeHtml(EVA_CONTACTS.partnerStatus)}</span>
            </div>
            ${legal.fopRegistrationDetails ? `
              <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-hairline">
                <span class="text-olive text-xs">Реєстраційні реквізити ФОП</span>
                <span class="text-charcoal font-medium sm:text-right">${escapeHtml(legal.fopRegistrationDetails)}</span>
              </div>
            ` : ''}
            ${ch.email ? `
              <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-hairline">
                <span class="text-olive text-xs">Контактний email</span>
                <a href="mailto:${escapeHtml(ch.email)}" class="text-burgundy underline font-medium">${escapeHtml(ch.email)}</a>
              </div>
            ` : ''}
            ${ch.phone ? `
              <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-hairline">
                <span class="text-olive text-xs">Контактний телефон</span>
                <a href="tel:${escapeHtml(ch.phone.replace(/[^+\d]/g, ''))}" class="text-burgundy underline font-medium">${escapeHtml(ch.phone)}</a>
              </div>
            ` : ''}
            ${configuredChannels.length > 0 ? `
              <div class="pt-2 flex flex-wrap gap-2">
                ${configuredChannels.map(c => `<a href="${escapeHtml(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="px-3 py-1.5 rounded-lg bg-ivory border border-hairline text-xs text-charcoal hover:border-burgundy transition">${escapeHtml(c.label)}</a>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

function openQualityCertModal(slug) {
  const active = QUALITY_CERTIFICATES.find(c => c.slug === slug) || QUALITY_CERTIFICATES[0];
  if (!active) return;
  closeAllOverlays();
  const modal = document.getElementById('legal-modal');
  const content = document.getElementById('legal-modal-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <button onclick="closeLegalModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <span class="inline-block px-2.5 py-1 rounded bg-burgundy-soft text-burgundy text-[11px] font-semibold uppercase tracking-wider">Незалежна перевірка якості LR</span>
    <h3 class="font-display text-2xl sm:text-3xl text-charcoal mt-2 mb-4 pr-8">${escapeHtml(active.code)}</h3>
    <div class="space-y-3 text-sm text-charcoal/85 leading-relaxed">
      <p>${active.officialText ? escapeHtml(active.officialText) : 'Офіційний опис цієї перевірки якості LR ще не заповнено.'}</p>
      <p class="text-xs text-olive pt-2 border-t border-hairline">
        Знаки якості стосуються відповідних продуктів або виробничих процесів LR Health & Beauty.
      </p>
    </div>
    <div class="pt-5 mt-5 border-t border-hairline flex flex-wrap items-center justify-end gap-2.5">
      <button onclick="closeLegalModal(); openConsultModal({ type: 'consultation', context: ${inlineArgument(`Питання щодо перевірки якості LR: ${active.code}`)} })" class="min-h-[44px] px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-semibold hover:bg-burgundy-hover transition">
        Запитати Єву
      </button>
      <button onclick="closeLegalModal()" class="min-h-[44px] px-5 py-2.5 rounded-xl border border-charcoal text-xs font-medium text-charcoal hover:bg-charcoal hover:text-ivory transition">
        Закрити
      </button>
    </div>
  `;
  modal.classList.add('is-open');
}

function getSelectedPartnerCountry() {
  return PARTNER_COUNTRIES.find(c => c.name === partnerUiState.selectedCountry)
    || PARTNER_COUNTRIES.find(c => c.isDefault)
    || PARTNER_COUNTRIES[0];
}

function renderPartnerCountryCardInner() {
  const c = getSelectedPartnerCountry();
  if (!c) return '';
  if (c.minOrder) {
    return `
      <div class="space-y-3">
        <div class="flex items-center gap-2 text-sm font-semibold text-charcoal">
          <span class="text-xl">${escapeHtml(c.flag)}</span>
          <span>${escapeHtml(c.name)}</span>
        </div>
        <div>
          <p class="text-[11px] uppercase tracking-[0.14em] text-olive font-bold">Мінімальне замовлення</p>
          <p class="font-display text-3xl sm:text-4xl text-burgundy mt-1 tabular-nums">${escapeHtml(c.minOrder)}</p>
          <p class="text-xs text-olive mt-1.5">Актуальні умови уточнюйте перед замовленням.</p>
        </div>
        <button type="button" onclick="openConsultModal({ type: 'partnership', context: ${inlineArgument(`Умови старту LR - ${c.name} (${c.minOrder})`)} })" class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-[5px] bg-burgundy text-ivory text-xs font-bold hover:bg-burgundy-hover transition">
          Уточнити старт для ${escapeHtml(c.name)} →
        </button>
      </div>
    `;
  }
  return `
    <div class="space-y-3">
      <div class="flex items-center gap-2 text-sm font-semibold text-charcoal">
        <span class="text-xl">${escapeHtml(c.flag)}</span>
        <span>${escapeHtml(c.name)}</span>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-[0.14em] text-olive font-bold">Умови старту</p>
        <p class="font-display text-2xl sm:text-3xl text-charcoal mt-1">Умови уточнюйте у Єви</p>
        <p class="text-xs text-olive mt-1.5">Актуальні умови уточнюйте перед замовленням.</p>
      </div>
      <button type="button" onclick="openConsultModal({ type: 'partnership', context: ${inlineArgument(`Умови старту LR - ${c.name}`)} })" class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-[5px] bg-burgundy text-ivory text-xs font-bold hover:bg-burgundy-hover transition">
        Запитати умови для ${escapeHtml(c.name)} →
      </button>
    </div>
  `;
}

function renderPartnerCountriesChipsInner() {
  const q = (partnerUiState.countryQuery || '').trim().toLowerCase();
  const list = PARTNER_COUNTRIES.filter(c => !q || c.name.toLowerCase().includes(q));
  if (list.length === 0) {
    return `<p class="text-xs text-olive py-2">Країну за запитом «${escapeHtml(partnerUiState.countryQuery)}» не знайдено.</p>`;
  }
  return list.map(c => {
    const isSel = c.name === partnerUiState.selectedCountry;
    return `
      <button
        type="button"
        onclick="selectPartnerCountry(${inlineArgument(c.name)})"
        class="min-h-[40px] px-3 py-1.5 rounded-[4px] border text-xs font-semibold flex items-center justify-between gap-2 transition text-left ${isSel ? 'bg-burgundy text-ivory border-burgundy' : 'bg-ivory/90 text-charcoal border-charcoal/15 hover:border-burgundy hover:text-burgundy'}"
      >
        <span class="truncate">${escapeHtml(c.flag)} ${escapeHtml(c.name)}</span>
        <span class="text-[11px] shrink-0 tabular-nums ${isSel ? 'text-champagne' : 'text-olive'}">${c.minOrder ? escapeHtml(c.minOrder) : 'За запитом'}</span>
      </button>
    `;
  }).join('');
}

function selectPartnerFormat(fmt) {
  partnerUiState.selectedFormat = fmt;
  document.querySelectorAll('[data-partner-format]').forEach(card => {
    const isSel = card.dataset.partnerFormat === fmt;
    card.classList.toggle('border-burgundy', isSel);
    card.classList.toggle('bg-burgundy-soft/75', isSel);
    card.classList.toggle('border-charcoal/15', !isSel);
    card.classList.toggle('bg-ivory/85', !isSel);
    card.classList.toggle('hover:border-burgundy', !isSel);
    card.classList.toggle('hover:bg-burgundy-soft/35', !isSel);
    const badge = card.querySelector('[data-format-badge]');
    if (badge) {
      badge.classList.toggle('bg-burgundy', isSel);
      badge.classList.toggle('text-ivory', isSel);
      badge.classList.toggle('bg-paper-sand', !isSel);
      badge.classList.toggle('text-olive', !isSel);
      badge.textContent = isSel ? 'Обрано' : 'Обрати';
    }
  });
  const ctaBtn = document.getElementById('partner-format-cta');
  if (ctaBtn) {
    ctaBtn.textContent = fmt === 'vip'
      ? 'Обговорити формат VIP-клієнта з Євою →'
      : 'Обговорити старт бізнес-партнера з Євою →';
  }
  document.querySelectorAll('[data-sp-only="true"]').forEach(el => {
    el.classList.toggle('hidden', fmt !== 'business');
  });
}

function openSelectedFormatConsult() {
  const label = partnerUiState.selectedFormat === 'vip' ? 'VIP-клієнт' : 'Бізнес-партнер';
  openConsultModal({ type: 'partnership', context: `Формат співпраці: ${label}` });
}

function selectPartnerCountry(name) {
  partnerUiState.selectedCountry = name;
  const sel = document.getElementById('partner-country-select');
  if (sel && sel.value !== name) sel.value = name;
  const card = document.getElementById('partner-country-card');
  if (card) card.innerHTML = renderPartnerCountryCardInner();
  const chips = document.getElementById('partner-countries-grid');
  if (chips) chips.innerHTML = renderPartnerCountriesChipsInner();
}

function filterPartnerCountries(val) {
  partnerUiState.countryQuery = val;
  if (!partnerUiState.countriesExpanded && val.trim()) {
    partnerUiState.countriesExpanded = true;
    document.getElementById('partner-countries-wrap')?.classList.remove('hidden');
    const toggleBtn = document.getElementById('partner-countries-toggle-label');
    if (toggleBtn) toggleBtn.textContent = `Сховати список (${PARTNER_COUNTRIES.length} країн)`;
  }
  const chips = document.getElementById('partner-countries-grid');
  if (chips) chips.innerHTML = renderPartnerCountriesChipsInner();
}

function togglePartnerCountriesList() {
  partnerUiState.countriesExpanded = !partnerUiState.countriesExpanded;
  const wrap = document.getElementById('partner-countries-wrap');
  const label = document.getElementById('partner-countries-toggle-label');
  if (wrap) wrap.classList.toggle('hidden', !partnerUiState.countriesExpanded);
  if (label) {
    label.textContent = partnerUiState.countriesExpanded
      ? `Сховати список (${PARTNER_COUNTRIES.length} країн)`
      : `Переглянути всі ${PARTNER_COUNTRIES.length} країн`;
  }
}

function renderPartnershipPage() {
  const totalCountries = PARTNER_COUNTRIES.length;
  const ukraineEntry = PARTNER_COUNTRIES.find(c => c.name === 'Україна');
  const ukraineMinOrder = ukraineEntry && ukraineEntry.minOrder ? ukraineEntry.minOrder : '2 999 грн';
  const activeFmt = partnerUiState.selectedFormat;
  const selectedCountry = getSelectedPartnerCountry();

  return `
    <div class="page-view section-photo-bg scrim-dark" ${bgPhotoStyle('partnershipPage')}>
      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        <div class="glass-dark text-ivory rounded-md p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
          <div class="relative z-10 lg:col-span-8 space-y-5">
            <span class="inline-block px-3 py-1 rounded-full bg-ivory/15 text-champagne text-xs tracking-wider uppercase">Особиста консультація Єви</span>
            <h1 class="font-display text-3xl sm:text-5xl leading-tight font-normal">
              Знайомство з партнерською моделлю LR Health & Beauty
            </h1>
            <p class="text-sm sm:text-base text-ivory/85 leading-relaxed max-w-2xl">
              Я - Єва, незалежна партнерка LR Health & Beauty в Україні. Якщо вам цікаво дізнатися, як влаштована партнерська діяльність, я особисто проведу консультацію, познайомлю з асортиментом LR та розповім про навчання й підтримку.
            </p>
            <a href="#partner-form-block" class="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-7 py-3.5 rounded-xl bg-ivory text-charcoal text-sm font-semibold hover:bg-champagne transition">
              Дізнатися про партнерство
            </a>
          </div>
          <div class="relative z-10 lg:col-span-4 rounded-2xl bg-ivory/10 border border-ivory/20 p-6 space-y-3 text-sm">
            <p class="font-display text-2xl text-champagne">Про що поговоримо на консультації:</p>
            <ul class="space-y-2 text-xs text-ivory/85">
              <li>✓ Знайомство з партнерською моделлю LR</li>
              <li>✓ Знайомство з асортиментом продукції LR</li>
              <li>✓ Навчання, підтримка та особистий супровід Єви</li>
              <li>✓ Можливості розвитку власної партнерської діяльності</li>
            </ul>
          </div>
        </div>

        <!-- 1. ОБЕРИ ФОРМАТ СПІВПРАЦІ -->
        <section class="surface-card-ivory rounded-md p-6 sm:p-9 space-y-6">
          <div class="space-y-1.5">
            <p class="editorial-kicker text-burgundy">Формат участі</p>
            <h2 class="font-display text-3xl sm:text-4xl text-charcoal">Обери формат співпраці</h2>
            <p class="text-xs sm:text-sm text-olive">Натисніть на формат, який вам ближчий, і обговоріть деталі особисто з Євою.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              data-partner-format="business"
              onclick="selectPartnerFormat('business')"
              class="text-left p-5 sm:p-6 rounded-[6px] border-2 transition space-y-2.5 ${activeFmt === 'business' ? 'border-burgundy bg-burgundy-soft/75' : 'border-charcoal/15 bg-ivory/85 hover:border-burgundy hover:bg-burgundy-soft/35'}"
            >
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-2xl text-charcoal">Бізнес-партнер</h3>
                <span data-format-badge class="px-2.5 py-1 rounded-[4px] text-[11px] font-bold ${activeFmt === 'business' ? 'bg-burgundy text-ivory' : 'bg-paper-sand text-olive'}">${activeFmt === 'business' ? 'Обрано' : 'Обрати'}</span>
              </div>
              <p class="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                Розвивай власну клієнтську базу та команду, отримуй винагороду за умовами партнерської програми LR.
              </p>
            </button>

            <button
              type="button"
              data-partner-format="vip"
              onclick="selectPartnerFormat('vip')"
              class="text-left p-5 sm:p-6 rounded-[6px] border-2 transition space-y-2.5 ${activeFmt === 'vip' ? 'border-burgundy bg-burgundy-soft/75' : 'border-charcoal/15 bg-ivory/85 hover:border-burgundy hover:bg-burgundy-soft/35'}"
            >
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-2xl text-charcoal">VIP-клієнт</h3>
                <span data-format-badge class="px-2.5 py-1 rounded-[4px] text-[11px] font-bold ${activeFmt === 'vip' ? 'bg-burgundy text-ivory' : 'bg-paper-sand text-olive'}">${activeFmt === 'vip' ? 'Обрано' : 'Обрати'}</span>
              </div>
              <p class="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                Купуй продукцію для себе. Партнерські ціни зі знижкою 28-40% залежно від товару та актуальних умов.
              </p>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button id="partner-format-cta" type="button" onclick="openSelectedFormatConsult()" class="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-[5px] bg-burgundy text-ivory text-xs sm:text-sm font-bold hover:bg-burgundy-hover transition">
              ${activeFmt === 'vip' ? 'Обговорити формат VIP-клієнта з Євою →' : 'Обговорити старт бізнес-партнера з Євою →'}
            </button>
            <a href="#partner-form-block" class="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-3 rounded-[5px] border border-charcoal/25 text-xs sm:text-sm font-semibold text-charcoal hover:border-burgundy hover:text-burgundy transition">
              Заповнити форму нижче
            </a>
          </div>
        </section>

        <!-- 2. СТАРТОВІ НАБОРИ -->
        <section class="surface-card-ivory rounded-md p-6 sm:p-9 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-charcoal/12">
            <div class="space-y-1.5">
              <p class="editorial-kicker text-forest">Варіанти старту</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal">Стартові набори та власний вибір</h2>
              <p class="text-xs sm:text-sm text-olive">Оберіть власне поєднання продуктів або готовий стартовий набір і обговоріть деталі з Євою.</p>
            </div>
            <button type="button" onclick="openConsultModal({ type: 'partnership', context: ${inlineArgument(`Стартовий набір: Власний набір (від ${ukraineMinOrder})`)} })" class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-[5px] bg-burgundy text-ivory text-xs font-bold hover:bg-burgundy-hover transition shrink-0">
              Обговорити свій старт
            </button>
          </div>

          <div class="p-5 rounded-[6px] surface-card-parchment border border-charcoal/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 class="font-display text-2xl text-charcoal">Власний набір</h3>
              <p class="text-xs sm:text-sm text-olive mt-0.5">Сформуйте перше замовлення з продуктів LR, які підходять саме вам.</p>
            </div>
            <div class="sm:text-right shrink-0">
              <p class="font-display text-2xl sm:text-3xl text-burgundy tabular-nums">від ${escapeHtml(ukraineMinOrder)}</p>
              <p class="text-[11px] text-olive">Мінімальне замовлення в Україні</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${STARTER_SETS.map(s => `
              <article class="rounded-[6px] bg-ivory/90 border border-charcoal/15 overflow-hidden flex flex-col justify-between">
                <div>
                  ${s.imageUrl ? `
                    <div class="aspect-[4/3] bg-paper-sand overflow-hidden">
                      <img src="${escapeHtml(s.imageUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" decoding="async" class="w-full h-full object-cover" />
                    </div>
                  ` : ''}
                  <div class="p-5 space-y-3">
                    <div class="space-y-1">
                      <h3 class="font-display text-2xl text-charcoal leading-tight">${escapeHtml(s.title)}</h3>
                      ${s.priceLabel ? `<p class="font-display text-2xl text-burgundy tabular-nums">${escapeHtml(s.priceLabel)}</p>` : ''}
                      ${s.subtitle ? (() => {
                        const isSp = /СП/i.test(s.subtitle);
                        return `<p ${isSp ? `data-sp-only="true"` : ''} class="text-xs text-olive font-semibold ${isSp && activeFmt !== 'business' ? 'hidden' : ''}">${escapeHtml(s.subtitle)}</p>`;
                      })() : ''}
                    </div>
                    ${Array.isArray(s.items) && s.items.length > 0 ? `
                      <ul class="space-y-1.5 text-xs text-charcoal/85 pt-2 border-t border-charcoal/10">
                        ${s.items.map(it => `<li class="flex items-start gap-2"><span class="text-burgundy">•</span><span>${escapeHtml(it)}</span></li>`).join('')}
                      </ul>
                    ` : ''}
                    ${s.needsVerification ? `
                      <p class="text-[11px] text-olive bg-paper-sand/80 border border-charcoal/10 rounded-[4px] px-2.5 py-1.5">
                        Склад і вартість потребують підтвердження за актуальним каталогом LR перед оформленням.
                      </p>
                    ` : ''}
                  </div>
                </div>
                <div class="p-5 pt-0">
                  <button type="button" onclick="openConsultModal({ type: 'partnership', context: ${inlineArgument(`Стартовий набір: ${s.title}`)} })" class="w-full min-h-[44px] py-2.5 px-4 rounded-[5px] border border-burgundy text-burgundy text-xs font-bold hover:bg-burgundy hover:text-ivory transition">
                    Обговорити набір з Євою
                  </button>
                </div>
              </article>
            `).join('')}
          </div>

          <p class="text-xs text-olive leading-relaxed pt-2 border-t border-charcoal/10">
            Ціни наведені орієнтовно для України; актуальні склад, кількість СП, наявність та умови уточнюються особисто з Євою під час консультації. Дієтичні добавки не є лікарськими засобами й не замінюють збалансованого харчування; перед вживанням під час вагітності, грудного вигодовування, хронічних станів, прийому ліків, схильності до алергій або віку до 18 років обов’язково порадьтеся з лікарем.
          </p>
        </section>

        <!-- 3. КРАЇНИ ПРИСУТНОСТІ LR ТА УМОВИ СТАРТУ -->
        <section class="surface-card-ivory rounded-md p-6 sm:p-9 space-y-6">
          <div class="pb-5 border-b border-charcoal/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="space-y-1.5">
              <p class="editorial-kicker text-burgundy">Міжнародна присутність LR</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal leading-tight">Розвиваємо міжнародний бізнес</h2>
              <p class="text-xs sm:text-sm text-olive max-w-2xl">Партнерство з LR відкриває можливості працювати з клієнтами й командою на міжнародних ринках присутності компанії.</p>
            </div>
            <div class="sm:text-right shrink-0">
              <p class="font-display text-3xl sm:text-4xl text-burgundy leading-none tabular-nums">${totalCountries} країн</p>
              <p class="text-[11px] text-olive mt-1">країни присутності LR</p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-6 space-y-4">
              <div>
                <p class="editorial-kicker text-burgundy">Умови старту</p>
                <h3 class="font-display text-2xl sm:text-3xl text-charcoal mt-1">Обери свою країну</h3>
                <p class="text-xs sm:text-sm text-olive mt-1">Мінімальне замовлення залежить від країни. Оберіть країну зі списку або знайдіть за назвою.</p>
              </div>

              <div class="space-y-2.5">
                <label for="partner-country-select" class="block text-xs font-semibold text-charcoal">Країна</label>
                <select
                  id="partner-country-select"
                  onchange="selectPartnerCountry(this.value)"
                  class="w-full min-h-[44px] px-4 py-2.5 rounded-[5px] bg-parchment/60 border border-charcoal/20 text-base sm:text-sm text-charcoal focus:outline-none focus:border-burgundy"
                >
                  ${PARTNER_COUNTRIES.map(c => `
                    <option value="${escapeHtml(c.name)}" ${selectedCountry && selectedCountry.name === c.name ? 'selected' : ''}>
                      ${escapeHtml(c.flag)} ${escapeHtml(c.name)}
                    </option>
                  `).join('')}
                </select>

                <input
                  type="text"
                  value="${escapeHtml(partnerUiState.countryQuery)}"
                  oninput="filterPartnerCountries(this.value)"
                  placeholder="Швидкий пошук країни..."
                  class="w-full min-h-[44px] px-4 py-2.5 rounded-[5px] bg-ivory border border-charcoal/20 text-base sm:text-sm text-charcoal focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>

            <div id="partner-country-card" class="lg:col-span-6 p-6 rounded-[6px] surface-card-parchment border border-burgundy/25">
              ${renderPartnerCountryCardInner()}
            </div>
          </div>

          <div class="pt-4 border-t border-charcoal/12 space-y-4">
            <button
              type="button"
              onclick="togglePartnerCountriesList()"
              class="min-h-[44px] px-4 py-2 rounded-[5px] border border-charcoal/20 bg-paper-sand/70 text-xs font-bold text-charcoal hover:border-burgundy hover:text-burgundy transition inline-flex items-center gap-2"
            >
              <span>▸</span>
              <span id="partner-countries-toggle-label">${partnerUiState.countriesExpanded ? `Сховати список (${totalCountries} країн)` : `Переглянути всі ${totalCountries} країн`}</span>
            </button>

            <div id="partner-countries-wrap" class="${partnerUiState.countriesExpanded ? '' : 'hidden'}">
              <div id="partner-countries-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                ${renderPartnerCountriesChipsInner()}
              </div>
            </div>
          </div>
        </section>

        <div id="partner-form-block" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div class="lg:col-span-5 glass-card rounded-md p-6 sm:p-8 space-y-4">
            <p class="text-xs uppercase tracking-[0.16em] text-burgundy font-bold">Консультація щодо партнерства</p>
            <h2 class="font-display text-3xl sm:text-4xl text-charcoal">Особисте знайомство та відповіді на запитання</h2>
            <p class="text-sm text-charcoal/85 font-medium leading-relaxed">
              Залиште контакти та оберіть зручний спосіб зворотного зв’язку - Єва особисто зв’яжеться з вами, щоб розповісти про партнерську діяльність LR.
            </p>
            <p class="text-xs text-charcoal/80 bg-ivory/70 border border-white/60 p-4 rounded-md leading-relaxed">
              Зверніть увагу: ця форма є виключно запитом на особисту консультацію з Євою і не здійснює автоматичної реєстрації партнера в LR Health & Beauty.
            </p>
          </div>

          <div class="lg:col-span-7 surface-card-ivory rounded-md p-6 sm:p-10">
            <form id="partner-form" onsubmit="submitPartnerForm(event)" novalidate class="space-y-4">
              <div>
                <label for="part-name" class="block text-xs font-medium text-charcoal mb-1.5">Ваше ім’я *</label>
                <input id="part-name" type="text" placeholder="Ваше ім’я" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                <p id="err-part-name" class="hidden text-xs text-terracotta mt-1">Вкажіть ваше ім’я</p>
              </div>

              <div>
                <span class="block text-xs font-medium text-charcoal mb-1.5">Бажаний спосіб зв’язку *</span>
                <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Бажаний спосіб зв’язку">
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="instagram" checked onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="min-h-[44px] flex items-center justify-center text-center px-2 py-2 rounded-xl border border-hairline bg-parchment/45 text-[11px] sm:text-xs font-medium text-charcoal leading-tight peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Instagram Direct</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="telegram" onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="min-h-[44px] flex items-center justify-center text-center px-2 py-2 rounded-xl border border-hairline bg-parchment/45 text-[11px] sm:text-xs font-medium text-charcoal leading-tight peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Telegram</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="phone" onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="min-h-[44px] flex items-center justify-center text-center px-2 py-2 rounded-xl border border-hairline bg-parchment/45 text-[11px] sm:text-xs font-medium text-charcoal leading-tight peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Телефон</span>
                  </label>
                </div>
              </div>

              <div id="part-field-instagram">
                <label for="part-instagram" class="block text-xs font-medium text-charcoal mb-1.5">Ваш нік в Instagram *</label>
                <input id="part-instagram" type="text" placeholder="@ваш_нік_в_instagram" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                <p id="err-part-instagram" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш нікнейм в Instagram</p>
              </div>

              <div id="part-field-telegram" class="hidden">
                <label for="part-telegram" class="block text-xs font-medium text-charcoal mb-1.5">Ваш Telegram (@username або номер) *</label>
                <input id="part-telegram" type="text" placeholder="@username або +380..." class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                <p id="err-part-telegram" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш контакт у Telegram</p>
              </div>

              <div id="part-field-phone" class="hidden">
                <label for="part-phone" class="block text-xs font-medium text-charcoal mb-1.5">Ваш номер телефону *</label>
                <input id="part-phone" type="tel" placeholder="+380 (__) ___ __ __" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                <p id="err-part-phone" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш номер телефону</p>
              </div>

              <div>
                <label for="part-reason" class="block text-xs font-medium text-charcoal mb-1.5">Які запитання щодо партнерства вас цікавлять? *</label>
                <textarea id="part-reason" rows="3" placeholder="Напишіть коротко, про що ви хотіли б дізнатися на консультації..." class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm"></textarea>
                <p id="err-part-reason" class="hidden text-xs text-terracotta mt-1">Коротко опишіть ваше запитання</p>
              </div>

              <input type="text" id="part-website" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

              <div>
                <label class="flex items-start gap-2.5 cursor-pointer text-xs text-olive">
                  <input id="part-privacy" type="checkbox" class="mt-0.5 rounded border-hairline accent-[#8C4F52]" />
                  <span>Погоджуюся на обробку персональних даних для зворотного зв’язку від Єви *</span>
                </label>
                <p id="err-part-privacy" class="hidden text-xs text-terracotta mt-1">Необхідна згода на обробку персональних даних</p>
              </div>

              <div id="partner-turnstile" class="cf-turnstile-slot"></div>
              <p id="err-part-server" class="hidden text-xs text-terracotta"></p>

              <button id="part-submit-btn" type="submit" class="w-full py-4 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                Запитати про партнерство
              </button>
            </form>

            <div id="partner-success" class="hidden text-center py-8 space-y-3">
              <div class="w-12 h-12 rounded-full bg-moss/15 text-moss mx-auto flex items-center justify-center font-bold">✓</div>
              <h3 class="font-display text-3xl text-charcoal">Запит на консультацію збережено</h3>
              <p id="partner-success-text" class="text-sm text-olive max-w-md mx-auto leading-relaxed">
                Автоматична реєстрація партнера не відбувається - Єва особисто зв’яжеться з вами обраним способом.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updatePartnerChannelField() {
  const channel = getSelectedRadioValue('partner-channel', 'instagram');
  ['instagram', 'telegram', 'phone'].forEach(ch => {
    const box = document.getElementById(`part-field-${ch}`);
    const input = document.getElementById(`part-${ch}`);
    const err = document.getElementById(`err-part-${ch}`);
    if (box) box.classList.toggle('hidden', ch !== channel);
    if (input && ch !== channel) input.classList.remove('input-error');
    if (err && ch !== channel) err.classList.add('hidden');
  });
}

async function submitPartnerForm(e) {
  e.preventDefault();
  const channel = getSelectedRadioValue('partner-channel', 'instagram');
  const channelInput = document.getElementById(`part-${channel}`);
  const privacyInput = document.getElementById('part-privacy');
  const honeypotInput = document.getElementById('part-website');
  const serverErr = document.getElementById('err-part-server');
  const submitBtn = document.getElementById('part-submit-btn');

  const fields = [
    ['part-name', document.getElementById('part-name')],
    [`part-${channel}`, channelInput],
    ['part-reason', document.getElementById('part-reason')]
  ];
  let valid = true;
  fields.forEach(([id, el]) => {
    const err = document.getElementById('err-' + id);
    if (!el || !el.value.trim()) {
      el?.classList.add('input-error');
      err?.classList.remove('hidden');
      valid = false;
    } else {
      el.classList.remove('input-error');
      err?.classList.add('hidden');
    }
  });
  if (!privacyInput || !privacyInput.checked) {
    document.getElementById('err-part-privacy')?.classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('err-part-privacy')?.classList.add('hidden');
  }
  if (!valid) return;

  if (serverErr) serverErr.classList.add('hidden');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const resp = await fetch('/api/consult/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken()
      },
      body: JSON.stringify({
        topic: 'partnership',
        name: document.getElementById('part-name').value.trim(),
        channel,
        contact_value: channelInput.value.trim(),
        note: document.getElementById('part-reason').value.trim(),
        context: 'Сторінка Партнерство',
        privacy_consent: true,
        website: honeypotInput ? honeypotInput.value : '',
        cf_turnstile_response: getTurnstileToken('partner-turnstile')
      })
    });
    const res = await resp.json();
    if (!resp.ok || !res.ok) {
      if (serverErr) {
        serverErr.textContent = res.error || 'Не вдалося надіслати запит.';
        serverErr.classList.remove('hidden');
      }
      return;
    }

    const successText = document.getElementById('partner-success-text');
    if (successText) {
      successText.innerHTML = `Обраний спосіб зв’язку: <strong class="text-charcoal">${CHANNEL_LABELS[channel]}</strong> (${escapeHtml(channelInput.value.trim())}). Автоматичної реєстрації партнера в LR не відбувається - Єва зв’яжеться з вами особисто.`;
    }
    document.getElementById('partner-form').classList.add('hidden');
    document.getElementById('partner-success').classList.remove('hidden');
    showToast(`Запит на консультацію надіслано (${CHANNEL_LABELS[channel]})`);
  } catch (ex) {
    if (serverErr) {
      serverErr.textContent = 'Помилка з’єднання. Спробуйте ще раз.';
      serverErr.classList.remove('hidden');
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function renderAccountPage() {
  const tab = state.accountTab;
  const savedProducts = PRODUCTS.filter(p => state.wishlist.includes(p.id));
  const prof = state.profile || { firstName: '', lastName: '', contact: '', email: '' };

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1160px] mx-auto px-4 sm:px-8 pb-16 pt-6">
        <div class="pb-6 border-b border-charcoal/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p class="editorial-kicker text-burgundy">Ваш простір</p>
            <h1 class="font-display text-3xl sm:text-4xl text-charcoal mt-1">Особистий кабінет</h1>
          </div>
          <button onclick="openConsultModal({ type: 'consultation', context: 'Звернення з особистого кабінету' })" class="min-h-[44px] px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition self-start sm:self-auto">
            Зв’язатися з Євою
          </button>
        </div>

        <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-3 -mx-4 px-4 sm:mx-0 sm:px-0 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            ${[
              ['profile', 'Особисті дані'],
              ['orders', `Історія замовлень (${state.orders.length})`],
              ['addresses', `Збережені адреси (${state.savedAddresses.length})`],
              ['wishlist', `Обране (${state.wishlist.length})`]
            ].map(([id, label]) => `
              <button onclick="setAccountTab('${id}')" class="min-h-[44px] px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-medium whitespace-nowrap transition shrink-0 ${tab === id ? 'bg-burgundy text-ivory' : 'surface-card-ivory text-charcoal hover:border-burgundy'}">
                ${label}
              </button>
            `).join('')}
          </div>

          <div class="lg:col-span-9 surface-card-ivory rounded-xl p-6 sm:p-8">
            ${tab === 'profile' ? `
              <form onsubmit="saveAccountProfile(event)" class="space-y-5 max-w-lg">
                <div class="space-y-1">
                  <h2 class="font-display text-2xl text-charcoal">Особисті дані</h2>
                  <p class="text-xs text-olive">Збережіть контакти на цьому пристрої, щоб вони автоматично підставлялися при оформленні замовлення.</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label for="acc-fname" class="block text-xs text-olive mb-1">Ім’я</label>
                    <input id="acc-fname" type="text" value="${escapeHtml(prof.firstName)}" placeholder="Ваше ім’я" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  </div>
                  <div>
                    <label for="acc-lname" class="block text-xs text-olive mb-1">Прізвище</label>
                    <input id="acc-lname" type="text" value="${escapeHtml(prof.lastName)}" placeholder="Ваше прізвище" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  </div>
                  <div>
                    <label for="acc-contact" class="block text-xs text-olive mb-1">Зручний месенджер або телефон</label>
                    <input id="acc-contact" type="text" value="${escapeHtml(prof.contact)}" placeholder="@username або +380..." class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  </div>
                  <div>
                    <label for="acc-email" class="block text-xs text-olive mb-1">Email</label>
                    <input id="acc-email" type="email" value="${escapeHtml(prof.email)}" placeholder="name@example.com" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  </div>
                </div>
                <button type="submit" class="min-h-[44px] px-6 py-3 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
                  Зберегти дані
                </button>
              </form>
            ` : ''}

            ${tab === 'orders' ? `
              <div class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Історія замовлень</h2>
                ${state.orders.length === 0 ? `
                  <div class="p-6 rounded-xl surface-card-parchment space-y-3">
                    <p class="text-sm font-medium text-charcoal">У вас ще немає оформлених замовлень</p>
                    <p class="text-xs text-olive leading-relaxed">
                      Оберіть потрібні засоби у каталозі та надішліть запит - після цього замовлення з’явиться тут.
                    </p>
                    <button onclick="navigate('catalog')" class="min-h-[44px] px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
                      Перейти до каталогу
                    </button>
                  </div>
                ` : `
                  <div class="space-y-3">
                    ${state.orders.map(o => `
                      <div class="p-4 rounded-xl surface-card-parchment border border-hairline space-y-2 text-xs">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="font-bold text-charcoal">Замовлення #${escapeHtml(o.id)} · ${escapeHtml(o.date)}</span>
                          <span class="px-2.5 py-0.5 rounded-full bg-sage text-forest font-semibold">Надіслано Єві</span>
                        </div>
                        <ul class="list-disc pl-4 text-olive space-y-0.5">
                          ${(o.items || []).map(it => `<li>${escapeHtml(it)}</li>`).join('')}
                        </ul>
                        <p class="text-olive">Доставка: <strong class="text-charcoal">${escapeHtml(o.delivery)}</strong></p>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>
            ` : ''}

            ${tab === 'addresses' ? `
              <div class="space-y-5 max-w-lg">
                <h2 class="font-display text-2xl text-charcoal">Збережені адреси доставки</h2>
                <form onsubmit="addSavedAddress(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input id="addr-city" type="text" placeholder="Місто (напр. Київ)" class="px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  <input id="addr-branch" type="text" placeholder="Відділення або поштомат" class="px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base sm:text-sm" />
                  <button type="submit" class="sm:col-span-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
                    + Додати адресу
                  </button>
                </form>
                ${state.savedAddresses.length === 0 ? `
                  <p class="text-xs text-olive">Збережених адрес поки немає. Додайте відділення вище для швидшого оформлення замовлень.</p>
                ` : `
                  <div class="space-y-2.5">
                    ${state.savedAddresses.map((a, idx) => `
                      <div class="p-3.5 rounded-xl surface-card-parchment border border-hairline flex items-center justify-between gap-3 text-xs">
                        <div>
                          <p class="font-semibold text-charcoal">${escapeHtml(a.city)}</p>
                          <p class="text-olive">${escapeHtml(a.branch)}</p>
                        </div>
                        <button type="button" onclick="removeSavedAddress(${idx})" aria-label="Видалити адресу" class="w-9 h-9 rounded-lg flex items-center justify-center text-olive hover:text-terracotta hover:bg-sand/50 transition">✕</button>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>
            ` : ''}

            ${tab === 'wishlist' ? `
              <div class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Обрані товари</h2>
                ${savedProducts.length === 0 ? `
                  <p class="text-sm text-olive">Список обраного порожній.</p>
                ` : `
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    ${savedProducts.map(p => renderProductCard(p, 'grid')).join('')}
                  </div>
                `}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

function saveAccountProfile(e) {
  e.preventDefault();
  state.profile = {
    firstName: (document.getElementById('acc-fname')?.value || '').trim(),
    lastName: (document.getElementById('acc-lname')?.value || '').trim(),
    contact: (document.getElementById('acc-contact')?.value || '').trim(),
    email: (document.getElementById('acc-email')?.value || '').trim()
  };
  if (state.profile.firstName) state.checkout.contact.firstName = state.profile.firstName;
  if (state.profile.lastName) state.checkout.contact.lastName = state.profile.lastName;
  if (state.profile.contact) state.checkout.contact.channelValue = state.profile.contact;
  if (state.profile.email) state.checkout.contact.email = state.profile.email;
  persistDemoState();
  showToast('Особисті дані збережено');
}

function addSavedAddress(e) {
  e.preventDefault();
  const city = (document.getElementById('addr-city')?.value || '').trim();
  const branch = (document.getElementById('addr-branch')?.value || '').trim();
  if (!city || !branch) {
    showToast('Вкажіть місто та відділення доставки');
    return;
  }
  state.savedAddresses.push({ city, branch });
  persistDemoState();
  renderApp();
  showToast('Адресу доставки збережено');
}

function removeSavedAddress(idx) {
  state.savedAddresses.splice(idx, 1);
  persistDemoState();
  renderApp();
}

function setAccountTab(tab) {
  state.accountTab = tab;
  renderApp();
}

function renderDesignSystemPage() {
  const colors = [
    { name: 'Ivory (Базовий світлий)', hex: '#F7F4EE', darkText: true },
    { name: 'Warm Parchment', hex: '#F0E8DE', darkText: true },
    { name: 'Sand (Пісочний)', hex: '#E9E1D4', darkText: true },
    { name: 'Dusty Blush', hex: '#E6D5D1', darkText: true },
    { name: 'Muted Rose', hex: '#E9D7D5', darkText: true },
    { name: 'Soft Sage', hex: '#D6DED3', darkText: true },
    { name: 'Sage', hex: '#DCE3D8', darkText: true },
    { name: 'Champagne', hex: '#C6AD8B', darkText: true },
    { name: 'Burgundy (Primary CTA)', hex: '#8C4F52', darkText: false },
    { name: 'Forest (Кампанії)', hex: '#34483B', darkText: false },
    { name: 'Deep Plum (Footer)', hex: '#30272A', darkText: false },
    { name: 'Charcoal (Текст)', hex: '#292A26', darkText: false }
  ];

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1160px] mx-auto px-4 sm:px-8 pb-16 pt-6 space-y-12">
        <div class="pb-6 border-b border-charcoal/12">
          <p class="editorial-kicker text-burgundy">EVA · Boutique Editorial & Accent Glass</p>
          <h1 class="font-display text-4xl text-charcoal mt-1.5">Дизайн-система, палітра та авторська графіка</h1>
        </div>

        <div>
          <h2 class="font-display text-2xl text-charcoal mb-4">Розширена кольорова палітра</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            ${colors.map(c => `
              <div class="rounded-2xl border border-hairline overflow-hidden">
                <div class="h-20 p-3 flex items-end" style="background-color: ${c.hex}">
                  <span class="text-xs font-mono ${c.darkText ? 'text-charcoal' : 'text-ivory'}">${c.hex}</span>
                </div>
                <div class="p-3 surface-card-ivory text-xs font-medium text-charcoal">${escapeHtml(c.name)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <h2 class="font-display text-2xl text-charcoal mb-4">Авторська SVG-графіка (Monogram, Botanical Signature, Line Art)</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="surface-card-ivory rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
              ${getPersonalMonogramSvg('w-24 h-24', '#8C4F52')}
              <p class="text-xs font-semibold text-charcoal">Personal Monogram «ЄТ»</p>
            </div>
            <div class="surface-card-sage rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
              ${getBotanicalCornerSvg('w-32 h-32', '#34483B')}
              <p class="text-xs font-semibold text-charcoal">Botanical Aloe Signature</p>
            </div>
            <div class="surface-card-blush rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
              ${getFemaleContourLineSvg('w-32 h-32')}
              <p class="text-xs font-semibold text-charcoal">Abstract Continuous Line Art</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;
  switch (state.currentPage) {
    case 'catalog':
      root.innerHTML = renderCatalogPage();
      break;
    case 'product':
      root.innerHTML = renderProductPage();
      break;
    case 'checkout':
      root.innerHTML = renderCheckoutPage();
      if (state.checkout.step === 3) mountTurnstile('checkout-turnstile');
      break;
    case 'care-finder':
      root.innerHTML = typeof window.renderCareFinderPage === 'function' ? window.renderCareFinderPage() : '';
      break;
    case 'about':
      root.innerHTML = renderAboutPage();
      break;
    case 'partnership':
      root.innerHTML = renderPartnershipPage();
      mountTurnstile('partner-turnstile');
      break;
    case 'account':
      root.innerHTML = renderAccountPage();
      break;
    case 'design-system':
      root.innerHTML = renderDesignSystemPage();
      break;
    default:
      root.innerHTML = typeof window.renderHomePage === 'function' ? window.renderHomePage() : renderCatalogPage();
  }
  bindCheckoutDelivery(state.checkout.delivery);
  initScrollMotion();
  markLoadedImages(root);
  if (typeof window.initReviewsOverflowCheck === 'function') {
    requestAnimationFrame(() => window.initReviewsOverflowCheck());
  }
  updateHeaderTheme();
}

function applyInitialRoute() {
  const initial = window.EVA_INITIAL_ROUTE || {};
  if (initial.page) {
    state.currentPage = initial.page;
  }
  if (initial.productId) {
    state.selectedProductId = initial.productId;
  }
  if (initial.category) {
    state.catalog.category = CATEGORIES.some(category => category.id === initial.category) ? initial.category : 'all';
  }
  if (initial.tab) {
    state.accountTab = initial.tab;
  }
  syncNavHighlight(state.currentPage);
}

window.addEventListener('popstate', (event) => {
  if (event.state && event.state.page) {
    if (event.state.productId) state.selectedProductId = event.state.productId;
    navigate(event.state.page, event.state.subParam || null, false);
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state.cart.length) refreshCartQuote();
});

window.addEventListener('DOMContentLoaded', () => {
  closeAllOverlays();
  loadPersistedState();
  loadCheckoutDraft();
  applyContactConfiguration();
  updateHeaderBadges();

  const root = document.getElementById('app-root');
  const hasServerRenderedError = root && root.innerHTML.trim().length > 0;
  if (!hasServerRenderedError) {
    applyInitialRoute();
    renderApp();
    if (state.currentPage === 'checkout') refreshCartQuote();
    if (window.location.hash && window.location.hash.length > 1) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
          if (targetId === 'reviews-section') syncNavHighlight('reviews');
          if (targetId === 'footer-contacts') syncNavHighlight('contacts');
        }
      }, 120);
    }
  } else {
    updateHeaderTheme();
  }

  window.addEventListener('scroll', handleWindowScroll, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
    }
  });

  document.addEventListener('click', (e) => {
    const fcRoot = document.getElementById('floating-contact-root');
    if (fcRoot && !fcRoot.contains(e.target)) {
      toggleFloatingContact(false);
    }
  });

  function extractUaSubscriberDigits(raw) {
    const trimmed = String(raw || '').trim();
    const digits = trimmed.replace(/\D/g, '');
    if (!digits) return '';
    if (trimmed.startsWith('+')) {
      if (digits.startsWith('380')) return digits.slice(3, 12);
      if (digits === '3' || digits === '38') return '';
      return digits.slice(0, 9);
    }
    if (digits.startsWith('380') && digits.length > 3) return digits.slice(3, 12);
    if (digits.startsWith('0')) return digits.slice(1, 10);
    return digits.slice(0, 9);
  }

  function formatUaPhoneDigits(sub) {
    const d = sub.slice(0, 9);
    let out = '+380';
    if (d.length > 0) out += ' (' + d.slice(0, 2);
    if (d.length >= 2) out += ') ';
    if (d.length > 2) out += d.slice(2, 5);
    if (d.length > 5) out += ' ' + d.slice(5, 7);
    if (d.length > 7) out += ' ' + d.slice(7, 9);
    return out;
  }

  function setPhoneCaretByDigitCount(el, formatted, targetDigits, skipDelimiters = false) {
    let seen = 0;
    let newPos = formatted.length;
    for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i])) seen++;
      if (seen === targetDigits) {
        newPos = i + 1;
        if (skipDelimiters) {
          while (newPos < formatted.length && /\D/.test(formatted[newPos])) {
            newPos++;
          }
        }
        break;
      }
    }
    try { el.setSelectionRange(newPos, newPos); } catch (err) {}
  }

  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (el && el.tagName === 'INPUT' && el.type === 'tel') {
      if (!el.value.trim()) {
        el.value = '+380 ';
      }
      requestAnimationFrame(() => {
        try { el.setSelectionRange(el.value.length, el.value.length); } catch (err) {}
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    const el = e.target;
    if (!el || el.tagName !== 'INPUT' || el.type !== 'tel') return;
    if (e.key === 'Backspace') {
      const start = el.selectionStart || 0;
      const end = el.selectionEnd || 0;
      if (start === 0 && end === el.value.length) return;
      // Якщо курсор стоїть після не-цифри (' ', ')', '('), стираємо найближчу цифру ліворуч
      if (start === end && start > 4 && /\D/.test(el.value[start - 1])) {
        let digitIdx = start - 1;
        while (digitIdx >= 4 && /\D/.test(el.value[digitIdx])) {
          digitIdx--;
        }
        if (digitIdx >= 4) {
          e.preventDefault();
          const digitsLeft = el.value.slice(0, digitIdx).replace(/\D/g, '').length;
          const nextRaw = el.value.slice(0, digitIdx) + el.value.slice(digitIdx + 1);
          const sub = extractUaSubscriberDigits(nextRaw);
          const formatted = sub ? formatUaPhoneDigits(sub) : '+380 ';
          el.value = formatted;
          if (!sub) {
            try { el.setSelectionRange(formatted.length, formatted.length); } catch (err) {}
          } else {
            setPhoneCaretByDigitCount(el, formatted, Math.max(3, digitsLeft));
          }
        }
      }
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el || el.tagName !== 'INPUT' || el.type !== 'tel') return;
    const raw = el.value;
    if (!raw.trim()) return;

    const cursor = el.selectionStart || raw.length;
    const digitsBeforeCursor = raw.slice(0, cursor).replace(/\D/g, '').length;
    const sub = extractUaSubscriberDigits(raw);
    const formatted = sub ? formatUaPhoneDigits(sub) : '+380 ';
    el.value = formatted;

    if (!sub) {
      try { el.setSelectionRange(formatted.length, formatted.length); } catch (err) {}
    } else {
      const isDeleting = e.inputType && e.inputType.startsWith('delete');
      setPhoneCaretByDigitCount(el, formatted, Math.max(3, Math.min(3 + sub.length, digitsBeforeCursor)), !isDeleting);
    }
  });

  document.addEventListener('focusout', (e) => {
    const el = e.target;
    if (el && el.tagName === 'INPUT' && el.type === 'tel') {
      const sub = extractUaSubscriberDigits(el.value);
      if (!sub) {
        el.value = '';
      }
    }
  });
});
