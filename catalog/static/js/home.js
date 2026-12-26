/**
 * ЛОГІКА ГОЛОВНОЇ СТОРІНКИ (підключається лише в home.html)
 * - Рендер секцій головної сторінки
 * - Карусель відгуків (кнопки + свайп)
 * - FAQ-акордеон
 */
(function () {
  let touchStartX = 0;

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

  function renderStarsHtml(rating) {
    const r = Math.max(1, Math.min(5, Number(rating) || 5));
    return `<span class="inline-flex items-center gap-0.5 text-sm tracking-tight" aria-label="Оцінка ${r} з 5">${Array.from({ length: 5 }, (_, i) => `<span class="${i < r ? 'text-burgundy' : 'text-charcoal/20'}">★</span>`).join('')}</span>`;
  }

  function scrollReviewsBy(direction) {
    const scroller = document.getElementById('reviews-scroller');
    if (!scroller) return;
    const card = scroller.querySelector('.reviews-card-item');
    const step = card ? (card.getBoundingClientRect().width + 20) : scroller.clientWidth;
    scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function scrollReviewsToIndex(index) {
    const scroller = document.getElementById('reviews-scroller');
    if (!scroller) return;
    const cards = scroller.querySelectorAll('.reviews-card-item');
    const target = cards[index];
    if (!target) return;
    scroller.scrollTo({ left: target.offsetLeft - scroller.offsetLeft, behavior: 'smooth' });
    updateReviewDots(index);
  }

  function updateReviewDots(activeIdx) {
    document.querySelectorAll('[data-review-dot]').forEach(dot => {
      const isAct = Number(dot.dataset.reviewDot) === activeIdx;
      dot.classList.toggle('w-6', isAct);
      dot.classList.toggle('bg-burgundy', isAct);
      dot.classList.toggle('w-2', !isAct);
      dot.classList.toggle('bg-charcoal/25', !isAct);
    });
  }

  function handleReviewsScroll() {
    const scroller = document.getElementById('reviews-scroller');
    if (!scroller) return;
    const cards = scroller.querySelectorAll('.reviews-card-item');
    if (!cards.length) return;
    const cardWidth = cards[0].getBoundingClientRect().width + 16;
    const idx = Math.max(0, Math.min(cards.length - 1, Math.round(scroller.scrollLeft / Math.max(1, cardWidth))));
    state.reviews.activeSlide = idx;
    updateReviewDots(idx);
  }

  function initReviewsOverflowCheck() {
    document.querySelectorAll('[data-review-text]').forEach(p => {
      const idx = p.dataset.reviewText;
      const btn = document.querySelector(`[data-review-more="${idx}"]`);
      if (!btn) return;
      const isClipped = p.scrollHeight > p.clientHeight + 2;
      btn.classList.toggle('hidden', !isClipped);
    });
  }

  function openFullReviewModal(index) {
    const rev = CLIENT_REVIEWS[index];
    if (!rev) return;
    closeAllOverlays();
    const modal = document.getElementById('review-modal');
    const content = document.getElementById('review-modal-content');
    if (!modal || !content) return;

    const metaParts = [];
    if (rev.date) metaParts.push(escapeHtml(rev.date));
    if (rev.sourceLabel && !rev.isDemo) metaParts.push(escapeHtml(rev.sourceLabel));

    content.innerHTML = `
      <button onclick="closeReviewModal()" aria-label="Закрити" class="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center rounded-lg text-olive hover:text-charcoal hover:bg-sand/60 transition">✕</button>
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2.5 pr-10">
          ${renderStarsHtml(rev.rating)}
          ${rev.isDemo ? `<span class="px-2 py-0.5 rounded-[4px] bg-paper-sand text-[10px] uppercase tracking-wider font-bold text-olive">Демо-приклад</span>` : ''}
        </div>
        <p class="text-sm sm:text-base text-charcoal leading-relaxed whitespace-pre-line">«${escapeHtml(rev.text)}»</p>
        <div class="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <p class="font-bold text-charcoal">${escapeHtml(rev.author)}</p>
            ${rev.series ? `<p class="text-olive mt-0.5">${escapeHtml(rev.series)}</p>` : ''}
            ${metaParts.length ? `<p class="text-olive/80 mt-0.5">${metaParts.join(' · ')}</p>` : ''}
          </div>
          ${rev.sourceUrl && !rev.isDemo ? `
            <a href="${escapeHtml(rev.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-burgundy font-bold underline underline-offset-4 hover:text-charcoal transition">
              Переглянути оригінал ↗
            </a>
          ` : ''}
        </div>
      </div>
    `;
    modal.classList.add('is-open');
  }

  window.addEventListener('resize', () => {
    initReviewsOverflowCheck();
  });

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
        a: 'Мене звати Єва, я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Тут я представляю продукцію LR, допомагаю підібрати засоби під ваш запит, приймаю замовлення та консультую щодо партнерства.'
      },
      {
        q: 'Як найзручніше зв’язатися для консультації?',
        a: 'Залиште короткий запит у формі консультації й оберіть зручний канал: Instagram Direct, Telegram або телефонний дзвінок. Я зв’яжуся з вами особисто.'
      },
      {
        q: 'Як перевіряється наявність і ціна продукції?',
        a: 'Наявність та актуальна роздрібна вартість за каталогом LR уточнюються під час оформлення замовлення.'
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
          <div class="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-9 lg:py-10 space-y-3.5 sm:space-y-4">
            <div class="glass-card rounded-md p-5 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
              <div class="lg:col-span-7 space-y-3.5 sm:space-y-4">
                <p class="editorial-kicker text-burgundy">
                  Єва · Незалежна партнерка LR Health & Beauty в Україні
                </p>

                <h1 class="font-display text-[30px] sm:text-5xl lg:text-[48px] leading-[1.08] tracking-tight text-charcoal font-extrabold">
                  Догляд LR з <span class="italic text-burgundy">особистим підбором</span>
                </h1>

                <p class="text-sm sm:text-base text-charcoal/85 font-medium leading-relaxed max-w-xl">
                  Допомагаю обрати засоби LR під ваші щоденні потреби, проводжу особисті консультації, приймаю замовлення та розповідаю про партнерську модель.
                </p>

                <div class="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-charcoal/80">
                  <span>Оберіть потрібний розділ нижче або</span>
                  <button onclick="openConsultModal({ type: 'consultation', context: 'Швидкий запит із Hero' })" class="py-1.5 text-burgundy font-bold underline decoration-burgundy/60 underline-offset-4 hover:text-charcoal transition">
                    замовте особисту консультацію →
                  </button>
                </div>
              </div>

              <div class="lg:col-span-5">
                <div class="h-[235px] sm:h-[290px] lg:h-[310px] w-full">
                  ${getEvaEditorialPortraitHtml('hero', { clean: true })}
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onclick="navigate('catalog')"
                class="group glass-card rounded-md p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5 min-h-[104px]"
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
                  <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight transition">Каталог продукції</h2>
                  <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 leading-snug">
                    Обличчя, Aloe Vera, Lifetakt та Figuactiv
                  </p>
                </div>
              </button>

              <button
                type="button"
                onclick="navigate('care-finder')"
                class="group glass-card rounded-md p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5 min-h-[104px]"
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
                  <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight transition">Підбір догляду</h2>
                  <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 leading-snug">
                    Розумний підбір за 4 кроки під ваш запит
                  </p>
                </div>
              </button>

              <button
                type="button"
                onclick="navigate('partnership')"
                class="group glass-card rounded-md p-4 text-left transition-all duration-300 hover:bg-burgundy hover:border-burgundy flex flex-col justify-between gap-2.5 min-h-[104px]"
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
                  <h2 class="font-display text-lg sm:text-xl text-charcoal group-hover:text-ivory leading-tight transition">Партнерство з LR</h2>
                  <p class="text-xs text-charcoal/80 group-hover:text-ivory/90 font-medium mt-0.5 leading-snug">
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

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 sm:gap-x-5 gap-y-6 sm:gap-y-8">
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
                    ${cldSrcset(cat.imageUrl, [480, 760, 1100]) ? `srcset="${escapeHtml(cldSrcset(cat.imageUrl, [480, 760, 1100]))}" sizes="(max-width: 639px) 94vw, (max-width: 1023px) 48vw, 55vw"` : ''}
                    alt="${escapeHtml(cat.name)}"
                    loading="lazy"
                    decoding="async"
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
        <section class="glass-photo-section border-b border-white/40 py-10 lg:py-16">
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
            <div data-reveal class="glass-section-panel p-5 sm:p-8 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <!-- Desktop Portrait (unchanged on desktop) -->
              <div class="hidden lg:block lg:col-span-5">
                <div class="h-[370px] w-full">
                  ${getEvaEditorialPortraitHtml('about-home', { clean: true, cropVariant: 'about' })}
                </div>
              </div>

              <div class="lg:col-span-7 space-y-2.5 lg:space-y-5">
                <!-- Mobile compact header: 88px round face-zoomed photo + name -->
                <div class="flex lg:hidden items-center gap-3.5">
                  <div class="w-[88px] h-[88px] rounded-full overflow-hidden border border-charcoal/15 bg-parchment shrink-0">
                    <img
                      src="${escapeHtml(cldUrl(EVA_CONTACTS.aboutPortraitUrl || EVA_CONTACTS.portraitUrl, 260, 'avatar'))}"
                      alt="Єва"
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="editorial-kicker text-burgundy">Про мене</p>
                    <p class="font-display text-2xl text-charcoal leading-tight mt-0.5">Єва</p>
                  </div>
                </div>

                <div class="hidden lg:block">
                  <p class="editorial-kicker text-burgundy">Про мене</p>
                </div>
                <h2 class="font-display text-xl sm:text-3xl lg:text-4xl text-charcoal leading-snug lg:leading-tight">
                  Мене звати Єва. Я допомагаю обрати догляд без зайвих покупок.
                </h2>
                <p class="text-sm lg:text-base text-charcoal/85 font-medium leading-relaxed">
                  Я незалежна партнерка LR Health & Beauty в Україні за договором співпраці. Із продукцією LR я знайома ще з дитинства, тому раджу лише ті поєднання засобів, які справді підходять під щоденні задачі клієнта.
                </p>

                <div class="hidden lg:grid grid-cols-3 gap-5 pt-4 border-t border-charcoal/20">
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

                <div class="pt-1 lg:pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button onclick="openConsultModal({ type: 'consultation', context: 'Консультація з розділу Про мене' })" class="min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-[5px] bg-charcoal text-ivory text-xs sm:text-sm font-bold hover:bg-burgundy transition">
                    Замовити консультацію
                  </button>
                  <button onclick="navigate('about')" class="min-h-[44px] text-xs sm:text-sm font-bold text-charcoal underline underline-offset-4 hover:text-burgundy transition">
                    Детальніше про мене →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        ${renderPromoBannersAfter('aboutHome')}

        <!-- 5. CLIENT REVIEWS -->
        <section id="reviews-section" class="bg-paper-sand border-b border-charcoal/10 py-14 sm:py-16">
          <div class="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
            <div data-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
              <div>
                <p class="editorial-kicker text-burgundy">Досвід клієнтів</p>
                <h2 class="font-display text-3xl sm:text-4xl text-charcoal mt-1.5">Відгуки про консультації та догляд</h2>
              </div>
              <div class="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                ${(() => {
                  const realReviews = CLIENT_REVIEWS.filter(r => !r.isDemo);
                  if (realReviews.length === 0) return '';
                  const avg = (realReviews.reduce((s, r) => s + (Number(r.rating) || 5), 0) / realReviews.length).toFixed(1);
                  return `
                    <div class="px-3.5 py-2 rounded-[4px] bg-paper-ivory border border-charcoal/12 flex items-center gap-2.5">
                      <span class="font-display text-xl text-charcoal leading-none tabular-nums">${avg}</span>
                      <div class="leading-tight">
                        ${renderStarsHtml(Math.round(Number(avg)))}
                        <p class="text-[10px] text-olive font-semibold">за ${realReviews.length} відгуками</p>
                      </div>
                    </div>
                  `;
                })()}
                ${CLIENT_REVIEWS.length > 3 ? `
                  <div class="hidden md:flex items-center gap-2">
                    <button type="button" onclick="scrollReviewsBy(-1)" aria-label="Попередні відгуки" class="w-11 h-11 rounded-[4px] border border-charcoal/20 bg-paper-ivory hover:border-burgundy hover:text-burgundy flex items-center justify-center text-charcoal font-bold transition">←</button>
                    <button type="button" onclick="scrollReviewsBy(1)" aria-label="Наступні відгуки" class="w-11 h-11 rounded-[4px] border border-charcoal/20 bg-paper-ivory hover:border-burgundy hover:text-burgundy flex items-center justify-center text-charcoal font-bold transition">→</button>
                  </div>
                ` : ''}
                <button type="button" onclick="openAddReviewModal()" class="min-h-[44px] px-5 py-2.5 rounded-[4px] border border-charcoal text-charcoal text-xs font-bold hover:bg-charcoal hover:text-ivory transition">
                  + Залишити відгук
                </button>
              </div>
            </div>

            ${hasReviews ? `
              <div data-reveal class="space-y-4">
                <div
                  id="reviews-scroller"
                  onscroll="handleReviewsScroll()"
                  class="reviews-scroller no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1"
                >
                  ${CLIENT_REVIEWS.map((rev, idx) => {
                    const metaParts = [];
                    if (rev.date && !rev.isDemo) metaParts.push(escapeHtml(rev.date));
                    if (rev.sourceLabel && !rev.isDemo) metaParts.push(escapeHtml(rev.sourceLabel));
                    return `
                      <article class="reviews-card-item bg-paper-ivory rounded-[6px] border border-charcoal/12 p-5 sm:p-6 flex flex-col justify-between gap-4">
                        <div class="space-y-3">
                          <div class="flex items-center justify-between gap-2">
                            ${renderStarsHtml(rev.rating)}
                            ${rev.isDemo ? `<span class="text-[10px] uppercase tracking-[0.12em] font-bold text-olive bg-paper-sand px-2 py-0.5 rounded-[4px]">Демо-приклад</span>` : ''}
                          </div>

                          <p data-review-text="${idx}" class="text-sm text-charcoal/90 leading-relaxed line-clamp-5">
                            «${escapeHtml(rev.text)}»
                          </p>

                          <button
                            type="button"
                            data-review-more="${idx}"
                            onclick="openFullReviewModal(${idx})"
                            class="hidden text-xs font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition"
                          >
                            Читати повністю
                          </button>
                        </div>

                        <div class="pt-4 border-t border-charcoal/10 flex items-end justify-between gap-3">
                          <div class="min-w-0">
                            <p class="text-sm font-bold text-charcoal truncate">${escapeHtml(rev.author)}</p>
                            ${rev.series ? `<p class="text-xs text-olive truncate mt-0.5">${escapeHtml(rev.series)}</p>` : ''}
                            ${metaParts.length ? `<p class="text-[11px] text-olive/80 mt-0.5">${metaParts.join(' · ')}</p>` : ''}
                          </div>
                          ${rev.sourceUrl && !rev.isDemo ? `
                            <a href="${escapeHtml(rev.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-burgundy underline underline-offset-4 hover:text-charcoal transition shrink-0">
                              Оригінал ↗
                            </a>
                          ` : ''}
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>

                ${CLIENT_REVIEWS.length > 1 ? `
                  <div class="flex md:hidden items-center justify-center gap-1 pt-1">
                    ${CLIENT_REVIEWS.map((_, idx) => `
                      <button type="button" onclick="scrollReviewsToIndex(${idx})" aria-label="Відгук ${idx + 1}" class="py-2 px-1 flex items-center justify-center">
                        <span data-review-dot="${idx}" class="block h-1.5 rounded-full transition-all duration-300 ${idx === 0 ? 'w-6 bg-burgundy' : 'w-2 bg-charcoal/25'}"></span>
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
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
                        ${cldSrcset(post.image, [300, 520, 760]) ? `srcset="${escapeHtml(cldSrcset(post.image, [300, 520, 760]))}" sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 19vw"` : ''}
                        alt="${escapeHtml(post.title)}"
                        loading="lazy"
                        decoding="async"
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
                        class="faq-trigger w-full min-h-[44px] flex items-center justify-between gap-4 text-left font-bold text-charcoal text-sm sm:text-base hover:text-burgundy transition"
                      >
                        <span>${item.q}</span>
                        <span class="faq-icon w-8 h-8 rounded-[4px] border border-charcoal/30 bg-ivory/70 flex items-center justify-center text-charcoal font-bold shrink-0">+</span>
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

  window.renderHomePage = renderHomePage;
  window.toggleFaqAccordion = toggleFaqAccordion;
  window.scrollReviewsBy = scrollReviewsBy;
  window.scrollReviewsToIndex = scrollReviewsToIndex;
  window.handleReviewsScroll = handleReviewsScroll;
  window.initReviewsOverflowCheck = initReviewsOverflowCheck;
  window.openFullReviewModal = openFullReviewModal;
})();
