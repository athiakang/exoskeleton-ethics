(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const progress = $('[data-progress]');
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const closeMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('.sr-only').textContent = 'Open navigation';
  };
  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.querySelector('.sr-only').textContent = isOpen ? 'Open navigation' : 'Close navigation';
    mobileMenu.hidden = isOpen;
  });
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));

  const currentSection = $('[data-current-section]');
  const sections = $$('[data-section]');
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) currentSection.textContent = visible.target.dataset.section.toUpperCase();
  }, { rootMargin: '-22% 0px -65% 0px', threshold: [0, .15, .5] });
  sections.forEach(section => sectionObserver.observe(section));
  const lensData = [
    { id: 'worker', description: 'For people who may wear, work alongside, or be affected by an exoskeleton at work.', links: [{ href: '#technology', label: 'Understand the technology' }, { href: '#dilemmas', label: 'Explore the dilemmas' }, { href: '#access', label: 'Trace responsibility' }] },
    { id: 'patient', description: 'For people considering rehabilitation technology and the clinicians supporting informed choices.', links: [{ href: '#technology', label: 'Understand the technology' }, { href: '#applications', label: 'See the applications' }, { href: '#future', label: 'Review responsible-use principles' }] },
    { id: 'designer', description: 'For people shaping products, workplaces, procurement, or implementation conditions.', links: [{ href: '#applications', label: 'See the applications' }, { href: '#evidence', label: 'Check the evidence' }, { href: '#access', label: 'Trace responsibility' }] },
    { id: 'researcher', description: 'For people comparing evidence, setting policy, or deciding what responsible adoption requires.', links: [{ href: '#evidence', label: 'Check the evidence' }, { href: '#dilemmas', label: 'Explore the dilemmas' }, { href: '#future', label: 'Review responsible-use principles' }] }
  ];
  const lensPanel = $('[data-lens-panel]');
  $$('[data-lens]').forEach(button => button.addEventListener('click', () => {
    const lens = lensData.find(item => item.id === button.dataset.lens);
    if (!lens || !lensPanel) return;
    $$('[data-lens]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    lensPanel.innerHTML = `<p class="lens-description">${lens.description}</p><ul class="lens-links">${lens.links.map(link => `<li><a class="lens-link" href="${link.href}">${link.label} <span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
  }));


  const narrativeSections = [
    { id: 'technology', label: '01 / The technology' },
    { id: 'applications', label: '02 / Applications' },
    { id: 'evidence', label: '03 / The evidence' },
    { id: 'dilemmas', label: '04 / Ethical dilemmas' },
    { id: 'scenario', label: '05 / Scenario' },
    { id: 'access', label: '06 / Access & responsibility' },
    { id: 'future', label: '07 / The future' },
  ];
  narrativeSections.forEach((section, index) => {
    const current = document.getElementById(section.id);
    if (!current) return;
    const previous = narrativeSections[index - 1];
    const next = narrativeSections[index + 1];
    const footer = document.createElement('nav');
    footer.className = 'section-footer-nav';
    footer.setAttribute('aria-label', `${section.label} navigation`);
    footer.innerHTML = `<a href="#${previous?.id || 'directory'}">← ${previous?.label || 'Project directory'}</a><a href="#directory">Project directory</a><a href="#${next?.id || 'home'}">${next?.label || 'Back to top'} →</a>`;
    current.append(footer);
  });

  $$('.component-toggle').forEach(button => {
    const detail = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      detail.hidden = open;
      button.querySelector('.component-plus').textContent = open ? '+' : '−';
    });
  });

  $$('.accordion-item button').forEach((button, index) => {
    const item = button.closest('.accordion-item');
    const panel = item.querySelector('.accordion-panel');
    const panelId = `dilemma-panel-${index + 1}`;
    panel.id = panelId;
    button.setAttribute('aria-controls', panelId);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      button.querySelector('.accordion-plus').textContent = open ? '+' : '−';
    });
  });
  $$('.principle button').forEach((button, index) => {
    const item = button.closest('.principle');
    const content = item.querySelector('div');
    const contentId = `principle-detail-${index + 1}`;
    content.id = contentId;
    button.setAttribute('aria-controls', contentId);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      content.hidden = open;
      button.querySelector('.principle-plus').textContent = open ? '+' : '−';
    });
  });

  const scenario = $('[data-scenario]');
  if (scenario) {
    const questions = [
      { topic: 'VOLUNTARY USE', title: 'The pilot is optional. What should the employer do first?', body: 'A warehouse offers the exoskeleton to workers who want to try it. Managers want enough data to decide whether to expand the program.', answers: ['Invite volunteers and protect refusal', 'Make trial use expected for new hires', 'Pause until a worker committee reviews the plan'], reflections: ['Choice only matters if saying no has no hidden cost.', 'An “optional” pilot can still create pressure through evaluation and scheduling.', 'Participation can slow a rollout while making its conditions more trustworthy.'] },
      { topic: 'INCREASED TARGETS', title: 'The data shows less muscle activation. Should the target change?', body: 'After a month, some tasks feel easier with assistance. Operations asks whether the shift target should increase by 15%.', answers: ['Keep the target unchanged', 'Increase it for people wearing the device', 'Run a separate workload and fatigue review first'], reflections: ['Separating relief from output protects the benefit from becoming a quota.', 'The device’s presence does not prove that faster work is safe.', 'A review can surface effects that a single activation measure misses.'] },
      { topic: 'MANDATORY ADOPTION', title: 'A new policy requires the device for a high-lift task. What is missing?', body: 'Leaders say mandatory use is a safety measure. A worker reports discomfort and asks to use another control instead.', answers: ['A genuine alternative and a stop rule', 'A tighter fit check, then continue the policy', 'A personal waiver signed by the worker'], reflections: ['A safe system needs a real alternative, not just a signature.', 'Fit matters, but it does not resolve the question of who gets to stop.', 'A waiver can shift risk to the person with the least control over design and policy.'] }
    ];
    let step = 0;
    let selected = [];
    const panel = $('[data-scenario-panel]', scenario);
    const label = $('[data-scenario-label]', scenario);
    const topic = $('[data-scenario-topic]', scenario);
    const bar = $('[data-scenario-progress]', scenario);
    const back = $('[data-scenario-back]', scenario);
    const next = $('[data-scenario-next]', scenario);
    const reset = $('[data-scenario-reset]', scenario);

    const render = () => {
      const isComplete = step >= questions.length;
      if (isComplete) {
        label.textContent = 'REFLECTION';
        topic.textContent = 'THREE DECISION MOMENTS';
        bar.style.width = '100%';
        const reflectionRows = selected.map((answer, index) => `<div class="reflection-decision"><strong>${index + 1}. ${questions[index].title}</strong><span>${questions[index].answers[answer]}</span></div>`).join('');
        panel.innerHTML = `<h3>What changed between your first answer and your last?</h3><p>The choices moved from individual consent to shared systems. Voluntary use, increased targets, and mandatory adoption are connected by who can set the conditions.</p><div class="reflection"><div class="reflection-label">YOUR PATH</div><div class="reflection-list">${reflectionRows}</div></div><div class="reflection-actions" aria-label="Reflection actions"><button class="button button-quiet" type="button" data-reflection-copy>Copy reflection</button><button class="button button-quiet" type="button" data-reflection-print>Print reflection</button></div><p class="reflection-status" data-reflection-status role="status" aria-live="polite"></p>`;
        const reflectionStatus = $('[data-reflection-status]', panel);
        $('[data-reflection-copy]', panel).addEventListener('click', async () => {
          const summary = [document.title, '', ...selected.map((answer, index) => `${index + 1}. ${questions[index].title}\nAnswer: ${questions[index].answers[answer]}`)].join('\n');
          if (!navigator.clipboard?.writeText) {
            reflectionStatus.textContent = 'Clipboard access is unavailable here. Use Print reflection instead.';
            return;
          }
          try {
            await navigator.clipboard.writeText(summary);
            reflectionStatus.textContent = 'Reflection copied to the clipboard.';
          } catch {
            reflectionStatus.textContent = 'Clipboard access was not granted. Use Print reflection instead.';
          }
        });
        $('[data-reflection-print]', panel).addEventListener('click', () => window.print());
        back.disabled = false;
        next.hidden = true;
        reset.hidden = false;
        return;
      }
      const item = questions[step];
      label.textContent = `QUESTION ${step + 1} OF ${questions.length}`;
      topic.textContent = item.topic;
      bar.style.width = `${((step + 1) / questions.length) * 100}%`;
      const chosen = selected[step];
      panel.innerHTML = `<h3>${item.title}</h3><p>${item.body}</p><div class="answer-grid">${item.answers.map((answer, index) => `<button class="answer-button ${chosen === index ? 'selected' : ''}" type="button" data-answer="${index}" aria-pressed="${chosen === index}"><strong>${String.fromCharCode(65 + index)}</strong><span>${answer}</span></button>`).join('')}</div>${chosen !== undefined ? `<div class="reflection"><div class="reflection-label">PAUSE / REFLECTION</div><p>${item.reflections[chosen]}</p></div>` : ''}`;
      $$('.answer-button', panel).forEach(button => button.addEventListener('click', () => {
        selected[step] = Number(button.dataset.answer);
        render();
        $('[data-answer].selected', panel)?.focus();
      }));
      back.disabled = step === 0;
      next.disabled = chosen === undefined;
      next.textContent = step === questions.length - 1 ? 'See reflection →' : 'Next question →';
      next.hidden = false;
      reset.hidden = true;
    };
    back.addEventListener('click', () => { if (step > 0) { step -= 1; render(); } });
    next.addEventListener('click', () => { if (selected[step] !== undefined) { step += 1; render(); } });
    reset.addEventListener('click', () => { step = 0; selected = []; render(); });
    render();
  }
})();
