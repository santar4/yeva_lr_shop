/**
 * ЄДИНА КОНФІГУРАЦІЯ ПРОФІЛЮ, КОНТАКТІВ ТА ЮРИДИЧНОЇ ІНФОРМАЦІЇ ЄВИ ТАРАН
 * Залишайте незаповнені поля порожніми ('') — сайт не показуватиме фіктивні дані
 * або неактивні кнопки відвідувачам. Банківський IBAN на сторінці не виводиться.
 */
const CLD_OVERRIDES = (typeof window !== 'undefined' && window.EVA_CLOUDINARY_OVERRIDES) ? window.EVA_CLOUDINARY_OVERRIDES : {};

function cldUrl(url, width = 900, mode = 'default') {
  if (!url) return '';
  const normalized = String(url).replace(/^http:\/\//i, 'https://');
  const marker = '/upload/';
  if (!normalized.includes(marker)) return normalized;
  if (/\/upload\/(?:[a-z]{1,3}_[^/]+)(?:,[a-z]{1,3}_[^/]+)*\//.test(normalized)) return normalized;
  let transform = `f_auto,q_auto:good,c_limit,w_${width}`;
  if (mode === 'bg') {
    transform = `f_auto,q_auto:eco,c_limit,w_${width}`;
  } else if (mode === 'portrait') {
    transform = `f_auto,q_auto:good,c_fill,g_face,w_${width}`;
  }
  return normalized.replace(marker, `${marker}${transform}/`);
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
  superOmegaRoses: 'https://res.cloudinary.com/delonpzna/image/upload/v1797703805/eva_lr_shop/products/lr-super-omega-roses.webp'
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
const PRICE_PENDING_LABEL = 'Ціна уточнюється за каталогом LR';

const CLIENT_REVIEWS = [
  {
    author: 'Приклад клієнта (демо)',
    series: 'Серія LR Aloe Via',
    type: 'Демо-приклад · Текст',
    text: 'Дуже сподобалася особиста консультація з Євою — швидко розібралися з базовим доглядом, без нав’язування зайвих засобів.'
  },
  {
    author: 'Приклад клієнта (демо)',
    series: 'Серія LR Zeitgard',
    type: 'Демо-приклад · Фото + текст',
    text: 'Зручно, що можна пройти короткий підбір і потім уточнити всі деталі напряму. Отримала зрозумілу схему ранкового та вечірнього догляду.'
  },
  {
    author: 'Приклад клієнта (демо)',
    series: 'Лінійка LR Lifetakt',
    type: 'Демо-приклад · Текст',
    text: 'Дякую за уважний супровід та допомогу з вибором подарункового набору. Обов’язково звертатимуся ще.'
  }
];

const FEATURED_VIDEO_REVIEW = {
  title: 'Відеоогляд домашнього догляду після консультації',
  author: 'Демо-приклад відеовідгуку',
  series: 'Серія LR Aloe Via',
  description: 'Короткий формат відеовражень клієнта після персонального підбору від Єви Таран (місце для реального відеофайлу).',
  videoUrl: '',
  posterUrl: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 900)
};

const PHOTO_REVIEWS = [
  {
    label: 'Набір базового догляду',
    caption: 'LR Aloe Via Special Care',
    imageUrl: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 700)
  },
  {
    label: 'Вечірня рутина догляду',
    caption: 'LR Zeitgard Racine + Q10',
    imageUrl: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 700)
  },
  {
    label: 'Щоденні звички догляду',
    caption: 'LR Lifetakt Super Omega',
    imageUrl: cldUrl(CLD_ASSETS.superOmegaTulips, 700)
  },
  {
    label: 'Святкове пакування',
    caption: 'LR Aloe Via Christmas Box',
    imageUrl: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 700)
  }
];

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
  perfume: cldUrl(CLD_ASSETS.superOmegaRoses, 900),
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
    description: 'Святкові ідеї догляду та сезонні пропозиції з асортименту LR — актуальну наявність і ціни уточнюємо при оформленні.'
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
  { id: 'aloe-via', name: 'LR Aloe Via — Догляд з Алое Вера', desc: '44 товари: серія Aloe Fermented, обличчя, тіло, волосся, діти, чоловіки, спецдогляд', accent: 'sage', imageUrl: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 1000) },
  { id: 'zeitgard', name: 'LR Zeitgard — Догляд за обличчям та Anti-Age', desc: '23 товари: Beauty Diamonds, Serox, Powerlift, сироватки, нічні маски', accent: 'blush', imageUrl: cldUrl(CLD_ASSETS.zeitgardRacineQ10, 1000) },
  { id: 'drinking-gels', name: 'LR Lifetakt — Питні гелі Aloe Vera', desc: 'LR Health Mission: Honey, Peach, Immune Plus, Sivera, Active Freedom', accent: 'sage', imageUrl: cldUrl(CLD_ASSETS.aloeDrinkingGel, 1000) },
  { id: 'vitamins-5in1', name: 'LR Lifetakt — Вітаміни, мінерали та 5в1', desc: 'ProBalance, Mind Master, Super Omega, Vita Active, Colostrum, 5in1 Beauty Elixir', accent: 'parchment', imageUrl: cldUrl(CLD_ASSETS.superOmegaTulips, 1000) },
  { id: 'figuactiv', name: 'LR Figuactiv — Програма Body Mission', desc: '13 товарів: коктейлі, супи, ягідний боул, набори на 1 і 3 місяці', accent: 'ivory', imageUrl: cldUrl(CLD_ASSETS.figuActive, 1000) },
  { id: 'microsilver-sets', name: 'LR Microsilver Plus та сезонні набори', desc: 'Спецдогляд із мікросріблом + лімітовані колекції й акційні набори місяця', accent: 'blush', imageUrl: cldUrl(CLD_ASSETS.aloeViaChristmasBox, 1000) }
];

const PRODUCTS = [
  {
    id: 'lr-aloe-via-special-care',
    name: 'LR Aloe Via — Набір Aloe Vera Special Care / Fermented',
    series: 'LR Aloe Via',
    category: 'aloe-via',
    categoryLabel: 'LR Aloe Via',
    purpose: 'Щоденний догляд',
    promoCampaigns: ['new-year', 'winter-sets'],
    skinTypes: ['dry', 'sensitive', 'normal', 'combo'],
    goals: ['hydration', 'soothing'],
    badge: 'Хіт продажів',
    imageUrl: cldUrl(CLD_ASSETS.aloeViaSpecialCare, 900),
    gallery: [cldUrl(CLD_ASSETS.aloeViaSpecialCare, 1100), cldUrl(CLD_ASSETS.aloeViaChristmasBox, 1100)],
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
    name: 'LR Zeitgard — Догляд за обличчям (Beauty Diamonds / Serox / Powerlift)',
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
    name: 'LR Lifetakt — Питний гель Aloe Vera (Immune Plus / Honey / Peach / Sivera / Freedom)',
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
    name: 'LR Lifetakt — ProBalance (мінеральний комплекс)',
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
    description: 'LR Lifetakt ProBalance — дієтична добавка з мінералами та мікроелементами. Не є лікарським засобом. Склад та рекомендації щодо споживання наводяться відповідно до офіційної етикетки LR.',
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
    name: 'LR Lifetakt — Mind Master (Formula Green / Gold)',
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
    description: 'LR Lifetakt Mind Master — популярний функціональний напій серії LR Lifetakt у варіантах Formula Green та Formula Gold. Не є лікарським засобом.',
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
    name: 'LR Lifetakt — Super Omega (комплекс Омега-3)',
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
    description: 'LR Lifetakt Super Omega Capsules — комплекс Омега-3 для щоденного доповнення раціону. Не є лікарським засобом. Точний склад та кількість капсул уточнюються за каталогом LR.',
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
    name: 'LR Lifetakt — 5in1 Beauty Elixir (Еліксир краси 5в1)',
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
    shortDesc: 'Еліксир краси 5в1 у питних ампулах — окремий флагманський акцент на офіційному сайті LR в Україні. Не є лікарським засобом.',
    description: 'LR Lifetakt 5in1 Beauty Elixir — зручний формат питних шотів для щоденної б’юті-рутини зсередини. Також у лінійці доступний 5in1 Men’s Shot. Не є лікарським засобом.',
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
    name: 'LR Figuactiv — Body Mission (коктейлі, супи та програма розумного харчування)',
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
    description: 'LR Figuactiv — програма розумного харчування Body Mission: шейки (Tasty Caramel, Lovely Coffee, Smooth Cocoa, Fruity Strawberry, Soft Vanilla), супи (Yummy Veggie, Sweet Potato), Berry Dream Bowl та Crusty Raspberry Flakes.',
    specs: [
      ['Лінійка', 'LR Figuactiv'],
      ['Категорія', 'Програма Body Mission'],
      ['Наявність', AVAILABILITY_NOTE]
    ],
    ingredients: '',
    usage: ''
  }
];

function formatProductPrice(product) {
  return product.price ? escapeHtml(product.price) : PRICE_PENDING_LABEL;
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
  cart: [
    { productId: 'lr-aloe-via-special-care', qty: 1 }
  ],
  wishlist: ['lr-zeitgard-face'],
  checkout: {
    step: 1,
    contact: { firstName: '', lastName: '', channel: 'instagram', channelValue: '', email: '' },
    delivery: { city: 'Київ', type: 'branch', branch: '' },
    demoCompleted: false
  },
  reviews: {
    activeSlide: 0
  },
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

function unlockPageScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

function closeAllOverlays() {
  ['mobile-menu', 'search-overlay', 'cart-drawer'].forEach(id => {
    document.getElementById(id)?.classList.remove('is-open');
  });
  ['consult-modal', 'quick-view-modal', 'review-modal', 'legal-modal'].forEach(id => {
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
        <p class="text-[10px] text-olive mt-1">Фото продукції буде додано</p>
      </div>
    </div>
  `;

  if (imgSrc) {
    return `
      <img
        src="${escapeHtml(imgSrc)}"
        alt="${escapeHtml(product ? product.name : 'Продукція догляду')}"
        loading="lazy"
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
    showToast('Фотографію Єви Таран додано в макет');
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
    return `
      <div class="group relative w-full h-full select-none overflow-hidden rounded-[4px] border border-charcoal/12 bg-parchment/60">
        ${hasPhoto ? `
          <img
            src="${portraitSrc}"
            alt="Єва Таран — незалежна партнерка LR Health & Beauty в Україні"
            class="${imgCropClass}"
          />
          <label for="${inputId}" class="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition duration-200 absolute top-3 right-3 z-20 px-3 py-1.5 rounded-[4px] glass-card text-[11px] font-bold text-charcoal hover:bg-burgundy hover:text-ivory cursor-pointer">
            Змінити фото
          </label>
          <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
        ` : `
          <div class="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-parchment via-ivory to-dusty-blush/50">
            <div class="opacity-20 absolute inset-0 flex items-center justify-center pointer-events-none">
              ${getFemaleContourLineSvg('w-44 h-52')}
            </div>
            <div class="relative z-10 space-y-2.5">
              <div class="mx-auto flex justify-center">${getPersonalMonogramSvg('w-14 h-14', '#7F3D42')}</div>
              <p class="font-display italic text-2xl text-charcoal">Єва Таран</p>
              <label for="${inputId}" class="inline-block px-4 py-2 rounded-full bg-ivory border border-burgundy/40 text-xs font-semibold text-burgundy hover:bg-burgundy hover:text-ivory transition cursor-pointer">
                + Підставити фото Єви
              </label>
              <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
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
        <img src="${portraitSrc}" alt="Єва Таран — незалежна партнерка LR Health & Beauty в Україні" class="absolute inset-x-8 sm:inset-x-12 bottom-0 top-12 w-[calc(100%-4rem)] sm:w-[calc(100%-6rem)] h-[calc(100%-3rem)] object-cover object-top rounded-t-[160px] border-x border-t border-champagne/40 shadow-sm" />
      ` : `
        <div class="relative z-10 my-auto mx-auto w-56 sm:w-64 h-64 sm:h-72 rounded-t-[130px] rounded-b-2xl bg-parchment/85 border border-champagne/55 flex flex-col items-center justify-center p-5 text-center shadow-xs">
          <div class="opacity-25 absolute inset-0 flex items-center justify-center">
            ${getFemaleContourLineSvg('w-44 h-52')}
          </div>
          <div class="relative z-10 space-y-2">
            <div class="mx-auto flex justify-center">
              ${getPersonalMonogramSvg('w-16 h-16', '#8C4F52')}
            </div>
            <p class="font-display italic text-2xl text-charcoal">Єва Таран</p>
            <p class="text-[11px] text-olive leading-snug">Місце для портретної фотографії власниці</p>
            <label for="${inputId}" class="inline-block mt-1 px-3 py-1.5 rounded-full bg-ivory border border-burgundy/40 text-[10px] font-semibold text-burgundy hover:bg-burgundy hover:text-ivory transition cursor-pointer">
              + Підставити фото Єви
            </label>
            <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
          </div>
        </div>
      `}

      <div class="relative z-20 flex items-center justify-between gap-2">
        <span class="px-3.5 py-1.5 rounded-full bg-ivory/95 text-[11px] uppercase tracking-wider text-charcoal border border-hairline">
          Єва Таран · Personal Beauty Space
        </span>
        ${hasPhoto ? `
          <label for="${inputId}" class="px-2.5 py-1 rounded-full bg-ivory/90 border border-hairline text-[10px] font-medium text-burgundy hover:border-burgundy cursor-pointer">
            Змінити фото
          </label>
          <input id="${inputId}" type="file" accept="image/*" onchange="handleOwnerPhotoUpload(this)" class="hidden" />
        ` : `
          <span class="px-2.5 py-1 rounded-full bg-burgundy-soft text-burgundy text-[10px] font-semibold">
            Editorial Frame
          </span>
        `}
      </div>
    </div>
  `;
}

function loadPersistedDemoState() {
  try {
    const savedPortrait = localStorage.getItem('eva_lr_custom_portrait');
    if (savedPortrait) state.customPortraitDataUrl = savedPortrait;

    const raw = localStorage.getItem('eva_lr_demo_state_v5');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.wishlist)) {
      state.wishlist = parsed.wishlist.filter(id => PRODUCTS.some(p => p.id === id));
    }
    if (Array.isArray(parsed.cart)) {
      state.cart = parsed.cart.filter(item => PRODUCTS.some(p => p.id === item.productId));
    }
    if (parsed.quiz && typeof parsed.quiz === 'object') {
      state.quiz = { ...state.quiz, ...parsed.quiz };
    }
  } catch (err) {}
}

function persistDemoState() {
  try {
    localStorage.setItem('eva_lr_demo_state_v5', JSON.stringify({
      wishlist: state.wishlist,
      cart: state.cart,
      quiz: state.quiz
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
        ${!legal.fopRegistrationDetails ? `
          <p class="text-xs text-olive">
            Реєстраційні реквізити ФОП та прямі контактні дані будуть додані до цього розділу після завершення оформлення та запуску сайту.
          </p>
        ` : ''}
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
        <p>Наявність продукції, актуальна вартість та спосіб доставки уточнюються під час оформлення замовлення.</p>
        <p>У поточній версії сайту розділ кошика та оформлення працює як демонстраційний інтерфейс майбутньої покупки без підключення реальних платіжних шлюзів і служб доставки.</p>
        <p class="text-xs text-olive/85">Детальні умови оплати, доставки та повернення будуть опубліковані тут після їх фінального затвердження перед запуском інтернет-магазину.</p>
      </div>
    `;
  } else if (docType === 'privacy') {
    badge = 'Персональні дані';
    title = 'Політика конфіденційності';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <p>Цей розділ призначений для Політики конфіденційності персонального сайту ${escapeHtml(EVA_CONTACTS.ownerFullName)}.</p>
        <p>Контактні дані, залишені у формах консультації (ім’я, обраний канал зв’язку та опис запиту), призначені виключно для зворотного зв’язку з користувачем. У поточній версії прототипу форми працюють локально у браузері без передачі даних на зовнішні сервери.</p>
        <p class="text-xs text-olive/85">Повний юридичний текст політики конфіденційності буде додано перед публічним запуском сайту.</p>
      </div>
    `;
  } else {
    badge = 'Правила сервісу';
    title = 'Умови користування та продажу';
    body = `
      <div class="space-y-3 text-sm text-olive leading-relaxed">
        <p>Цей розділ призначений для Умов користування сайтом та умов продажу товарів ${escapeHtml(EVA_CONTACTS.ownerFullName)} (${escapeHtml(EVA_CONTACTS.partnerStatus)}).</p>
        <p>На етапі прототипу сайт не здійснює прийом оплат, автоматичну обробку замовлень або реєстрацію партнерів.</p>
        <p class="text-xs text-olive/85">Повний юридичний текст оферти, правил продажу та повернення буде розміщено після затвердження всіх реквізитів і процесів.</p>
      </div>
    `;
  }

  content.innerHTML = `
    <button onclick="closeLegalModal()" aria-label="Закрити" class="absolute top-4 right-4 p-2 rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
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
    <button onclick="closeSearchOverlay(); openProduct('${p.id}')" class="flex items-center gap-3 p-2.5 rounded-xl surface-card-ivory hover:border-burgundy text-left transition">
      <div class="w-11 h-11 rounded-lg placeholder-art shrink-0 overflow-hidden">${getProductVisualHtml(p, true)}</div>
      <div class="min-w-0">
        <p class="text-xs font-medium text-charcoal truncate">${p.name}</p>
        <p class="text-[11px] text-olive">${p.categoryLabel} · ${formatProductPrice(p)}</p>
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

function toggleFaqAccordion(index) {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item, idx) => {
    const btn = item.querySelector('.faq-trigger');
    if (idx === index) {
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      if (btn) btn.setAttribute('aria-expanded', String(willOpen));
      state.activeFaqIndex = willOpen ? index : -1;
    } else {
      item.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

function navigate(page, subParam = null, pushHistory = true) {
  closeAllOverlays();
  state.currentPage = page;
  if (page === 'account' && subParam) state.accountTab = subParam;
  if (page === 'catalog' && subParam) state.catalog.category = subParam;
  if (page === 'checkout') {
    state.checkout.step = 1;
    state.checkout.demoCompleted = false;
  }

  syncNavHighlight(page);
  renderApp();

  if (pushHistory && window.history && typeof window.history.pushState === 'function') {
    const targetUrl = getUrlForPage(page, subParam);
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.pushState({ page, subParam, productId: state.selectedProductId }, '', targetUrl);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToSection(id) {
  closeAllOverlays();
  const navKey = id === 'reviews-section' ? 'reviews' : (id === 'footer-contacts' ? 'contacts' : state.currentPage);
  if (state.currentPage !== 'home' && id !== 'footer-contacts') {
    navigate('home');
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      syncNavHighlight(navKey);
    }, 100);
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
    existing.qty += qty;
  } else {
    state.cart.push({ productId, qty });
  }
  persistDemoState();
  updateHeaderBadges(true);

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
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  persistDemoState();
  updateHeaderBadges();
  renderCartDrawer();
  if (state.currentPage === 'checkout') renderApp();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.productId !== productId);
  persistDemoState();
  updateHeaderBadges();
  renderCartDrawer();
  if (state.currentPage === 'checkout') renderApp();
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast('Додано до списку обраного');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Видалено зі списку обраного');
  }
  persistDemoState();
  updateHeaderBadges();
  renderApp();
}

function openCartDrawer() {
  closeAllOverlays();
  renderCartDrawer();
  document.getElementById('cart-drawer').classList.add('is-open');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('is-open');
  unlockPageScroll();
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-drawer-footer');
  const countEl = document.getElementById('cart-drawer-count');
  const unitsEl = document.getElementById('cart-total-units');

  const totalUnits = state.cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = `${totalUnits} ${totalUnits === 1 ? 'позиція' : 'позицій'} обрано`;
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
  container.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.productId);
    if (!p) return '';
    return `
      <div class="flex gap-4 p-3.5 rounded-xl surface-card-parchment">
        <div onclick="closeCartDrawer(); openProduct('${p.id}')" class="w-16 h-20 rounded-lg placeholder-art shrink-0 cursor-pointer overflow-hidden">
          ${getProductVisualHtml(p, true)}
        </div>
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 onclick="closeCartDrawer(); openProduct('${p.id}')" class="text-sm font-medium text-charcoal leading-snug cursor-pointer hover:text-burgundy">${p.name}</h4>
              <button onclick="removeFromCart('${p.id}')" aria-label="Видалити" class="text-olive hover:text-terracotta p-1">✕</button>
            </div>
            <p class="text-xs text-olive mt-1">${formatProductPrice(p)}</p>
          </div>
          <div class="flex items-center justify-between mt-3">
            <div class="inline-flex items-center border border-hairline rounded-lg bg-ivory">
              <button onclick="updateCartQty('${p.id}', -1)" class="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-sand/60 rounded-l-lg">−</button>
              <span class="w-8 text-center text-xs font-medium tabular-nums">${item.qty}</span>
              <button onclick="updateCartQty('${p.id}', 1)" class="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-sand/60 rounded-r-lg">+</button>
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

  document.getElementById('consult-modal').classList.add('is-open');
  setTimeout(() => document.getElementById('consult-name')?.focus(), 50);
}

function closeConsultModal() {
  document.getElementById('consult-modal').classList.remove('is-open');
  unlockPageScroll();
}

function submitConsultForm(e) {
  e.preventDefault();
  const nameInput = document.getElementById('consult-name');
  const channel = getSelectedRadioValue('consult-channel', 'instagram');
  const channelInput = document.getElementById(`consult-${channel}`);
  const channelErr = document.getElementById(`err-consult-${channel}`);
  const privacyInput = document.getElementById('consult-privacy');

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

  const successText = document.getElementById('consult-success-text');
  if (successText) {
    successText.innerHTML = `Обраний спосіб зв’язку: <strong class="text-charcoal">${CHANNEL_LABELS[channel]}</strong> (${escapeHtml(channelInput.value.trim())}). Це демонстрація форми прототипу — у робочій версії сайту запит надходитиме особисто Єві Таран.`;
  }

  document.getElementById('consult-form-wrapper').classList.add('hidden');
  document.getElementById('consult-success-state').classList.remove('hidden');
  showToast(`Демо-запит сформовано (${CHANNEL_LABELS[channel]})`);
}

function openQuickView(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  closeAllOverlays();
  const modal = document.getElementById('quick-view-modal');
  const content = document.getElementById('quick-view-content');

  content.innerHTML = `
    <button onclick="closeQuickView()" aria-label="Закрити" class="absolute top-5 right-5 p-2 rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
    <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
      <div class="sm:col-span-5 aspect-[4/5] rounded-2xl placeholder-art border border-hairline overflow-hidden relative flex items-center justify-center">
        ${getProductVisualHtml(p)}
      </div>
      <div class="sm:col-span-7 space-y-4">
        <div class="text-xs text-olive">
          <span class="text-burgundy font-semibold uppercase tracking-wider">${p.categoryLabel}</span> · <span>${formatProductSku(p)}</span>
        </div>
        <h3 class="font-display text-3xl text-charcoal leading-tight">${p.name}</h3>
        <p class="text-sm text-olive leading-relaxed">${p.shortDesc}</p>
        <div class="p-3.5 rounded-xl bg-parchment/80 border border-hairline space-y-1">
          <p class="text-sm font-semibold text-charcoal">${formatProductPrice(p)}</p>
          <p class="text-[11px] text-olive">${AVAILABILITY_NOTE}</p>
        </div>
        <div class="pt-1 flex flex-col sm:flex-row gap-2.5">
          <button onclick="addToCart('${p.id}', 1, this)" class="flex-1 py-3.5 px-5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
            Додати до кошика
          </button>
          <button onclick="closeQuickView(); openProduct('${p.id}')" class="py-3.5 px-5 rounded-xl border border-charcoal text-charcoal text-xs font-medium hover:bg-sand transition">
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
          onclick="openPromoCatalog('${escapeHtml(b.campaignId)}')"
          role="button"
          tabindex="0"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPromoCatalog('${escapeHtml(b.campaignId)}');}"
          class="group relative cursor-pointer rounded-md overflow-hidden border border-white/20 min-h-[152px] sm:min-h-[172px] flex items-center hover:border-champagne transition"
        >
          <img
            src="${escapeHtml(b.imageUrl)}"
            alt="${escapeHtml(b.title)}"
            loading="lazy"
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
  const hasPromo = Array.isArray(product.promoCampaigns) && product.promoCampaigns.length > 0;
  const hoverImg = (Array.isArray(product.gallery) && product.gallery.length > 1) ? product.gallery[1] : '';

  if (mode === 'list') {
    return `
      <article data-reveal class="group py-4 border-b border-charcoal/15 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
        <div onclick="openProduct('${product.id}')" class="w-full sm:w-32 h-32 rounded-[4px] bg-[#E8E1D5] shrink-0 cursor-pointer relative overflow-hidden">
          ${getProductVisualHtml(product)}
          ${hasPromo ? `<span class="absolute top-2 left-2 z-10 px-2 py-0.5 bg-burgundy text-ivory text-[9px] uppercase tracking-[0.14em] font-bold">Акція</span>` : ''}
        </div>
        <div class="flex-1 min-w-0 space-y-1">
          <p class="text-[10px] uppercase tracking-[0.14em] text-olive font-bold">${product.categoryLabel}</p>
          <h3 onclick="openProduct('${product.id}')" class="font-display text-lg sm:text-xl text-charcoal cursor-pointer group-hover:text-burgundy transition">${product.name}</h3>
          <p class="text-xs text-olive line-clamp-2 leading-relaxed max-w-2xl">${product.shortDesc}</p>
        </div>
        <div class="w-full sm:w-56 shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2.5">
          <div class="text-left sm:text-right">
            <p class="text-xs font-semibold text-olive">Ціна та наявність — за запитом</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="openQuickView('${product.id}')" class="px-3 py-2 rounded-[5px] border border-charcoal/25 text-[11px] font-bold text-charcoal hover:border-charcoal transition">Огляд</button>
            <button onclick="addToCart('${product.id}', 1, this)" class="px-4 py-2 rounded-[5px] bg-burgundy text-ivory text-[11px] font-bold hover:bg-burgundy-hover transition">Додати до замовлення</button>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article data-reveal class="group flex flex-col justify-between">
      <div>
        <div class="relative aspect-[4/3.6] rounded-[4px] bg-[#E8E1D5] overflow-hidden">
          <div onclick="openProduct('${product.id}')" class="w-full h-full cursor-pointer relative">
            ${getProductVisualHtml(product)}
            ${hoverImg ? `
              <img
                src="${escapeHtml(hoverImg)}"
                alt=""
                aria-hidden="true"
                loading="lazy"
                onerror="this.style.display='none'"
                class="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            ` : ''}
          </div>

          ${hasPromo ? `
            <span class="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 bg-burgundy text-ivory text-[9px] uppercase tracking-[0.14em] font-bold">
              Акція
            </span>
          ` : ''}

          <button onclick="toggleWishlist('${product.id}')" aria-label="Додати в обране" class="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-[4px] bg-ivory/85 backdrop-blur-sm flex items-center justify-center transition ${isSaved ? 'text-burgundy opacity-100' : 'text-charcoal opacity-80 group-hover:opacity-100 hover:text-burgundy'}">
            <svg class="w-4 h-4" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          </button>

          <button onclick="openQuickView('${product.id}')" class="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 absolute bottom-2 inset-x-2 z-10 py-1.5 px-2 rounded-[4px] bg-ivory/95 text-[11px] font-bold text-charcoal hover:bg-ivory">
            Швидкий огляд
          </button>
        </div>

        <div class="pt-3 space-y-1">
          <p class="text-[10px] uppercase tracking-[0.12em] text-olive font-bold">${product.categoryLabel}</p>
          <h3 onclick="openProduct('${product.id}')" class="font-sans font-bold text-sm leading-snug text-charcoal cursor-pointer group-hover:text-burgundy transition line-clamp-2">
            ${product.name}
          </h3>
        </div>
      </div>

      <div class="pt-2.5 mt-2.5 border-t border-charcoal/12 space-y-2">
        <p class="text-[11px] font-semibold text-olive leading-tight">Ціна та наявність — за запитом</p>
        <button onclick="addToCart('${product.id}', 1, this)" class="w-full py-2.5 px-3 rounded-[5px] bg-burgundy text-ivory text-xs font-bold hover:bg-burgundy-hover transition">
          Додати до замовлення
        </button>
      </div>
    </article>
  `;
}

function renderHomePage() {
  const popularProducts = PRODUCTS.slice(0, 8);
  const categoryBlocks = CATEGORIES.filter(c => c.id !== 'all' && c.id !== 'promo');
  const hasReviews = CLIENT_REVIEWS.length > 0;
  const currentSlide = hasReviews ? state.reviews.activeSlide % CLIENT_REVIEWS.length : 0;
  const socialChannels = getConfiguredChannels().filter(c => c.id === 'instagram' || c.id === 'tiktok');

  const blogPosts = [
    { format: 'Огляд', tag: 'LR Aloe Via', title: 'З чого почати знайомство з лінійкою Aloe Via', image: DEMO_MEDIA.aloeSet },
    { format: 'Рутина', tag: 'Вечірній догляд', title: 'Як я вибудовую базовий вечірній догляд', image: DEMO_MEDIA.ritual },
    { format: 'Lifestyle', tag: 'Звички', title: 'Три прості щоденні звички турботи про шкіру', image: DEMO_MEDIA.faceSerum },
    { format: 'Добірка', tag: 'Каталог', title: 'Як зорієнтуватися в основних категоріях LR', image: DEMO_MEDIA.botanicalOils },
    { format: 'Консультація', tag: 'Підбір', title: 'Як проходить особистий підбір засобів зі мною', image: DEMO_MEDIA.bodyCare }
  ];

  const faqItems = [
    {
      q: 'Хто веде цей сайт і як відбувається підбір?',
      a: 'Мене звати Єва Віталіївна Таран, я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Тут я представляю продукцію LR, допомагаю підібрати засоби під ваш запит, приймаю замовлення та консультую щодо партнерства.'
    },
    {
      q: 'Як найзручніше зв’язатися для консультації?',
      a: 'Залиште короткий запит у формі консультації й оберіть зручний канал: Instagram Direct, Telegram або телефонний дзвінок. Я зв’яжуся з вами особисто.'
    },
    {
      q: 'Як перевіряється наявність і ціна продукції?',
      a: 'Наявність та актуальна роздрібна вартість за каталогом LR уточнюються під час оформлення замовлення. У цьому прототипі кошик і кроки оформлення працюють у демонстраційному режимі.'
    },
    {
      q: 'Чи реєструє форма на сторінці «Партнерство» автоматично?',
      a: 'Ні, це форма запиту на особисту розмову зі мною. Жодної автоматичної реєстрації в LR на сайті не відбувається.'
    }
  ];

  const catSpans = [
    'lg:col-span-7',
    'lg:col-span-5',
    'lg:col-span-5',
    'lg:col-span-7',
    'lg:col-span-6',
    'lg:col-span-6'
  ];

  return `
    <div class="page-view">
      <!-- 1. HERO SECTION -->
      <section class="section-photo-bg scrim-dark border-b border-white/15 overflow-hidden" ${bgPhotoStyle('hero')}>
        <div class="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-9 lg:py-10 space-y-4">
          <div class="glass-card rounded-md p-5 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div class="lg:col-span-7 space-y-4">
              <p class="editorial-kicker text-burgundy">
                Єва Таран · Незалежна партнерка LR Health & Beauty в Україні
              </p>

              <h1 class="font-display text-3xl sm:text-5xl lg:text-[48px] leading-[1.08] tracking-tight text-charcoal font-extrabold">
                Догляд LR з <span class="italic text-burgundy">особистим підбором</span>
              </h1>

              <p class="text-sm sm:text-base text-charcoal/85 font-medium leading-relaxed max-w-xl">
                Допомагаю обрати засоби LR під ваші щоденні потреби, проводжу особисті консультації, приймаю замовлення та розповідаю про партнерську модель.
              </p>

              <div class="pt-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-charcoal/80">
                <span>Оберіть потрібний розділ нижче або</span>
                <button onclick="openConsultModal({ type: 'consultation', context: 'Швидкий запит із Hero' })" class="text-burgundy font-bold underline decoration-burgundy/60 underline-offset-4 hover:text-charcoal transition">
                  замовте особисту консультацію →
                </button>
              </div>
            </div>

            <div class="lg:col-span-5">
              <div class="h-[250px] sm:h-[290px] lg:h-[310px] w-full">
                ${getEvaEditorialPortraitHtml('hero', { clean: true })}
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              type="button"
              onclick="navigate('catalog')"
              class="group glass-card rounded-md p-3.5 sm:p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="w-9 h-9 rounded-[4px] bg-burgundy-soft text-burgundy group-hover:bg-ivory/20 group-hover:text-ivory flex items-center justify-center shrink-0 transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                  </svg>
                </span>
                <span class="text-charcoal group-hover:text-ivory group-hover:translate-x-1 font-bold text-sm transition">→</span>
              </div>
              <div class="min-w-0">
                <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight truncate transition">Каталог продукції</h2>
                <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 truncate">
                  Обличчя, Aloe Vera, парфумерія та набори LR
                </p>
              </div>
            </button>

            <button
              type="button"
              onclick="navigate('care-finder')"
              class="group glass-card rounded-md p-3.5 sm:p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="w-9 h-9 rounded-[4px] bg-burgundy-soft text-burgundy group-hover:bg-ivory/20 group-hover:text-ivory flex items-center justify-center shrink-0 transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                  </svg>
                </span>
                <span class="text-charcoal group-hover:text-ivory group-hover:translate-x-1 font-bold text-sm transition">→</span>
              </div>
              <div class="min-w-0">
                <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight truncate transition">Підбір догляду</h2>
                <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 truncate">
                  Короткий тест за 4 кроки під ваш запит
                </p>
              </div>
            </button>

            <button
              type="button"
              onclick="navigate('partnership')"
              class="group glass-card rounded-md p-3.5 sm:p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="w-9 h-9 rounded-[4px] bg-burgundy-soft text-burgundy group-hover:bg-ivory/20 group-hover:text-ivory flex items-center justify-center shrink-0 transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                  </svg>
                </span>
                <span class="text-charcoal group-hover:text-ivory group-hover:translate-x-1 font-bold text-sm transition">→</span>
              </div>
              <div class="min-w-0">
                <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight truncate transition">Партнерство з LR</h2>
                <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 truncate">
                  Особиста консультація Єви про співпрацю
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('hero')}

      <!-- 2. CATALOG SHOWCASE -->
      <section class="bg-paper-ivory border-b border-charcoal/10 py-14 sm:py-16">
        <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-charcoal/12">
            <div>
              <p class="editorial-kicker text-burgundy">Вітрина каталогу</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal mt-1.5">Продукція LR Health & Beauty</h2>
            </div>
            <div class="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-bold">
              <button onclick="openPromoCatalog('all')" class="text-burgundy hover:text-charcoal transition">
                Акційні пропозиції
              </button>
              <button onclick="navigate('catalog')" class="text-charcoal underline underline-offset-4 hover:text-burgundy transition">
                Увесь каталог (${PRODUCTS.length}) →
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
            ${popularProducts.map(p => renderProductCard(p, 'grid')).join('')}
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('catalogPreview')}

      <!-- 3. ASYMMETRIC LOOKBOOK CATEGORIES -->
      <section class="bg-paper-sand border-b border-charcoal/10 py-14 sm:py-16">
        <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-charcoal/12">
            <div>
              <p class="editorial-kicker text-forest">Асортимент</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal mt-1.5">Категорії догляду та здоров'я</h2>
            </div>
            <button onclick="navigate('catalog')" class="text-xs sm:text-sm font-bold text-charcoal underline underline-offset-4 hover:text-burgundy transition self-start sm:self-auto">
              Переглянути всі розділи →
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
            ${categoryBlocks.map((cat, idx) => `
              <div data-reveal onclick="navigate('catalog', '${cat.id}')" class="${catSpans[idx] || 'lg:col-span-6'} group relative cursor-pointer rounded-[4px] min-h-[195px] sm:min-h-[215px] overflow-hidden bg-charcoal">
                <img
                  src="${escapeHtml(cat.imageUrl)}"
                  alt="${escapeHtml(cat.name)}"
                  loading="lazy"
                  onload="this.classList.add('is-loaded')"
                  onerror="this.style.display='none'"
                  class="media-fade absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition duration-700"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#181416]/85 via-[#181416]/25 to-transparent"></div>
                <div class="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-end">
                  <h3 class="font-display text-2xl sm:text-[26px] text-ivory leading-tight group-hover:text-champagne transition">${cat.name}</h3>
                  <p class="text-xs text-ivory/80 font-medium mt-1 max-w-sm">${cat.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('categories')}

      <!-- 4. ABOUT EVA -->
      <section class="glass-photo-section border-b border-white/40 py-14 sm:py-16">
        <img
          src="${SECTION_BACKGROUNDS.aboutHome}"
          alt=""
          aria-hidden="true"
          loading="lazy"
          onerror="this.style.display='none'"
          class="glass-photo-bg"
        />
        <div aria-hidden="true" class="glass-photo-scrim"></div>
        <div class="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="glass-section-panel p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-5">
              <div class="h-[310px] sm:h-[370px] w-full">
                ${getEvaEditorialPortraitHtml('about-home', { clean: true, cropVariant: 'about' })}
              </div>
            </div>

            <div class="lg:col-span-7 space-y-5">
              <p class="editorial-kicker text-burgundy">Про мене</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
                Мене звати Єва Таран. Я допомагаю обрати догляд без зайвих покупок.
              </h2>
              <p class="text-sm sm:text-base text-charcoal/85 font-medium leading-relaxed">
                Я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Із продукцією LR я знайома ще з дитинства, тому раджу лише ті поєднання засобів, які справді підходять під щоденні задачі клієнта.
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-charcoal/20">
                <div>
                  <p class="font-bold text-sm text-charcoal">Особистий підбір</p>
                  <p class="text-xs text-charcoal/80 font-medium mt-1 leading-relaxed">Підказую послідовність догляду під ваш тип шкіри та бюджет.</p>
                </div>
                <div>
                  <p class="font-bold text-sm text-charcoal">Супровід замовлення</p>
                  <p class="text-xs text-charcoal/80 font-medium mt-1 leading-relaxed">Уточнюю актуальну наявність і залишаюся на зв’язку після покупки.</p>
                </div>
                <div>
                  <p class="font-bold text-sm text-charcoal">Зручний канал</p>
                  <p class="text-xs text-charcoal/80 font-medium mt-1 leading-relaxed">Спілкуємося в Instagram Direct, Telegram або телефоном.</p>
                </div>
              </div>

              <div class="pt-2 flex flex-wrap items-center gap-4">
                <button onclick="openConsultModal({ type: 'consultation', context: 'Консультація з розділу Про мене' })" class="px-6 py-3 rounded-[5px] bg-charcoal text-ivory text-xs sm:text-sm font-bold hover:bg-burgundy transition">
                  Замовити консультацію
                </button>
                <button onclick="navigate('about')" class="text-xs sm:text-sm font-bold text-charcoal underline underline-offset-4 hover:text-burgundy transition">
                  Читати детальніше →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('aboutHome')}

      <!-- 5. CLIENT REVIEWS -->
      <section id="reviews-section" class="bg-paper-sand border-b border-charcoal/10 py-14 sm:py-16">
        <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          <div data-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div>
              <p class="editorial-kicker text-burgundy">Досвід клієнтів</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal mt-1.5">Відгуки про консультації та догляд</h2>
            </div>
            <button onclick="openAddReviewModal()" class="px-5 py-2.5 rounded-[4px] border border-charcoal text-charcoal text-xs font-bold hover:bg-charcoal hover:text-ivory transition self-start sm:self-auto">
              + Залишити відгук
            </button>
          </div>

          ${hasReviews ? `
            <div data-reveal class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              ${FEATURED_VIDEO_REVIEW ? `
                <div class="lg:col-span-5 flex flex-col justify-between space-y-3">
                  <div onclick="openVideoReviewModal()" class="group relative aspect-[16/10] rounded-[4px] overflow-hidden cursor-pointer flex flex-col items-center justify-center p-5 text-center bg-charcoal">
                    ${FEATURED_VIDEO_REVIEW.posterUrl ? `
                      <img src="${escapeHtml(FEATURED_VIDEO_REVIEW.posterUrl)}" alt="${escapeHtml(FEATURED_VIDEO_REVIEW.title)}" loading="lazy" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" class="media-fade absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition duration-700" />
                      <div class="absolute inset-0 bg-[#181416]/55"></div>
                    ` : ''}
                    <div class="relative z-10 w-12 h-12 rounded-full bg-ivory text-charcoal flex items-center justify-center shadow-md group-hover:bg-burgundy group-hover:text-ivory transition">
                      <svg class="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                    <p class="relative z-10 text-xs font-bold text-ivory mt-3">${escapeHtml(FEATURED_VIDEO_REVIEW.title)}</p>
                  </div>
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-xs text-olive font-semibold">
                      <span class="font-bold text-charcoal">${escapeHtml(FEATURED_VIDEO_REVIEW.author)}</span>
                      <span>${escapeHtml(FEATURED_VIDEO_REVIEW.series)}</span>
                    </div>
                    <p class="text-xs text-olive leading-relaxed">${escapeHtml(FEATURED_VIDEO_REVIEW.description)}</p>
                  </div>
                </div>
              ` : ''}

              <div
                id="testimonial-carousel"
                ontouchstart="handleCarouselTouchStart(event)"
                ontouchend="handleCarouselTouchEnd(event)"
                class="${FEATURED_VIDEO_REVIEW ? 'lg:col-span-7' : 'lg:col-span-12'} bg-paper-ivory rounded-[4px] border border-charcoal/12 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-charcoal/10 text-[11px] uppercase tracking-[0.12em] text-olive font-bold">
                  <span>${escapeHtml(CLIENT_REVIEWS[currentSlide].type || 'Відгук')}</span>
                  <span class="tabular-nums text-charcoal">${currentSlide + 1} / ${CLIENT_REVIEWS.length}</span>
                </div>

                <div class="my-auto py-6 space-y-4">
                  <p class="font-display text-xl sm:text-2xl text-charcoal leading-snug italic">
                    «${escapeHtml(CLIENT_REVIEWS[currentSlide].text)}»
                  </p>
                  <div class="text-xs text-olive font-semibold">
                    <strong class="text-charcoal">${escapeHtml(CLIENT_REVIEWS[currentSlide].author)}</strong>${CLIENT_REVIEWS[currentSlide].series ? ` · ${escapeHtml(CLIENT_REVIEWS[currentSlide].series)}` : ''}
                  </div>
                </div>

                <div class="pt-4 border-t border-charcoal/10 flex items-center justify-between gap-4">
                  <div class="flex items-center gap-2">
                    ${CLIENT_REVIEWS.map((_, idx) => `
                      <button onclick="setReviewSlide(${idx})" aria-label="Відгук ${idx + 1}" class="h-1.5 transition-all ${idx === currentSlide ? 'w-7 bg-burgundy' : 'w-2 bg-charcoal/25 hover:bg-charcoal/50'}"></button>
                    `).join('')}
                  </div>
                  <div class="flex items-center gap-2">
                    <button onclick="stepReviewSlide(-1)" aria-label="Попередній відгук" class="w-9 h-9 rounded-[4px] border border-charcoal/20 hover:border-charcoal flex items-center justify-center text-charcoal font-bold transition">←</button>
                    <button onclick="stepReviewSlide(1)" aria-label="Наступний відгук" class="w-9 h-9 rounded-[4px] border border-charcoal/20 hover:border-charcoal flex items-center justify-center text-charcoal font-bold transition">→</button>
                  </div>
                </div>
              </div>
            </div>
          ` : ''}

          ${PHOTO_REVIEWS.length > 0 ? `
            <div data-reveal class="pt-4 border-t border-charcoal/12 space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="font-display text-xl sm:text-2xl text-charcoal">Фото-відгуки</h3>
                <span class="text-xs text-olive font-medium">Натисніть на кадр, щоб збільшити</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                ${PHOTO_REVIEWS.map(photo => `
                  <button onclick="openPhotoLightbox('${escapeHtml(photo.label)}', '${escapeHtml(photo.caption || '')}', '${escapeHtml(photo.imageUrl || '')}')" class="group text-left space-y-2">
                    <div class="aspect-[4/3] rounded-[4px] overflow-hidden bg-charcoal/10">
                      ${photo.imageUrl ? `<img src="${escapeHtml(photo.imageUrl)}" alt="${escapeHtml(photo.label)}" loading="lazy" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" class="media-fade w-full h-full object-cover group-hover:scale-[1.04] transition duration-500" />` : ''}
                    </div>
                    <div>
                      <p class="text-xs font-bold text-charcoal group-hover:text-burgundy transition">${escapeHtml(photo.label)}</p>
                      ${photo.caption ? `<p class="text-[11px] text-olive">${escapeHtml(photo.caption)}</p>` : ''}
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </section>
      ${renderPromoBannersAfter('reviews')}

      <!-- 6. PARTNERSHIP STATEMENT -->
      <section class="section-photo-bg scrim-dark py-16 sm:py-20" ${bgPhotoStyle('partnershipHome')}>
        <div class="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="glass-dark text-ivory rounded-md p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
              <p class="editorial-kicker text-champagne">Партнерство з LR</p>
              <h2 class="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight">
                Цікавить партнерська модель LR Health & Beauty?
              </h2>
              <p class="text-sm sm:text-base text-ivory/85 font-medium leading-relaxed max-w-2xl">
                Як незалежна партнерка в Україні, я особисто розповідаю, як влаштована співпраця, знайомлю з асортиментом і ділюся підходом до навчання та підтримки.
              </p>
              <div class="pt-2 flex flex-wrap gap-3">
                <button onclick="navigate('partnership')" class="px-6 py-3.5 rounded-[4px] bg-ivory text-charcoal text-xs sm:text-sm font-bold hover:bg-champagne transition">
                  Дізнатися про партнерство
                </button>
                <button onclick="openConsultModal({ type: 'partnership', context: 'Консультація щодо партнерства з головної сторінки' })" class="px-6 py-3.5 rounded-[4px] border border-ivory/45 text-ivory text-xs sm:text-sm font-semibold hover:bg-ivory/15 transition">
                  Запитати про партнерство
                </button>
              </div>
            </div>

            <div class="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ivory/20 pt-6 lg:pt-0 lg:pl-8 space-y-4 text-sm">
              <div>
                <p class="font-bold text-champagne text-xs uppercase tracking-[0.14em]">Особиста розмова</p>
                <p class="text-xs text-ivory/85 mt-1 leading-relaxed">Відповім на всі запитання без тиску й автоматичних реєстрацій.</p>
              </div>
              <div class="pt-4 border-t border-ivory/15">
                <p class="font-bold text-champagne text-xs uppercase tracking-[0.14em]">Навчання та асортимент</p>
                <p class="text-xs text-ivory/85 mt-1 leading-relaxed">Допоможу розібратися у продукції та перших кроках у партнерській діяльності.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('partnershipHome')}

      <!-- 7. JOURNAL / BLOG -->
      <section class="glass-photo-section border-b border-white/40 py-14 sm:py-16">
        <img
          src="${SECTION_BACKGROUNDS.blog}"
          alt=""
          aria-hidden="true"
          loading="lazy"
          onerror="this.style.display='none'"
          class="glass-photo-bg"
        />
        <div aria-hidden="true" class="glass-photo-scrim"></div>
        <div class="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="glass-section-panel p-6 sm:p-8 lg:p-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-charcoal/15">
              <div>
                <p class="editorial-kicker text-burgundy">Нотатки Єви</p>
                <h2 class="font-display text-3xl sm:text-4xl text-charcoal mt-1.5">Огляди та щоденні звички</h2>
              </div>
              <div class="flex flex-wrap gap-3">
                ${socialChannels.map(ch => `
                  <a href="${escapeHtml(ch.href)}" target="_blank" rel="noopener noreferrer" class="text-xs sm:text-sm font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition">
                    ${escapeHtml(ch.label)} Єви ↗
                  </a>
                `).join('')}
                <button onclick="openConsultModal({ type: 'consultation', context: 'Запит із блоку публікацій' })" class="text-xs sm:text-sm font-bold text-charcoal underline underline-offset-4 hover:text-burgundy transition">
                  Запитати Єву →
                </button>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              ${blogPosts.map(post => `
                <article onclick="openPhotoLightbox('${escapeHtml(post.tag)}', '${escapeHtml(post.title)}', '${escapeHtml(post.image)}')" class="group cursor-pointer space-y-2.5">
                  <div class="aspect-[4/4.2] rounded-[4px] overflow-hidden bg-[#E8E1D5]">
                    <img
                      src="${escapeHtml(post.image)}"
                      alt="${escapeHtml(post.title)}"
                      loading="lazy"
                      onload="this.classList.add('is-loaded')"
                      onerror="this.style.display='none'"
                      class="media-fade w-full h-full object-cover group-hover:scale-[1.04] transition duration-700"
                    />
                  </div>
                  <div class="space-y-1">
                    <p class="text-[10px] uppercase tracking-[0.12em] text-burgundy font-bold">${post.format} · ${post.tag}</p>
                    <h3 class="text-xs sm:text-sm font-bold text-charcoal leading-snug group-hover:text-burgundy transition line-clamp-2">${post.title}</h3>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('blog')}

      <!-- 8. FAQ -->
      <section class="glass-photo-section py-14 sm:py-16">
        <img
          src="${SECTION_BACKGROUNDS.faq}"
          alt=""
          aria-hidden="true"
          loading="lazy"
          onerror="this.style.display='none'"
          class="glass-photo-bg"
        />
        <div aria-hidden="true" class="glass-photo-scrim"></div>
        <div class="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div data-reveal class="glass-section-panel p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div class="lg:col-span-4 space-y-3">
              <p class="editorial-kicker text-burgundy">Запитання</p>
              <h2 class="font-display text-3xl sm:text-4xl text-charcoal leading-tight">Часті запитання</h2>
              <p class="text-xs sm:text-sm text-charcoal/85 font-medium leading-relaxed">
                Якщо не знайшли потрібної відповіді, напишіть мені напряму у зручному месенджері або замовте дзвінок.
              </p>
              <button onclick="openConsultModal({ type: 'consultation', context: 'Запитання з розділу FAQ' })" class="pt-1 text-xs sm:text-sm font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition">
                Поставити запитання Єві →
              </button>
            </div>

            <div class="lg:col-span-8 divide-y divide-charcoal/20 border-y border-charcoal/20">
              ${faqItems.map((item, i) => {
                const isOpen = state.activeFaqIndex === i;
                return `
                  <div class="faq-item py-5 ${isOpen ? 'is-open' : ''}">
                    <button
                      type="button"
                      onclick="toggleFaqAccordion(${i})"
                      aria-expanded="${isOpen}"
                      class="faq-trigger w-full flex items-center justify-between gap-4 text-left font-bold text-charcoal text-sm sm:text-base hover:text-burgundy transition"
                    >
                      <span>${item.q}</span>
                      <span class="faq-icon w-7 h-7 rounded-[4px] border border-charcoal/30 bg-ivory/70 flex items-center justify-center text-charcoal font-bold shrink-0">+</span>
                    </button>
                    <div class="faq-panel">
                      <div class="faq-panel-inner">
                        <p class="pt-3 text-xs sm:text-sm text-charcoal/85 font-medium leading-relaxed pr-8">${item.a}</p>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </section>
      ${renderPromoBannersAfter('faq')}
    </div>
  `;
}

let touchStartX = 0;
function handleCarouselTouchStart(e) {
  touchStartX = e.changedTouches[0].screenX;
}
function handleCarouselTouchEnd(e) {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 40) stepReviewSlide(diff < 0 ? 1 : -1);
}

function setReviewSlide(index) {
  const total = Math.max(1, CLIENT_REVIEWS.length);
  state.reviews.activeSlide = (index + total) % total;
  renderApp();
}

function stepReviewSlide(delta) {
  const total = Math.max(1, CLIENT_REVIEWS.length);
  state.reviews.activeSlide = (state.reviews.activeSlide + delta + total) % total;
  renderApp();
}

function openVideoReviewModal() {
  if (!FEATURED_VIDEO_REVIEW) return;
  closeAllOverlays();
  const modal = document.getElementById('review-modal');
  const content = document.getElementById('review-modal-content');
  content.innerHTML = `
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-4 right-4 p-2 rounded-lg text-olive hover:text-charcoal">✕</button>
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

function openPhotoLightbox(title, caption, imageUrl = '') {
  closeAllOverlays();
  const modal = document.getElementById('review-modal');
  const content = document.getElementById('review-modal-content');
  content.innerHTML = `
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-4 right-4 p-2 rounded-lg text-olive hover:text-charcoal">✕</button>
    <h3 class="font-display text-2xl text-charcoal mb-3">${title}</h3>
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
    <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-4 right-4 p-2 rounded-lg text-olive hover:text-charcoal">✕</button>
    <div id="review-form-box">
      <span class="inline-block px-2.5 py-1 rounded bg-burgundy-soft text-burgundy text-[11px] font-semibold uppercase tracking-wider">Ваш досвід</span>
      <h3 class="font-display text-3xl text-charcoal mt-2">Залишити відгук про продукцію</h3>
      <p class="text-xs text-olive mt-1">Усі відгуки проходять попередню адміністративну модерацію перед публікацією.</p>

      <form onsubmit="submitNewReviewDemo(event)" novalidate class="mt-5 space-y-3.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-charcoal mb-1">Ваше ім’я *</label>
            <input id="rev-author" type="text" placeholder="Олена" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-sm" />
          </div>
          <div>
            <label class="block text-xs font-medium text-charcoal mb-1">Оцінка *</label>
            <select id="rev-rating" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-sm">
              <option value="5">★★★★★ (5 / 5)</option>
              <option value="4">★★★★☆ (4 / 5)</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium text-charcoal mb-1">Назва товару або серії LR *</label>
          <input id="rev-product" type="text" placeholder="Наприклад, Aloe Vera Спеціальний набір" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-sm" />
        </div>

        <div>
          <label class="block text-xs font-medium text-charcoal mb-1">Текст відгуку *</label>
          <textarea id="rev-text" rows="3" placeholder="Поділіться враженнями..." class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-sm"></textarea>
        </div>

        <div>
          <label class="block text-xs font-medium text-charcoal mb-1">Додати фотографію (попередній перегляд)</label>
          <input type="file" accept="image/*" onchange="previewReviewPhoto(this)" class="w-full text-xs text-olive file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-sand file:text-charcoal" />
        </div>

        <div id="rev-photo-preview-wrap" class="hidden">
          <img id="rev-photo-preview" alt="Прев’ю фото" class="h-24 w-24 object-cover rounded-xl border border-hairline" />
        </div>

        <label class="flex items-start gap-2 text-xs text-olive cursor-pointer">
          <input id="rev-consent" type="checkbox" checked class="mt-0.5 accent-[#8C4F52]" />
          <span>Надаю згоду на публікацію відгуку після перевірки модератором *</span>
        </label>

        <p id="rev-error-msg" class="hidden text-xs text-terracotta">Заповніть обов’язкові поля та підтвердіть згоду.</p>

        <button type="submit" class="w-full py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
          Надіслати відгук на модерацію
        </button>
      </form>
    </div>

    <div id="review-moderation-success" class="hidden text-center py-6 space-y-3">
      <div class="w-12 h-12 rounded-full bg-sage text-forest mx-auto flex items-center justify-center font-bold">✓</div>
      <span class="inline-block px-2.5 py-1 rounded-full bg-sand text-olive text-[11px] font-medium">Демонстрація форми прототипу</span>
      <h4 class="font-display text-3xl text-charcoal">Відгук сформовано (демо)</h4>
      <p class="text-sm text-olive max-w-md mx-auto">
        У поточній версії прототипу відгук не надсилається на сервер і не публікується автоматично. На робочому сайті всі відгуки проходитимуть перевірку та публікуватимуться лише за згодою клієнта.
      </p>
      <button onclick="closeReviewModal()" class="px-6 py-2.5 rounded-xl border border-charcoal text-xs font-medium">Закрити</button>
    </div>
  `;
  modal.classList.add('is-open');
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

function submitNewReviewDemo(e) {
  e.preventDefault();
  const author = document.getElementById('rev-author').value.trim();
  const product = document.getElementById('rev-product').value.trim();
  const text = document.getElementById('rev-text').value.trim();
  const consent = document.getElementById('rev-consent').checked;
  const err = document.getElementById('rev-error-msg');

  if (!author || !product || !text || !consent) {
    err.classList.remove('hidden');
    return;
  }
  err.classList.add('hidden');
  document.getElementById('review-form-box').classList.add('hidden');
  document.getElementById('review-moderation-success').classList.remove('hidden');
}

function closeReviewModal() {
  document.getElementById('review-modal').classList.remove('is-open');
  unlockPageScroll();
}

function renderCatalogPage() {
  const { search, category, promoCampaign, purpose, sort, viewMode } = state.catalog;
  const q = search.trim().toLowerCase();

  let filtered = PRODUCTS.filter(p => {
    let matchCat = false;
    if (category === 'all') {
      matchCat = true;
    } else if (category === 'promo') {
      const campaigns = Array.isArray(p.promoCampaigns) ? p.promoCampaigns : [];
      matchCat = promoCampaign === 'all' ? campaigns.length > 0 : campaigns.includes(promoCampaign);
    } else {
      matchCat = p.category === category;
    }
    const matchPurpose = purpose === 'all' || p.purpose === purpose;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.series.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q);
    return matchCat && matchPurpose && matchSearch;
  });

  if (sort === 'name-asc') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'uk'));
  } else if (sort === 'new') {
    filtered = [...filtered].sort((a, b) => (b.badge === 'Новинка' ? 1 : 0) - (a.badge === 'Новинка' ? 1 : 0));
  }

  const activeCatObj = CATEGORIES.find(c => c.id === category) || CATEGORIES[0];
  const activePromoObj = category === 'promo' ? PROMO_CAMPAIGNS.find(c => c.id === promoCampaign) : null;
  const purposes = ['all', 'Щоденний догляд', 'Очищення та догляд', 'Щоденний раціон', 'Живлення та догляд', 'Комплексний догляд'];

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 pt-6">
        <div class="pb-6 mb-5 border-b border-charcoal/12 space-y-3">
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-olive">
            <button onclick="navigate('home')" class="hover:text-charcoal">Головна</button>
            <span>/</span>
            <button onclick="setCatalogFilter('category', 'all')" class="hover:text-charcoal ${category === 'all' ? 'text-charcoal font-bold' : ''}">Каталог</button>
            ${category !== 'all' ? `<span>/</span><span class="text-burgundy font-bold">${activeCatObj.name}</span>` : ''}
            ${activePromoObj ? `<span>/</span><span class="text-charcoal font-bold">${activePromoObj.title}</span>` : ''}
          </div>

          <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h1 class="font-display text-3xl sm:text-4xl text-charcoal">${activePromoObj ? activePromoObj.title : activeCatObj.name}</h1>
              <p class="text-xs sm:text-sm text-olive mt-1.5 max-w-2xl">
                ${activePromoObj ? activePromoObj.description : 'Пошук, фільтрація за призначенням та акційні підбірки продукції LR.'}
              </p>
            </div>
            <div class="text-xs text-olive shrink-0">
              Показано <strong class="text-charcoal tabular-nums">${filtered.length}</strong> із <strong class="text-charcoal tabular-nums">${PRODUCTS.length}</strong>
            </div>
          </div>
        </div>

        <div class="pb-4 border-b border-charcoal/10 flex items-center gap-2 overflow-x-auto">
          ${CATEGORIES.map(c => `
            <button onclick="setCatalogCategory('${c.id}')" class="px-3.5 py-2 rounded-[4px] text-xs font-bold whitespace-nowrap transition ${category === c.id ? 'bg-charcoal text-ivory' : 'bg-paper-sand text-charcoal hover:bg-burgundy-soft hover:text-burgundy'}">
              ${c.name}
            </button>
          `).join('')}
        </div>

        ${category === 'promo' ? `
          <div class="bg-paper-sand rounded-[4px] p-4 mt-4 flex flex-wrap items-center justify-between gap-3 border border-charcoal/12">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] uppercase tracking-[0.14em] font-bold text-burgundy mr-1">Акція:</span>
              <button onclick="setCatalogFilter('promoCampaign', 'all')" class="px-3 py-1.5 rounded-[4px] text-xs font-bold transition ${promoCampaign === 'all' ? 'bg-burgundy text-ivory' : 'bg-paper-ivory text-charcoal border border-charcoal/15 hover:border-burgundy'}">
                Усі акційні товари
              </button>
              ${PROMO_CAMPAIGNS.map(camp => `
                <button onclick="setCatalogFilter('promoCampaign', '${camp.id}')" class="px-3 py-1.5 rounded-[4px] text-xs font-bold transition ${promoCampaign === camp.id ? 'bg-burgundy text-ivory' : 'bg-paper-ivory text-charcoal border border-charcoal/15 hover:border-burgundy'}">
                  ${camp.title}
                </button>
              `).join('')}
            </div>
            <button onclick="openConsultModal({ type: 'selection', context: 'Запит щодо акції: ${escapeHtml(activePromoObj ? activePromoObj.title : 'Акційні товари')}' })" class="text-xs font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition">
              Уточнити деталі акції у Єви →
            </button>
          </div>
        ` : ''}

        <div class="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div class="md:col-span-5 relative">
            <input
              type="text"
              value="${escapeHtml(search)}"
              oninput="setCatalogFilter('search', this.value)"
              placeholder="Пошук за назвою або серією..."
              class="w-full pl-9 pr-4 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-xs sm:text-sm focus:outline-none focus:border-burgundy transition"
            />
            <svg class="w-4 h-4 text-olive absolute left-3 top-3" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.05 6.05a7.5 7.5 0 0 0 10.6 10.6Z" />
            </svg>
          </div>

          <div class="md:col-span-3">
            <select onchange="setCatalogFilter('purpose', this.value)" class="w-full px-3 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-burgundy">
              <option value="all" ${purpose === 'all' ? 'selected' : ''}>Призначення: Усі</option>
              ${purposes.filter(p => p !== 'all').map(p => `<option value="${p}" ${purpose === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>

          <div class="md:col-span-2">
            <select onchange="setCatalogFilter('sort', this.value)" class="w-full px-3 py-2.5 rounded-[4px] bg-ivory border border-charcoal/20 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-burgundy">
              <option value="popular" ${sort === 'popular' ? 'selected' : ''}>За популярністю</option>
              <option value="new" ${sort === 'new' ? 'selected' : ''}>Спочатку новинки</option>
              <option value="name-asc" ${sort === 'name-asc' ? 'selected' : ''}>За назвою (А–Я)</option>
            </select>
          </div>

          <div class="md:col-span-2 flex items-center justify-end gap-2">
            <button onclick="setCatalogFilter('viewMode', 'grid')" aria-label="Сітка" class="px-3 py-2 rounded-[4px] border text-xs font-bold transition ${viewMode === 'grid' ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory border-charcoal/20 text-charcoal'}">Сітка</button>
            <button onclick="setCatalogFilter('viewMode', 'list')" aria-label="Список" class="px-3 py-2 rounded-[4px] border text-xs font-bold transition ${viewMode === 'list' ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory border-charcoal/20 text-charcoal'}">Список</button>
          </div>
        </div>

        ${filtered.length === 0 ? `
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
        ` : `
          <div class="${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8' : 'border-t border-charcoal/15'}">
            ${filtered.map(p => renderProductCard(p, viewMode)).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

function setCatalogCategory(catId) {
  state.catalog.category = catId;
  if (catId !== 'promo') state.catalog.promoCampaign = 'all';
  renderApp();
}

function setCatalogFilter(key, val) {
  state.catalog[key] = val;
  renderApp();
}

function resetCatalogFilters() {
  state.catalog.search = '';
  state.catalog.category = 'all';
  state.catalog.promoCampaign = 'all';
  state.catalog.purpose = 'all';
  renderApp();
}

function renderProductPage() {
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
  const isSaved = state.wishlist.includes(product.id);

  const tabs = [
    { id: 'description', label: 'Опис' },
    { id: 'specs', label: 'Характеристики' },
    { id: 'ingredients', label: 'Склад (INCI)' },
    { id: 'usage', label: 'Спосіб використання' },
    { id: 'reviews', label: 'Відгуки' }
  ];

  let tabContent = '';
  if (state.productTab === 'description') {
    tabContent = `<p class="text-sm sm:text-base text-olive leading-relaxed">${product.description}</p>`;
  } else if (state.productTab === 'specs') {
    const displaySpecs = [...product.specs];
    if (product.volume) displaySpecs.push(['Об’єм / комплектація', product.volume]);
    if (product.countryOfOrigin) displaySpecs.push(['Країна виробництва', product.countryOfOrigin]);
    tabContent = `
      <div class="divide-y divide-hairline border-y border-hairline text-sm">
        ${displaySpecs.map(([k, v]) => `
          <div class="py-3 flex justify-between gap-4">
            <span class="text-olive">${k}</span>
            <span class="text-charcoal font-medium text-right">${v}</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.productTab === 'ingredients') {
    tabContent = `<div class="p-4 rounded-xl surface-card-parchment text-sm text-olive leading-relaxed">${product.ingredients || 'Офіційний склад (INCI) буде додано після імпорту актуального каталогу LR відповідно до маркування виробника.'}</div>`;
  } else if (state.productTab === 'usage') {
    tabContent = `<p class="text-sm sm:text-base text-olive leading-relaxed">${product.usage || 'Спосіб використання вказується відповідно до офіційної інструкції виробника на упаковці продукту.'}</p>`;
  } else if (state.productTab === 'reviews') {
    tabContent = `
      <div class="p-5 rounded-2xl surface-card-parchment space-y-3">
        <p class="text-sm text-charcoal font-medium">Відгуки клієнтів про «${escapeHtml(product.name)}»</p>
        <p class="text-xs text-olive leading-relaxed">Підтверджені відгуки клієнтів з’являться тут після публікації за їхньою згодою. Усі нові відгуки проходять модерацію.</p>
        <button onclick="openAddReviewModal()" class="px-4 py-2 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
          + Залишити відгук
        </button>
      </div>
    `;
  }

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 pt-6">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-olive mb-8">
          <button onclick="navigate('home')" class="hover:text-charcoal">Головна</button>
          <span>/</span>
          <button onclick="navigate('catalog')" class="hover:text-charcoal">Каталог</button>
          <span>/</span>
          <span class="text-charcoal font-medium">${product.name}</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div class="lg:col-span-6 space-y-4">
            ${(() => {
              const gallery = (product.gallery && product.gallery.length > 0) ? product.gallery : (product.imageUrl ? [product.imageUrl] : []);
              const activeImg = gallery[state.selectedImageIndex] || product.imageUrl || '';
              return `
                <div class="relative aspect-[4/4.3] rounded-3xl placeholder-art border border-hairline overflow-hidden">
                  <div class="w-full h-full">
                    ${getProductVisualHtml(product, false, activeImg)}
                  </div>
                  <div class="absolute top-4 inset-x-4 flex justify-between items-center pointer-events-none">
                    ${product.badge ? `<span class="px-3 py-1 rounded-md bg-ivory/95 text-xs font-medium text-charcoal border border-hairline">${product.badge}</span>` : '<span></span>'}
                    ${product.volume ? `<span class="px-2.5 py-1 rounded-md bg-ivory/90 text-xs text-olive">${escapeHtml(product.volume)}</span>` : '<span></span>'}
                  </div>
                  <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg glass-card text-[10px] text-charcoal">
                    Демо-візуалізація макета · ${escapeHtml(product.series)}
                  </span>
                </div>
                ${gallery.length > 1 ? `
                  <div class="grid grid-cols-3 gap-3">
                    ${gallery.map((imgUrl, idx) => `
                      <button
                        type="button"
                        onclick="selectProductImage(${idx})"
                        aria-label="Ракурс ${idx + 1}"
                        class="aspect-[4/3] rounded-2xl overflow-hidden border-2 transition ${state.selectedImageIndex === idx ? 'border-burgundy shadow-sm' : 'border-hairline opacity-75 hover:opacity-100'}"
                      >
                        <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(product.name)} — ракурс ${idx + 1}" loading="lazy" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" class="media-fade w-full h-full object-cover" />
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
                <span class="uppercase tracking-wider text-burgundy font-semibold">${product.series}</span>
                <span>·</span>
                <span>${formatProductSku(product)}</span>
              </div>
              <h1 class="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal">${product.name}</h1>
            </div>

            <div class="p-5 rounded-2xl surface-card-parchment flex flex-wrap items-center justify-between gap-4">
              <div>
                <p class="text-xs text-olive">Вартість:</p>
                <p class="text-lg sm:text-xl font-semibold text-charcoal mt-0.5">${formatProductPrice(product)}</p>
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sand text-charcoal text-xs font-medium">
                ${AVAILABILITY_NOTE}
              </span>
            </div>

            <p class="text-sm sm:text-base text-olive leading-relaxed">${product.shortDesc}</p>

            <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div class="inline-flex items-center justify-between sm:justify-start border border-hairline rounded-xl bg-ivory px-2">
                <button onclick="changeProductQty(-1)" class="w-10 h-12 text-lg text-charcoal hover:text-burgundy">−</button>
                <span class="w-10 text-center text-sm font-semibold tabular-nums">${state.productQty}</span>
                <button onclick="changeProductQty(1)" class="w-10 h-12 text-lg text-charcoal hover:text-burgundy">+</button>
              </div>

              <button onclick="addToCart('${product.id}', state.productQty, this)" class="flex-1 py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                Додати до кошика
              </button>

              <button onclick="toggleWishlist('${product.id}')" aria-label="В обране" class="p-3.5 rounded-xl border border-hairline bg-ivory hover:border-burgundy transition flex items-center justify-center ${isSaved ? 'text-burgundy bg-burgundy-soft' : 'text-charcoal'}">
                ♥
              </button>
            </div>

            <div class="p-4 rounded-xl surface-card-blush flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p class="text-xs text-charcoal leading-relaxed">
                Потрібна порада Єви, чи підійде цей засіб саме вашим потребам?
              </p>
              <button onclick="openConsultModal({ type: 'product', context: 'Товар: ${escapeHtml(product.name)}' })" class="text-xs font-semibold text-burgundy underline underline-offset-4 shrink-0 hover:text-charcoal">
                Запитати Єву про товар →
              </button>
            </div>

            <div class="pt-4">
              <div class="flex items-center gap-2 border-b border-hairline overflow-x-auto pb-px">
                ${tabs.map(t => `
                  <button onclick="setProductTab('${t.id}')" class="px-3.5 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition ${state.productTab === t.id ? 'border-burgundy text-burgundy' : 'border-transparent text-olive hover:text-charcoal'}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
              <div class="pt-5">${tabContent}</div>
            </div>
          </div>
        </div>

        <div class="mt-16 pt-12 border-t border-charcoal/15">
          <h2 class="font-display text-3xl text-charcoal mb-8">Супутні та рекомендовані засоби</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${related.map(p => renderProductCard(p, 'grid')).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function selectProductImage(idx) {
  state.selectedImageIndex = idx;
  renderApp();
}

function changeProductQty(delta) {
  state.productQty = Math.max(1, state.productQty + delta);
  renderApp();
}

function setProductTab(tabId) {
  state.productTab = tabId;
  renderApp();
}

function renderCheckoutPage() {
  const { step, contact, delivery, demoCompleted } = state.checkout;

  if (demoCompleted) {
    return `
      <div class="page-view section-photo-bg scrim-light min-h-[75vh] py-16 sm:py-24 px-4 sm:px-8" ${bgPhotoStyle('checkoutPage')}>
        <div class="relative z-10 max-w-2xl mx-auto glass-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <div class="w-16 h-16 rounded-full bg-sage text-forest mx-auto flex items-center justify-center text-2xl font-bold">✓</div>
          <span class="inline-block px-3 py-1 rounded-full bg-sand text-charcoal text-xs font-medium">Демонстраційний режим прототипу</span>
          <h1 class="font-display text-4xl sm:text-5xl text-charcoal">Демонстрацію оформлення завершено</h1>
          <p class="text-sm sm:text-base text-olive leading-relaxed">
            Це frontend-прототип майбутнього процесу покупки: реальне замовлення не створено, онлайн-оплата не проводилась, а введені дані не передавалися на сервер.
          </p>
          <div class="p-5 rounded-2xl surface-card-parchment text-left text-xs space-y-2 max-w-md mx-auto">
            <p><span class="text-olive">Отримувач (демо):</span> <strong class="text-charcoal">${escapeHtml(contact.firstName)} ${escapeHtml(contact.lastName)}</strong></p>
            <p><span class="text-olive">Спосіб зв’язку (${CHANNEL_LABELS[contact.channel] || 'Контакт'}):</span> <strong class="text-charcoal">${escapeHtml(contact.channelValue)}</strong></p>
            <p><span class="text-olive">Параметри доставки (демо):</span> <strong class="text-charcoal">${escapeHtml(delivery.city)}, ${escapeHtml(delivery.branch)}</strong></p>
          </div>
          <div class="pt-4 flex flex-wrap justify-center gap-3">
            <button onclick="openConsultModal({ type: 'order', context: 'Питання щодо оформлення замовлення' })" class="px-6 py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
              Запитати Єву про замовлення
            </button>
            <button onclick="navigate('catalog')" class="px-6 py-3.5 rounded-xl border border-charcoal text-charcoal text-sm font-medium hover:bg-sand transition">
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
        <div class="relative z-10 max-w-xl mx-auto glass-card rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <h1 class="font-display text-3xl text-charcoal">Ваш кошик порожній</h1>
          <p class="text-sm text-olive">Додайте засоби з каталогу для перегляду інтерфейсу оформлення.</p>
          <button onclick="navigate('catalog')" class="px-6 py-3 rounded-xl bg-burgundy text-ivory text-sm font-medium">Перейти в каталог</button>
        </div>
      </div>
    `;
  }

  const stepsMeta = [
    { num: 1, title: 'Контактні дані' },
    { num: 2, title: 'Доставка (демо)' },
    { num: 3, title: 'Майбутня оплата' },
    { num: 4, title: 'Демо-підсумок' }
  ];

  const chMeta = {
    instagram: { label: 'Ваш нік в Instagram *', placeholder: '@ваш_нік_в_instagram', type: 'text' },
    telegram: { label: 'Ваш Telegram (@username або номер) *', placeholder: '@username або +380...', type: 'text' },
    phone: { label: 'Ваш номер телефону *', placeholder: '+380 (__) ___ __ __', type: 'tel' }
  }[contact.channel || 'instagram'];

  return `
    <div class="page-view section-photo-bg scrim-light min-h-[75vh]" ${bgPhotoStyle('checkoutPage')}>
      <div class="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div class="glass-card rounded-3xl p-6 sm:p-8 mb-8 space-y-2">
          <span class="inline-block px-3 py-1 rounded-full bg-sand text-olive text-xs font-bold">Демонстраційний інтерфейс прототипу</span>
          <h1 class="font-display text-3xl sm:text-4xl text-charcoal">Оформлення замовлення</h1>
          <p class="text-xs sm:text-sm text-charcoal/80 font-medium">У поточній версії прототипу ви можете перевірити кроки майбутнього оформлення без реального списання коштів чи надсилання замовлення.</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-10">
          ${stepsMeta.map(s => `
            <div class="p-3 rounded-xl border ${step === s.num ? 'bg-burgundy text-ivory border-burgundy' : step > s.num ? 'bg-sage/70 text-forest border-hairline' : 'surface-card-ivory text-olive'} flex items-center gap-2.5 text-xs font-medium">
              <span class="w-6 h-6 rounded-full flex items-center justify-center border ${step === s.num ? 'border-ivory/40' : 'border-current/30'} tabular-nums">${step > s.num ? '✓' : s.num}</span>
              <span>${s.title}</span>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 surface-card-ivory rounded-2xl p-6 sm:p-8">
            ${step === 1 ? `
              <form onsubmit="submitCheckoutStep1(event)" novalidate class="space-y-4">
                <h2 class="font-display text-2xl text-charcoal mb-2">Крок 1. Контактні дані отримувача</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-medium text-charcoal mb-1.5">Ім’я *</label>
                    <input id="chk-fname" type="text" value="${escapeHtml(contact.firstName)}" placeholder="Ваше ім’я" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                    <p id="err-chk-fname" class="hidden text-xs text-terracotta mt-1">Вкажіть ім’я</p>
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-charcoal mb-1.5">Прізвище *</label>
                    <input id="chk-lname" type="text" value="${escapeHtml(contact.lastName)}" placeholder="Ваше прізвище" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                    <p id="err-chk-lname" class="hidden text-xs text-terracotta mt-1">Вкажіть прізвище</p>
                  </div>
                </div>
                <div>
                  <span class="block text-xs font-medium text-charcoal mb-1.5">Бажаний спосіб зв’язку *</span>
                  <div class="grid grid-cols-3 gap-2">
                    ${['instagram', 'telegram', 'phone'].map(ch => `
                      <label class="cursor-pointer">
                        <input type="radio" name="chk-channel" value="${ch}" ${contact.channel === ch ? 'checked' : ''} onchange="changeCheckoutChannel('${ch}')" class="peer sr-only" />
                        <span class="block text-center px-2.5 py-2.5 rounded-xl border border-hairline bg-parchment/45 text-xs font-medium text-charcoal peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">${CHANNEL_LABELS[ch]}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <label id="chk-channel-label" class="block text-xs font-medium text-charcoal mb-1.5">${chMeta.label}</label>
                  <input id="chk-channel-value" type="${chMeta.type}" value="${escapeHtml(contact.channelValue)}" placeholder="${chMeta.placeholder}" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                  <p id="err-chk-channel-value" class="hidden text-xs text-terracotta mt-1">Вкажіть контакт для зворотного зв’язку</p>
                </div>
                <div>
                  <label class="block text-xs font-medium text-charcoal mb-1.5">Email *</label>
                  <input id="chk-email" type="email" value="${escapeHtml(contact.email)}" placeholder="name@example.com" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                  <p id="err-chk-email" class="hidden text-xs text-terracotta mt-1">Вкажіть електронну пошту</p>
                </div>
                <div class="pt-3">
                  <button type="submit" class="w-full py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Продовжити до вибору доставки →
                  </button>
                </div>
              </form>
            ` : ''}

            ${step === 2 ? `
              <form onsubmit="submitCheckoutStep2(event)" novalidate class="space-y-4">
                <h2 class="font-display text-2xl text-charcoal mb-2">Крок 2. Параметри доставки (демонстрація)</h2>
                <p class="text-xs text-olive">Поля нижче демонструють майбутній вибір доставки. Інтеграція зі службами доставки буде підключена на етапі запуску.</p>
                <div>
                  <label class="block text-xs font-medium text-charcoal mb-1.5">Місто *</label>
                  <select id="chk-city" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm text-charcoal">
                    ${['Київ', 'Львів', 'Одеса', 'Дніпро', 'Харків', 'Івано-Франківськ', 'Вінниця'].map(c => `
                      <option value="${c}" ${delivery.city === c ? 'selected' : ''}>${c}</option>
                    `).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-medium text-charcoal mb-1.5">Відділення або адреса доставки *</label>
                  <input id="chk-branch" type="text" value="${escapeHtml(delivery.branch)}" placeholder="Вкажіть бажане відділення або поштомат" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                  <p id="err-chk-branch" class="hidden text-xs text-terracotta mt-1">Вкажіть відділення або адресу доставки</p>
                </div>
                <div class="pt-3 flex gap-3">
                  <button type="button" onclick="setCheckoutStep(1)" class="px-5 py-3.5 rounded-xl border border-hairline text-sm text-charcoal">← Назад</button>
                  <button type="submit" class="flex-1 py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Перейти до кроку оплати →
                  </button>
                </div>
              </form>
            ` : ''}

            ${step === 3 ? `
              <div class="space-y-4">
                <h2 class="font-display text-2xl text-charcoal mb-2">Крок 3. Планований порядок оплати та виконання</h2>
                <div class="p-4 rounded-xl surface-card-sage space-y-2 text-xs text-charcoal leading-relaxed">
                  <p class="font-semibold">Демонстраційний етап (без підключеного еквайрингу)</p>
                  <p class="text-olive">
                    У цій версії прототипу реальні платіжні сервіси не підключені — оплата карткою не проводиться. Після запуску повноцінного магазину процес відбуватиметься так: клієнт оплачує замовлення через захищений платіжний шлюз, Єва отримує замовлення та оформлює його у своєму партнерському кабінеті LR, після чого продукція відправляється клієнту.
                  </p>
                </div>
                <div class="pt-3 flex gap-3">
                  <button type="button" onclick="setCheckoutStep(2)" class="px-5 py-3.5 rounded-xl border border-hairline text-sm text-charcoal">← Назад</button>
                  <button type="button" onclick="setCheckoutStep(4)" class="flex-1 py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Перевірити демо-підсумок →
                  </button>
                </div>
              </div>
            ` : ''}

            ${step === 4 ? `
              <div class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Крок 4. Демонстраційний підсумок</h2>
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
                    <span class="text-olive">Доставка (демо):</span>
                    <span class="font-medium text-charcoal text-right">${escapeHtml(delivery.city)}, ${escapeHtml(delivery.branch)}</span>
                  </div>
                </div>
                <p class="text-xs text-olive">
                  Натискання кнопки нижче лише завершує демонстраційний сценарій прототипу — реальна оплата та відправлення замовлення не відбуваються.
                </p>
                <div class="pt-2 flex gap-3">
                  <button type="button" onclick="setCheckoutStep(3)" class="px-5 py-3.5 rounded-xl border border-hairline text-sm text-charcoal">← Назад</button>
                  <button onclick="finalizeOrderDemo()" class="flex-1 py-3.5 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                    Завершити демо-оформлення
                  </button>
                </div>
              </div>
            ` : ''}
          </div>

          <div class="lg:col-span-5 surface-card-parchment rounded-2xl p-6 space-y-4">
            <h3 class="font-display text-2xl text-charcoal">Обрані позиції</h3>
            <div class="divide-y divide-hairline">
              ${state.cart.map(item => {
                const p = PRODUCTS.find(prod => prod.id === item.productId);
                if (!p) return '';
                return `
                  <div class="py-3 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p class="font-medium text-charcoal">${p.name}</p>
                      <p class="text-olive mt-0.5">Кількість: ${item.qty} шт. · ${formatProductPrice(p)}</p>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="pt-3 border-t border-hairline space-y-1.5 text-sm">
              <div class="flex justify-between gap-3 font-medium text-charcoal">
                <span>Вартість:</span>
                <span class="text-right text-xs">Уточнюється за каталогом LR</span>
              </div>
              <p class="text-[11px] text-olive">${AVAILABILITY_NOTE}.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function changeCheckoutChannel(ch) {
  state.checkout.contact.channel = ch;
  state.checkout.contact.channelValue = '';
  renderApp();
}

function setCheckoutStep(num) {
  state.checkout.step = num;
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
  const city = document.getElementById('chk-city').value;
  const branch = document.getElementById('chk-branch');
  if (!branch.value.trim()) {
    branch.classList.add('input-error');
    document.getElementById('err-chk-branch').classList.remove('hidden');
    return;
  }
  branch.classList.remove('input-error');
  document.getElementById('err-chk-branch').classList.add('hidden');

  state.checkout.delivery = { city, type: 'branch', branch: branch.value.trim() };
  setCheckoutStep(3);
}

function finalizeOrderDemo() {
  state.checkout.demoCompleted = true;
  renderApp();
  showToast('Демонстрацію оформлення завершено (реальне замовлення не створено)');
}

function renderCareFinderPage() {
  const { step, need, skinType, goal, preferredCat } = state.quiz;

  const recommended = PRODUCTS.filter(p =>
    p.skinTypes.includes(skinType) && (p.goals.includes(goal) || p.category === preferredCat)
  ).slice(0, 3);

  const quizSummaryContext = `Результати тесту Підбір догляду: пріоритет=${need}, тип шкіри=${skinType}, ціль=${goal}, серія=${preferredCat}`;

  return `
    <div class="page-view section-photo-bg scrim-sage min-h-[80vh]" ${bgPhotoStyle('careFinderPage')}>
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div class="glass-dark rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-3 mb-10 text-ivory">
          <span class="inline-block px-3 py-1 rounded-full bg-ivory/15 border border-champagne/40 text-champagne text-xs font-bold">Персональний навігатор</span>
          <h1 class="font-display text-4xl sm:text-5xl text-ivory">Інтерактивний підбір засобів LR</h1>
          <p class="text-sm sm:text-base text-ivory/90 font-medium">
            Дайте відповідь на 4 короткі запитання — система сформує стартову підбірку косметики або засобів для щоденного раціону.
          </p>
          <p class="text-[11px] text-ivory/75">Підбір має рекомендаційний характер і не є медичною діагностикою.</p>
        </div>

        ${step <= 4 ? `
          <div class="surface-card-ivory rounded-3xl p-6 sm:p-10 space-y-8 shadow-xs">
            <div class="flex items-center justify-between text-xs text-olive">
              <span class="font-medium text-charcoal">Крок ${step} із 4</span>
              <div class="w-44 h-2 rounded-full bg-sand overflow-hidden">
                <div class="h-full bg-burgundy transition-all duration-300" style="width: ${step * 25}%"></div>
              </div>
            </div>

            ${step === 1 ? `
              <div class="space-y-4">
                <h2 class="font-display text-2xl sm:text-3xl text-charcoal">1. Що для вас зараз у пріоритеті?</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${[
                    ['face-care', 'Щоденний догляд за обличчям', 'Очищення, зволоження та захист шкіри'],
                    ['body-aloe', 'Делікатний догляд для всієї родини', 'Універсальні засоби з Aloe Vera'],
                    ['nutrition', 'Підтримка збалансованого раціону', 'Лінійка харчових продуктів Lifetakt'],
                    ['gift-set', 'Готовий комплекс або подарунок', 'Продумані набори засобів в одній серії']
                  ].map(([val, title, sub]) => `
                    <button onclick="setQuizAnswer('need', '${val}')" class="p-4 rounded-2xl border text-left transition ${need === val ? 'bg-burgundy-soft border-burgundy' : 'bg-parchment/45 border-hairline hover:border-burgundy/50'}">
                      <p class="font-medium text-charcoal text-sm">${title}</p>
                      <p class="text-xs text-olive mt-1">${sub}</p>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${step === 2 ? `
              <div class="space-y-4">
                <h2 class="font-display text-2xl sm:text-3xl text-charcoal">2. Як би ви описали свій тип шкіри?</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${[
                    ['sensitive', 'Чутлива або схильна до почервоніння', 'Потребує м’яких заспокійливих формул'],
                    ['dry', 'Суха, з відчуттям стягнутості', 'Потребує інтенсивного зволоження та живлення'],
                    ['combo', 'Комбінована або нормальна', 'Важливий баланс очищення та легкої текстури'],
                    ['oily', 'Схильна до жирного блиску', 'Потребує делікатного очищення без пересушування']
                  ].map(([val, title, sub]) => `
                    <button onclick="setQuizAnswer('skinType', '${val}')" class="p-4 rounded-2xl border text-left transition ${skinType === val ? 'bg-burgundy-soft border-burgundy' : 'bg-parchment/45 border-hairline hover:border-burgundy/50'}">
                      <p class="font-medium text-charcoal text-sm">${title}</p>
                      <p class="text-xs text-olive mt-1">${sub}</p>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${step === 3 ? `
              <div class="space-y-4">
                <h2 class="font-display text-2xl sm:text-3xl text-charcoal">3. Яка головна ціль догляду зараз?</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${[
                    ['hydration', 'Глибоке зволоження та комфорт'],
                    ['cleansing', 'Якісне щоденне очищення шкіри'],
                    ['antiage', 'Живлення та підтримка пружності'],
                    ['soothing', 'Відновлення після вітру, сонця чи стресу']
                  ].map(([val, title]) => `
                    <button onclick="setQuizAnswer('goal', '${val}')" class="p-4 rounded-2xl border text-left transition ${goal === val ? 'bg-burgundy-soft border-burgundy' : 'bg-parchment/45 border-hairline hover:border-burgundy/50'}">
                      <p class="font-medium text-charcoal text-sm">${title}</p>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${step === 4 ? `
              <div class="space-y-4">
                <h2 class="font-display text-2xl sm:text-3xl text-charcoal">4. Яка категорія продукції LR вам найцікавіша?</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${[
                    ['aloe-via', 'Серія LR Aloe Via'],
                    ['zeitgard', 'Серія LR Zeitgard'],
                    ['vitamins-5in1', 'Вітаміни, мінерали та 5в1 (LR Lifetakt)'],
                    ['figuactiv', 'Програма LR Figuactiv Body Mission']
                  ].map(([val, title]) => `
                    <button onclick="setQuizAnswer('preferredCat', '${val}')" class="p-4 rounded-2xl border text-left transition ${preferredCat === val ? 'bg-burgundy-soft border-burgundy' : 'bg-parchment/45 border-hairline hover:border-burgundy/50'}">
                      <p class="font-medium text-charcoal text-sm">${title}</p>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="pt-4 border-t border-hairline flex items-center justify-between">
              ${step > 1 ? `<button onclick="setQuizStep(${step - 1})" class="px-5 py-3 rounded-xl border border-hairline text-sm text-charcoal">← Попередній крок</button>` : '<div></div>'}
              <button onclick="setQuizStep(${step + 1})" class="px-7 py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                ${step === 4 ? 'Показати підбірку →' : 'Далі →'}
              </button>
            </div>
          </div>
        ` : `
          <div class="space-y-8">
            <div class="p-6 sm:p-8 rounded-3xl surface-card-blush flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span class="text-xs uppercase tracking-wider text-burgundy font-semibold">Ваша персональна підбірка готова</span>
                <h2 class="font-display text-3xl text-charcoal mt-1">Рекомендовані позиції LR під ваш запит</h2>
              </div>
              <button onclick="setQuizStep(1)" class="px-4 py-2.5 rounded-xl bg-ivory border border-hairline text-xs font-medium text-charcoal hover:border-burgundy self-start sm:self-auto">
                Пройти тест заново
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${recommended.map(p => renderProductCard(p, 'grid')).join('')}
            </div>

            <div class="p-6 rounded-2xl surface-card-parchment flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 class="font-display text-2xl text-charcoal">Хочете обговорити результати з Євою?</h3>
                <p class="text-xs sm:text-sm text-olive mt-1">Я перегляну результати вашого підбору та допоможу обрати засоби відповідно до ваших потреб.</p>
              </div>
              <button onclick="openConsultModal({ type: 'selection', context: '${escapeHtml(quizSummaryContext)}' })" class="px-6 py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition shrink-0">
                Обговорити результати з Євою
              </button>
            </div>
          </div>
        `}
      </div>
    </div>
  `;
}

function setQuizAnswer(field, val) {
  state.quiz[field] = val;
  persistDemoState();
  renderApp();
}

function setQuizStep(step) {
  state.quiz.step = step;
  renderApp();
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
            <p class="editorial-kicker text-burgundy">Єва Таран · Незалежна партнерка LR Health & Beauty в Україні</p>
            <h1 class="font-display text-4xl sm:text-5xl text-charcoal leading-tight">
              Особистий підбір догляду без зайвого тиску
            </h1>
            <p class="text-base text-charcoal/85 font-medium leading-relaxed">
              Мене звати <strong class="text-charcoal font-bold">Єва Віталіївна Таран</strong>. Я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Із продукцією LR я знайома ще з дитинства, і саме з цього досвіду виріс мій персональний онлайн-простір.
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
            ${!legal.fopRegistrationDetails ? `
              <p class="text-xs text-olive pt-1">Реєстраційні дані ФОП та прямі посилання на канали зв’язку будуть відображені тут після їх внесення в конфігурацію.</p>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPartnershipPage() {
  return `
    <div class="page-view section-photo-bg scrim-dark" ${bgPhotoStyle('partnershipPage')}>
      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-16">
        <div class="glass-dark text-ivory rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
          <div class="relative z-10 lg:col-span-8 space-y-5">
            <span class="inline-block px-3 py-1 rounded-full bg-ivory/15 text-champagne text-xs tracking-wider uppercase">Особиста консультація Єви Таран</span>
            <h1 class="font-display text-4xl sm:text-5xl leading-tight font-normal">
              Знайомство з партнерською моделлю LR Health & Beauty
            </h1>
            <p class="text-base text-ivory/85 leading-relaxed max-w-2xl">
              Я — Єва Віталіївна Таран, незалежна партнерка LR Health & Beauty в Україні. Якщо вам цікаво дізнатися, як влаштована партнерська діяльність, я особисто проведу консультацію, познайомлю з асортиментом LR та розповім про навчання й підтримку.
            </p>
            <a href="#partner-form-block" class="inline-block px-7 py-4 rounded-xl bg-ivory text-charcoal text-sm font-semibold hover:bg-champagne transition">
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

        <div id="partner-form-block" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div class="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <p class="text-xs uppercase tracking-[0.16em] text-burgundy font-bold">Консультація щодо партнерства</p>
            <h2 class="font-display text-3xl sm:text-4xl text-charcoal">Особисте знайомство та відповіді на запитання</h2>
            <p class="text-sm text-charcoal/85 font-medium leading-relaxed">
              Залиште контакти та оберіть зручний спосіб зворотного зв’язку — Єва Таран особисто зв’яжеться з вами, щоб розповісти про партнерську діяльність LR.
            </p>
            <p class="text-xs text-charcoal/80 bg-ivory/70 border border-white/60 p-4 rounded-xl leading-relaxed">
              Зверніть увагу: ця форма є виключно запитом на особисту консультацію з Євою Таран і не здійснює автоматичної реєстрації партнера в LR Health & Beauty.
            </p>
          </div>

          <div class="lg:col-span-7 surface-card-ivory rounded-3xl p-6 sm:p-10">
            <form id="partner-form" onsubmit="submitPartnerForm(event)" novalidate class="space-y-4">
              <div>
                <label for="part-name" class="block text-xs font-medium text-charcoal mb-1.5">Ваше ім’я *</label>
                <input id="part-name" type="text" placeholder="Ваше ім’я" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                <p id="err-part-name" class="hidden text-xs text-terracotta mt-1">Вкажіть ваше ім’я</p>
              </div>

              <div>
                <span class="block text-xs font-medium text-charcoal mb-1.5">Бажаний спосіб зв’язку *</span>
                <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Бажаний спосіб зв’язку">
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="instagram" checked onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="block text-center px-2.5 py-2.5 rounded-xl border border-hairline bg-parchment/45 text-xs font-medium text-charcoal peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Instagram Direct</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="telegram" onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="block text-center px-2.5 py-2.5 rounded-xl border border-hairline bg-parchment/45 text-xs font-medium text-charcoal peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Telegram</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="partner-channel" value="phone" onchange="updatePartnerChannelField()" class="peer sr-only" />
                    <span class="block text-center px-2.5 py-2.5 rounded-xl border border-hairline bg-parchment/45 text-xs font-medium text-charcoal peer-checked:bg-burgundy peer-checked:text-ivory peer-checked:border-burgundy transition">Телефон</span>
                  </label>
                </div>
              </div>

              <div id="part-field-instagram">
                <label for="part-instagram" class="block text-xs font-medium text-charcoal mb-1.5">Ваш нік в Instagram *</label>
                <input id="part-instagram" type="text" placeholder="@ваш_нік_в_instagram" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                <p id="err-part-instagram" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш нікнейм в Instagram</p>
              </div>

              <div id="part-field-telegram" class="hidden">
                <label for="part-telegram" class="block text-xs font-medium text-charcoal mb-1.5">Ваш Telegram (@username або номер) *</label>
                <input id="part-telegram" type="text" placeholder="@username або +380..." class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                <p id="err-part-telegram" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш контакт у Telegram</p>
              </div>

              <div id="part-field-phone" class="hidden">
                <label for="part-phone" class="block text-xs font-medium text-charcoal mb-1.5">Ваш номер телефону *</label>
                <input id="part-phone" type="tel" placeholder="+380 (__) ___ __ __" class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm" />
                <p id="err-part-phone" class="hidden text-xs text-terracotta mt-1">Вкажіть ваш номер телефону</p>
              </div>

              <div>
                <label for="part-reason" class="block text-xs font-medium text-charcoal mb-1.5">Які запитання щодо партнерства вас цікавлять? *</label>
                <textarea id="part-reason" rows="3" placeholder="Напишіть коротко, про що ви хотіли б дізнатися на консультації..." class="w-full px-4 py-3 rounded-xl bg-parchment/45 border border-hairline text-sm"></textarea>
                <p id="err-part-reason" class="hidden text-xs text-terracotta mt-1">Коротко опишіть ваше запитання</p>
              </div>

              <button type="submit" class="w-full py-4 px-6 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition">
                Запитати про партнерство
              </button>
            </form>

            <div id="partner-success" class="hidden text-center py-8 space-y-3">
              <div class="w-12 h-12 rounded-full bg-moss/15 text-moss mx-auto flex items-center justify-center font-bold">✓</div>
              <span class="inline-block px-2.5 py-1 rounded-full bg-sand text-olive text-[11px] font-medium">Демонстрація форми консультації</span>
              <h3 class="font-display text-3xl text-charcoal">Запит на консультацію сформовано</h3>
              <p id="partner-success-text" class="text-sm text-olive max-w-md mx-auto leading-relaxed">
                Це демонстрація форми консультації в прототипі. Автоматична реєстрація партнера не відбувається — на робочому сайті Єва особисто зв’яжеться з вами обраним способом.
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

function submitPartnerForm(e) {
  e.preventDefault();
  const channel = getSelectedRadioValue('partner-channel', 'instagram');
  const channelInput = document.getElementById(`part-${channel}`);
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
  if (!valid) return;

  const successText = document.getElementById('partner-success-text');
  if (successText) {
    successText.innerHTML = `Обраний спосіб зв’язку: <strong class="text-charcoal">${CHANNEL_LABELS[channel]}</strong> (${escapeHtml(channelInput.value.trim())}). Це демонстрація форми консультації у прототипі — автоматичної реєстрації партнера в LR не відбувається.`;
  }

  document.getElementById('partner-form').classList.add('hidden');
  document.getElementById('partner-success').classList.remove('hidden');
  showToast(`Демо-запит на консультацію сформовано (${CHANNEL_LABELS[channel]})`);
}

function renderAccountPage() {
  const tab = state.accountTab;
  const savedProducts = PRODUCTS.filter(p => state.wishlist.includes(p.id));

  return `
    <div class="page-view bg-paper-ivory min-h-[75vh]">
      <div class="max-w-[1160px] mx-auto px-4 sm:px-8 pb-16 pt-6">
        <div class="pb-6 border-b border-charcoal/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p class="text-xs uppercase tracking-[0.16em] text-olive">Демонстраційний інтерфейс кабінету</p>
            <h1 class="font-display text-4xl text-charcoal mt-1">Особистий кабінет</h1>
          </div>
          <button onclick="openConsultModal({ type: 'consultation', context: 'Звернення з особистого кабінету' })" class="px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition self-start sm:self-auto">
            Зв’язатися з Євою
          </button>
        </div>

        <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            ${[
              ['profile', 'Особисті дані'],
              ['orders', 'Історія замовлень'],
              ['addresses', 'Збережені адреси'],
              ['wishlist', `Обране (${state.wishlist.length})`]
            ].map(([id, label]) => `
              <button onclick="setAccountTab('${id}')" class="px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-medium whitespace-nowrap transition ${tab === id ? 'bg-burgundy text-ivory' : 'surface-card-ivory text-charcoal hover:border-burgundy'}">
                ${label}
              </button>
            `).join('')}
          </div>

          <div class="lg:col-span-9 surface-card-ivory rounded-2xl p-6 sm:p-8">
            ${tab === 'profile' ? `
              <div class="space-y-5 max-w-lg">
                <div class="space-y-1">
                  <h2 class="font-display text-2xl text-charcoal">Особисті дані</h2>
                  <p class="text-xs text-olive">У поточній версії прототипу авторизація не підключена; поля наведено для демонстрації структури кабінету.</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label class="block text-xs text-olive mb-1">Ім’я</label>
                    <input type="text" placeholder="Ваше ім’я" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline" />
                  </div>
                  <div>
                    <label class="block text-xs text-olive mb-1">Прізвище</label>
                    <input type="text" placeholder="Ваше прізвище" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline" />
                  </div>
                  <div>
                    <label class="block text-xs text-olive mb-1">Зручний месенджер або телефон</label>
                    <input type="text" placeholder="@username або +380..." class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline" />
                  </div>
                  <div>
                    <label class="block text-xs text-olive mb-1">Email</label>
                    <input type="email" placeholder="name@example.com" class="w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline" />
                  </div>
                </div>
                <button onclick="showToast('Демо-режим: дані профілю не зберігаються на сервері')" class="px-6 py-3 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
                  Перевірити збереження (демо)
                </button>
              </div>
            ` : ''}

            ${tab === 'orders' ? `
              <div class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Історія замовлень</h2>
                <div class="p-6 rounded-2xl surface-card-parchment space-y-3">
                  <p class="text-sm font-medium text-charcoal">Історія покупок поки порожня</p>
                  <p class="text-xs text-olive leading-relaxed">
                    У цій версії прототипу реальні замовлення не оформлюються та не зберігаються на сервері. Тут відображатимуться ваші замовлення після запуску робочого інтернет-магазину.
                  </p>
                  <button onclick="navigate('catalog')" class="px-5 py-2.5 rounded-xl bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition">
                    Перейти до каталогу
                  </button>
                </div>
              </div>
            ` : ''}

            ${tab === 'addresses' ? `
              <div class="space-y-5">
                <h2 class="font-display text-2xl text-charcoal">Збережені адреси доставки</h2>
                <div class="p-6 rounded-2xl surface-card-parchment space-y-2">
                  <p class="text-sm font-medium text-charcoal">Збережених адрес поки немає</p>
                  <p class="text-xs text-olive leading-relaxed">
                    Збереження адрес доставки стане доступним після підключення серверної частини та авторизації користувачів.
                  </p>
                </div>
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
                <div class="p-3 surface-card-ivory text-xs font-medium text-charcoal">${c.name}</div>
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
      break;
    case 'care-finder':
      root.innerHTML = renderCareFinderPage();
      break;
    case 'about':
      root.innerHTML = renderAboutPage();
      break;
    case 'partnership':
      root.innerHTML = renderPartnershipPage();
      break;
    case 'account':
      root.innerHTML = renderAccountPage();
      break;
    case 'design-system':
      root.innerHTML = renderDesignSystemPage();
      break;
    default:
      root.innerHTML = renderHomePage();
  }
  initScrollMotion();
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
    state.catalog.category = initial.category;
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

window.addEventListener('DOMContentLoaded', () => {
  closeAllOverlays();
  loadPersistedDemoState();
  applyContactConfiguration();
  updateHeaderBadges();

  const root = document.getElementById('app-root');
  const hasServerRenderedError = root && root.innerHTML.trim().length > 0;
  if (!hasServerRenderedError) {
    applyInitialRoute();
    renderApp();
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
});
