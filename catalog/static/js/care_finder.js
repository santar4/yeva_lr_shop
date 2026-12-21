/**
 * РУШІЙ СТОРІНКИ «ПІДБІР ДОГЛЯДУ» (4-КРОКОВЕ ДЕРЕВО РІШЕНЬ)
 * - Автоперехід при кліку з плавною CSS-анімацією
 * - Кнопка «Назад» та клікабельний прогрес-бар пройдених кроків
 * - Скидання всіх наступних відповідей при зміні попередньої
 * - Збереження стану в sessionStorage
 * - Фільтрація результатів строго по активних товарах із БД Django (1–4 товари)
 */
(function () {
  const STORAGE_KEY = 'eva_care_finder_tree_v2';

  const cfState = {
    answers: [], // масив id обраних відповідей: [step1Id, step2Id, step3Id, step4Id]
    isTransitioning: false
  };

  function loadCareFinderState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.answers)) {
        cfState.answers = parsed.answers.slice(0, 4);
      }
    } catch (err) {}
  }

  function saveCareFinderState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers: cfState.answers }));
    } catch (err) {}
  }

  function resolveTreePath(answers) {
    const tree = window.CARE_FINDER_TREE;
    if (!tree || !tree.step1) return null;

    let currentNode = tree.step1;
    const trail = [];

    for (let i = 0; i < answers.length; i++) {
      if (!currentNode || !Array.isArray(currentNode.options)) break;
      const chosen = currentNode.options.find(opt => opt.id === answers[i]);
      if (!chosen) break;

      trail.push({
        stepIndex: i,
        question: currentNode.question,
        optionId: chosen.id,
        optionTitle: chosen.title
      });

      if (chosen.result) {
        return {
          done: true,
          stepNumber: 5,
          trail,
          result: chosen.result
        };
      }
      currentNode = chosen.next || null;
    }

    return {
      done: false,
      stepNumber: trail.length + 1,
      trail,
      node: currentNode
    };
  }

  function animateTransition(direction, callback) {
    const stage = document.getElementById('cf-stage');
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      callback();
      return;
    }
    if (cfState.isTransitioning) return;
    cfState.isTransitioning = true;
    stage.classList.remove('cf-entering');
    stage.classList.add(direction === 'back' ? 'cf-exiting-back' : 'cf-exiting-forward');

    setTimeout(() => {
      cfState.isTransitioning = false;
      callback();
      const nextStage = document.getElementById('cf-stage');
      if (nextStage) {
        nextStage.classList.add('cf-entering');
      }
    }, 180);
  }

  function selectCareOption(stepIndex, optionId) {
    // Якщо змінено попередню відповідь — усі наступні автоматично скидаються
    const nextAnswers = cfState.answers.slice(0, stepIndex);
    nextAnswers[stepIndex] = optionId;

    animateTransition('forward', () => {
      cfState.answers = nextAnswers;
      saveCareFinderState();
      if (typeof renderApp === 'function') renderApp();
    });
  }

  function goToCareStep(targetStepIndex) {
    if (targetStepIndex < 0 || targetStepIndex > cfState.answers.length) return;
    animateTransition('back', () => {
      cfState.answers = cfState.answers.slice(0, targetStepIndex);
      saveCareFinderState();
      if (typeof renderApp === 'function') renderApp();
    });
  }

  function resetCareFinder() {
    animateTransition('back', () => {
      cfState.answers = [];
      saveCareFinderState();
      if (typeof renderApp === 'function') renderApp();
    });
  }

  function renderProgressBar(currentStepNumber, trail) {
    const totalSteps = 4;
    const activeIdx = Math.min(currentStepNumber - 1, totalSteps);
    const pct = Math.min(100, Math.round((Math.min(trail.length, totalSteps) / totalSteps) * 100));

    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 text-xs text-olive">
          <span class="font-semibold text-charcoal">
            ${currentStepNumber <= totalSteps ? `Крок ${currentStepNumber} із ${totalSteps}` : 'Підбірка готова'}
          </span>
          <span class="tabular-nums font-medium">${pct}%</span>
        </div>

        <div class="w-full h-1.5 rounded-full bg-sand overflow-hidden">
          <div class="h-full bg-burgundy transition-all duration-300" style="width: ${currentStepNumber > totalSteps ? 100 : Math.max(12, pct)}%"></div>
        </div>

        <div class="grid grid-cols-4 gap-2 pt-1">
          ${[0, 1, 2, 3].map(idx => {
            const passed = idx < trail.length;
            const isCurrent = idx === activeIdx && currentStepNumber <= totalSteps;
            const clickable = passed;
            const label = passed ? trail[idx].optionTitle : `Крок ${idx + 1}`;
            return `
              <button
                type="button"
                ${clickable ? `onclick="window.goToCareStep(${idx})"` : 'disabled'}
                data-clickable="${clickable}"
                title="${escapeHtml(label)}"
                class="cf-step-dot px-2.5 py-2 rounded-lg border text-left text-[11px] truncate ${
                  isCurrent
                    ? 'bg-burgundy text-ivory border-burgundy font-semibold'
                    : passed
                      ? 'bg-burgundy-soft/80 text-charcoal border-burgundy/35 cursor-pointer font-medium'
                      : 'bg-parchment/50 text-olive/70 border-hairline cursor-default'
                }"
              >
                <span class="tabular-nums font-bold mr-1">${passed ? '✓' : idx + 1}.</span>${escapeHtml(label)}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderCareFinderPage() {
    const tree = window.CARE_FINDER_TREE;
    if (!tree) {
      return `<div class="page-view bg-paper-ivory min-h-[70vh] flex items-center justify-center p-8 text-sm text-olive">Дані підбору не завантажені.</div>`;
    }

    const resolved = resolveTreePath(cfState.answers);
    const catalogProducts = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

    let bodyHtml = '';

    if (!resolved || (!resolved.done && !resolved.node)) {
      cfState.answers = [];
      saveCareFinderState();
      return renderCareFinderPage();
    }

    if (!resolved.done) {
      const stepIdx = resolved.stepNumber - 1;
      const options = resolved.node.options || [];

      bodyHtml = `
        <div id="cf-stage" class="cf-stage cf-entering surface-card-ivory rounded-3xl p-6 sm:p-10 space-y-7 shadow-xs">
          ${renderProgressBar(resolved.stepNumber, resolved.trail)}

          <div class="space-y-4">
            <h2 class="font-display text-2xl sm:text-3xl text-charcoal leading-snug">
              ${resolved.stepNumber}. ${escapeHtml(resolved.node.question)}
            </h2>

            <div class="grid grid-cols-1 ${options.length > 1 ? 'sm:grid-cols-2' : ''} gap-3">
              ${options.map(opt => `
                <button
                  type="button"
                  onclick="window.selectCareOption(${stepIdx}, '${escapeHtml(opt.id)}')"
                  class="cf-option-card p-4 sm:p-5 rounded-2xl border border-hairline bg-parchment/55 hover:border-burgundy hover:bg-burgundy-soft/50 text-left flex items-start justify-between gap-3"
                >
                  <div class="space-y-1">
                    <p class="font-semibold text-charcoal text-sm sm:text-[15px]">${escapeHtml(opt.title)}</p>
                    ${opt.subtitle ? `<p class="text-xs text-olive leading-relaxed">${escapeHtml(opt.subtitle)}</p>` : ''}
                  </div>
                  <span class="text-burgundy font-bold text-sm shrink-0 mt-0.5">→</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-hairline flex items-center justify-between gap-3">
            ${stepIdx > 0 ? `
              <button type="button" onclick="window.goToCareStep(${stepIdx - 1})" class="px-5 py-2.5 rounded-xl border border-charcoal/25 text-xs sm:text-sm font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition">
                ← Назад
              </button>
            ` : `<span class="text-xs text-olive">Натисніть на варіант для переходу</span>`}
            ${stepIdx > 0 ? `
              <button type="button" onclick="window.resetCareFinder()" class="text-xs text-olive underline underline-offset-4 hover:text-burgundy transition">
                Почати спочатку
              </button>
            ` : ''}
          </div>
        </div>
      `;
    } else {
      // Фільтруємо лише реально наявні активні товари з каталогу БД (1–4 позиції)
      const requestedSlugs = Array.isArray(resolved.result.slugs) ? resolved.result.slugs : [];
      const matchedProducts = requestedSlugs
        .map(slug => catalogProducts.find(p => p.id === slug))
        .filter(Boolean)
        .slice(0, 4);

      const trailSummary = resolved.trail.map(t => t.optionTitle).join(' → ');
      const consultContext = `Підбір догляду: ${trailSummary}`;
      const gridCols = matchedProducts.length === 1
        ? 'grid-cols-1 max-w-sm mx-auto'
        : matchedProducts.length === 2
          ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
          : matchedProducts.length === 4
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 md:grid-cols-3';

      bodyHtml = `
        <div id="cf-stage" class="cf-stage cf-entering space-y-7">
          <div class="surface-card-ivory rounded-3xl p-6 sm:p-8 space-y-5">
            ${renderProgressBar(5, resolved.trail)}

            <div class="pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-t border-hairline">
              <div class="space-y-2">
                <span class="text-xs uppercase tracking-wider text-burgundy font-semibold">Ваш обраний шлях</span>
                <p class="text-xs sm:text-sm text-charcoal font-medium">${escapeHtml(trailSummary)}</p>
                <p class="text-xs sm:text-sm text-olive leading-relaxed max-w-2xl">${escapeHtml(resolved.result.reason)}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="window.goToCareStep(${Math.max(0, resolved.trail.length - 1)})" class="px-4 py-2.5 rounded-xl border border-hairline bg-ivory text-xs font-medium text-charcoal hover:border-burgundy transition">
                  ← Змінити крок
                </button>
                <button type="button" onclick="window.resetCareFinder()" class="px-4 py-2.5 rounded-xl bg-charcoal text-ivory text-xs font-medium hover:bg-burgundy transition">
                  Пройти заново
                </button>
              </div>
            </div>
          </div>

          ${matchedProducts.length > 0 ? `
            <div class="surface-card-ivory rounded-3xl p-6 sm:p-8">
              <div class="grid ${gridCols} gap-6">
                ${matchedProducts.map(p => renderProductCard(p, 'grid')).join('')}
              </div>
            </div>
          ` : `
            <div class="surface-card-ivory rounded-3xl p-8 text-center space-y-3">
              <p class="font-display text-2xl text-charcoal">Наразі позиції з цієї підбірки оновлюються в каталозі</p>
              <p class="text-xs sm:text-sm text-olive">Зверніться до Єви — вона підкаже актуальну наявність за каталогом LR.</p>
            </div>
          `}

          ${resolved.result.requiresDisclaimer ? `
            <div class="p-5 sm:p-6 rounded-2xl bg-ivory/92 border border-burgundy/35 text-xs text-charcoal leading-relaxed space-y-1.5">
              <p class="font-bold text-burgundy uppercase tracking-wider text-[11px]">Важливе застереження</p>
              <p>${escapeHtml(tree.supplementDisclaimer)}</p>
            </div>
          ` : ''}

          <div class="p-6 rounded-2xl surface-card-parchment flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 class="font-display text-2xl text-charcoal">Хочете уточнити деталі з Євою?</h3>
              <p class="text-xs sm:text-sm text-olive mt-1">Єва перегляне обраний напрям і підкаже конкретні позиції, об’єми та актуальну наявність.</p>
            </div>
            <button type="button" onclick="openConsultModal({ type: 'selection', context: '${escapeHtml(consultContext)}' })" class="px-6 py-3.5 rounded-xl bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition shrink-0">
              Обговорити з Євою
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-view section-photo-bg scrim-sage min-h-[80vh]" ${bgPhotoStyle('careFinderPage')}>
        <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <div class="glass-dark rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-2.5 mb-8 text-ivory">
            <span class="inline-block px-3 py-1 rounded-full bg-ivory/15 border border-champagne/40 text-champagne text-xs font-bold">Персональний навігатор</span>
            <h1 class="font-display text-3xl sm:text-5xl text-ivory">Підбір продукції LR</h1>
            <p class="text-xs sm:text-sm sm:text-base text-ivory/90 font-medium">
              4 послідовні кроки — кожне наступне питання адаптується під ваші попередні відповіді.
            </p>
            <p class="text-[11px] text-ivory/75">Підбір має рекомендаційний характер і не є медичною діагностикою.</p>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  loadCareFinderState();
  window.renderCareFinderPage = renderCareFinderPage;
  window.selectCareOption = selectCareOption;
  window.goToCareStep = goToCareStep;
  window.resetCareFinder = resetCareFinder;
})();
