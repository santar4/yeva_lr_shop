/**
 * РУШІЙ СТОРІНКИ «ПІДБІР ДОГЛЯДУ» (4-КРОКОВЕ ДЕРЕВО РІШЕНЬ)
 * Оновлює лише внутрішній блок кроків без перемальовування сторінки —
 * переходи та прогрес-бар працюють максимально плавно.
 */
(function () {
  const STORAGE_KEY = 'eva_care_finder_tree_v2';

  const cfState = {
    answers: [],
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

  function buildProgressHeaderHtml(resolved) {
    const totalSteps = 4;
    const stepNum = resolved.done ? totalSteps : resolved.stepNumber;
    const pct = resolved.done ? 100 : Math.round(((stepNum - 1) / totalSteps) * 100);
    const barWidth = resolved.done ? 100 : Math.max(15, Math.round((stepNum / totalSteps) * 100));

    return {
      stepLabel: resolved.done ? 'Підбірка готова' : `Крок ${stepNum} із ${totalSteps}`,
      pctLabel: `${pct}%`,
      barWidth,
      breadcrumbsHtml: resolved.trail.length > 0
        ? resolved.trail.map(item => `
            <button
              type="button"
              onclick="window.goToCareStep(${item.stepIndex})"
              class="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-[4px] bg-parchment/80 border border-charcoal/15 text-xs font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition"
              title="Повернутися до цього кроку"
            >
              <span class="text-burgundy font-bold">${item.stepIndex + 1}.</span>
              <span>${escapeHtml(item.optionTitle)}</span>
            </button>
          `).join('')
        : ''
    };
  }

  function buildInnerStepHtml(resolved) {
    const tree = window.CARE_FINDER_TREE;
    const catalogProducts = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

    if (!resolved.done) {
      const stepIdx = resolved.stepNumber - 1;
      const options = resolved.node.options || [];

      return `
        <div class="space-y-5">
          <h2 class="font-display text-2xl sm:text-3xl text-charcoal leading-snug">
            ${resolved.stepNumber}. ${escapeHtml(resolved.node.question)}
          </h2>

          <div class="grid grid-cols-1 ${options.length > 1 ? 'sm:grid-cols-2' : ''} gap-3">
            ${options.map(opt => `
              <button
                type="button"
                onclick="window.selectCareOption(${stepIdx}, '${escapeHtml(opt.id)}', this)"
                class="cf-option-card p-4 sm:p-5 rounded-[6px] border border-charcoal/15 bg-ivory/85 hover:border-burgundy text-left flex items-start justify-between gap-3"
              >
                <div class="space-y-1">
                  <p class="font-semibold text-charcoal text-sm sm:text-[15px] leading-snug">${escapeHtml(opt.title)}</p>
                  ${opt.subtitle ? `<p class="text-xs text-olive leading-relaxed">${escapeHtml(opt.subtitle)}</p>` : ''}
                </div>
                <span class="text-burgundy font-bold text-sm shrink-0 mt-0.5">→</span>
              </button>
            `).join('')}
          </div>

          ${stepIdx > 0 ? `
            <div class="pt-4 border-t border-charcoal/12 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onclick="window.goToCareStep(${stepIdx - 1})" class="min-h-[44px] px-4 py-2 rounded-[4px] border border-charcoal/25 text-xs sm:text-sm font-semibold text-charcoal hover:border-burgundy hover:text-burgundy transition">
                ← Назад
              </button>
              <button type="button" onclick="window.resetCareFinder()" class="min-h-[44px] px-2 text-xs text-olive underline underline-offset-4 hover:text-burgundy transition">
                Почати спочатку
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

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

    return `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-charcoal/12">
          <div class="space-y-1.5">
            <h2 class="font-display text-2xl sm:text-3xl text-charcoal">Рекомендована підбірка</h2>
            <p class="text-xs sm:text-sm text-olive leading-relaxed max-w-2xl">${escapeHtml(resolved.result.reason)}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="window.goToCareStep(${Math.max(0, resolved.trail.length - 1)})" class="min-h-[44px] px-4 py-2 rounded-[4px] border border-charcoal/20 bg-ivory text-xs font-semibold text-charcoal hover:border-burgundy transition">
              ← Назад
            </button>
            <button type="button" onclick="window.resetCareFinder()" class="min-h-[44px] px-4 py-2 rounded-[4px] bg-charcoal text-ivory text-xs font-semibold hover:bg-burgundy transition">
              Пройти заново
            </button>
          </div>
        </div>

        ${matchedProducts.length > 0 ? `
          <div class="grid ${gridCols} gap-5">
            ${matchedProducts.map(p => renderProductCard(p, 'grid')).join('')}
          </div>
        ` : `
          <div class="p-6 text-center space-y-2">
            <p class="font-display text-xl text-charcoal">Позиції з цієї підбірки оновлюються в каталозі</p>
            <p class="text-xs sm:text-sm text-olive">Зверніться до Єви — вона підкаже актуальну наявність за каталогом LR.</p>
          </div>
        `}

        ${resolved.result.requiresDisclaimer ? `
          <div class="p-4 sm:p-5 rounded-[6px] bg-parchment/90 border border-burgundy/30 text-xs text-charcoal leading-relaxed space-y-1">
            <p class="font-bold text-burgundy uppercase tracking-wider text-[11px]">Важливе застереження</p>
            <p>${escapeHtml(tree.supplementDisclaimer)}</p>
          </div>
        ` : ''}

        <div class="pt-5 border-t border-charcoal/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 class="font-display text-xl sm:text-2xl text-charcoal">Уточнити деталі з Євою</h3>
            <p class="text-xs sm:text-sm text-olive mt-0.5">Єва підкаже конкретні позиції, об’єми та актуальну наявність за каталогом LR.</p>
          </div>
          <button type="button" onclick="openConsultModal({ type: 'selection', context: '${escapeHtml(consultContext)}' })" class="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-[5px] bg-burgundy text-ivory text-xs sm:text-sm font-semibold hover:bg-burgundy-hover transition shrink-0">
            Обговорити з Євою
          </button>
        </div>
      </div>
    `;
  }

  function updateStepInPlace(direction) {
    const contentEl = document.getElementById('cf-content');
    const stepLabelEl = document.getElementById('cf-step-label');
    const barFillEl = document.getElementById('cf-progress-fill');
    const crumbsEl = document.getElementById('cf-breadcrumbs');

    if (!contentEl) {
      if (typeof renderApp === 'function') renderApp();
      return;
    }

    const resolved = resolveTreePath(cfState.answers);
    if (!resolved || (!resolved.done && !resolved.node)) {
      cfState.answers = [];
      saveCareFinderState();
      updateStepInPlace('back');
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = buildProgressHeaderHtml(resolved);

    const swapDom = () => {
      if (stepLabelEl) stepLabelEl.textContent = progress.stepLabel;
      if (barFillEl) barFillEl.style.width = `${progress.barWidth}%`;
      if (crumbsEl) {
        crumbsEl.innerHTML = progress.breadcrumbsHtml;
        crumbsEl.classList.toggle('hidden', !progress.breadcrumbsHtml);
      }
      contentEl.innerHTML = buildInnerStepHtml(resolved);
      contentEl.classList.remove('cf-out-forward', 'cf-out-back', 'cf-in-forward', 'cf-in-back');
      if (!prefersReduced) {
        void contentEl.offsetWidth;
        contentEl.classList.add(direction === 'back' ? 'cf-in-back' : 'cf-in-forward');
      }
      if (typeof initScrollMotion === 'function') initScrollMotion();
    };

    if (prefersReduced) {
      swapDom();
      return;
    }

    cfState.isTransitioning = true;
    contentEl.classList.remove('cf-in-forward', 'cf-in-back');
    contentEl.classList.add(direction === 'back' ? 'cf-out-back' : 'cf-out-forward');

    setTimeout(() => {
      swapDom();
      cfState.isTransitioning = false;
    }, 200);
  }

  function selectCareOption(stepIndex, optionId, btnEl) {
    if (cfState.isTransitioning) return;
    if (btnEl) btnEl.classList.add('cf-selected');

    const nextAnswers = cfState.answers.slice(0, stepIndex);
    nextAnswers[stepIndex] = optionId;

    setTimeout(() => {
      cfState.answers = nextAnswers;
      saveCareFinderState();
      updateStepInPlace('forward');
    }, 110);
  }

  function goToCareStep(targetStepIndex) {
    if (cfState.isTransitioning) return;
    if (targetStepIndex < 0 || targetStepIndex > cfState.answers.length) return;
    cfState.answers = cfState.answers.slice(0, targetStepIndex);
    saveCareFinderState();
    updateStepInPlace('back');
  }

  function resetCareFinder() {
    if (cfState.isTransitioning) return;
    cfState.answers = [];
    saveCareFinderState();
    updateStepInPlace('back');
  }

  function renderCareFinderPage() {
    const tree = window.CARE_FINDER_TREE;
    if (!tree) {
      return `<div class="page-view bg-paper-ivory min-h-[70vh] flex items-center justify-center p-8 text-sm text-olive">Дані підбору не завантажені.</div>`;
    }

    let resolved = resolveTreePath(cfState.answers);
    if (!resolved || (!resolved.done && !resolved.node)) {
      cfState.answers = [];
      saveCareFinderState();
      resolved = resolveTreePath([]);
    }

    const progress = buildProgressHeaderHtml(resolved);

    return `
      <div class="page-view section-photo-bg scrim-sage min-h-[85vh]" ${bgPhotoStyle('careFinderPage')}>
        <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-16 space-y-6">
          <div class="text-center max-w-2xl mx-auto space-y-2 text-ivory">
            <h1 class="font-display text-3xl sm:text-5xl text-ivory leading-tight">Підбір продукції LR</h1>
            <p class="text-xs sm:text-sm text-ivory/85">
              4 кроки — наступне питання залежить від вашої попередньої відповіді. Має рекомендаційний характер.
            </p>
          </div>

          <div class="surface-card-ivory rounded-md p-5 sm:p-9 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span id="cf-step-label" class="font-bold uppercase tracking-[0.12em] text-burgundy">${progress.stepLabel}</span>
                <span class="text-olive">4 кроки</span>
              </div>
              <div class="w-full h-1 bg-charcoal/12 overflow-hidden rounded-full">
                <div id="cf-progress-fill" class="cf-progress-fill h-full bg-burgundy" style="width: ${progress.barWidth}%"></div>
              </div>
              <div id="cf-breadcrumbs" class="flex flex-wrap gap-1.5 pt-1 ${progress.breadcrumbsHtml ? '' : 'hidden'}">
                ${progress.breadcrumbsHtml}
              </div>
            </div>

            <div id="cf-content" class="cf-content-wrap">
              ${buildInnerStepHtml(resolved)}
            </div>
          </div>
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
