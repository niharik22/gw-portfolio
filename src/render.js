const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const arrowIcon = `
  <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
  </svg>`;

const mailIcon = `
  <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
    <rect x="2.5" y="4" width="15" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" />
    <path d="m4 6 6 5 6-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
  </svg>`;

const renderTags = (items) =>
  `<ul class="tag-list" aria-label="Capabilities">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;

const renderContactLink = (contact, compact = false) => {
  const external = contact.href.startsWith("http");
  const className = compact
    ? "contact-link contact-link--compact"
    : `button button--${contact.kind}`;
  const label = compact ? contact.shortLabel : contact.label;
  const icon = contact.href.startsWith("mailto:") ? mailIcon : arrowIcon;

  return `<a class="${className}" href="${escapeHtml(contact.href)}"${
    external ? ' target="_blank" rel="noreferrer"' : ""
  }>${escapeHtml(label)}${icon}</a>`;
};

const renderCaseStudy = (study) => `
  <article class="case-study reveal" data-reveal>
    <div class="case-study__rail" aria-hidden="true">
      <span>${escapeHtml(study.number)}</span>
      <span class="case-study__line"></span>
    </div>
    <div class="case-study__content">
      <div class="case-study__header">
        <div>
          <p class="status-label"><span></span>${escapeHtml(study.status)}</p>
          <h3>${escapeHtml(study.title)}</h3>
        </div>
        <p class="case-study__summary">${escapeHtml(study.summary)}</p>
      </div>
      <div class="case-study__body">
        <div class="narrative-block">
          <p class="micro-label">Context</p>
          <p>${escapeHtml(study.context)}</p>
        </div>
        <div class="narrative-block">
          <p class="micro-label">Leadership contribution</p>
          <p>${escapeHtml(study.contribution)}</p>
        </div>
        <div class="narrative-block narrative-block--wide">
          <p class="micro-label">Engineering approach</p>
          <p>${escapeHtml(study.approach)}</p>
        </div>
      </div>
      <div class="evidence-panel">
        <p class="micro-label">Selected evidence</p>
        <ul>${study.evidence
          .map((evidence) => `<li>${escapeHtml(evidence)}</li>`)
          .join("")}</ul>
      </div>
      ${renderTags(study.capabilities)}
    </div>
  </article>`;

const renderAccelerator = (accelerator) => `
  <article class="accelerator-card reveal" data-reveal>
    <div class="accelerator-card__topline">
      <span class="accelerator-card__number">${escapeHtml(accelerator.number)}</span>
      <span class="pilot-badge"><span></span>${escapeHtml(accelerator.status)}</span>
    </div>
    <h3>${escapeHtml(accelerator.title)}</h3>
    <p class="accelerator-card__role">${escapeHtml(accelerator.role)}</p>
    <p class="accelerator-card__description">${escapeHtml(accelerator.description)}</p>
    <ul class="principle-list">${accelerator.principles
      .map(
        (principle) => `
          <li>
            <svg aria-hidden="true" viewBox="0 0 18 18" width="18" height="18">
              <path d="m4 9 3.2 3.2L14 5.7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
            </svg>
            ${escapeHtml(principle)}
          </li>`,
      )
      .join("")}</ul>
  </article>`;

const renderFocusArea = (area) => `
  <article class="focus-card reveal" data-reveal>
    <span class="focus-card__number">${escapeHtml(area.number)}</span>
    <h3>${escapeHtml(area.title)}</h3>
    <p>${escapeHtml(area.description)}</p>
    ${renderTags(area.capabilities)}
  </article>`;

const renderCareerItem = (item) => `
  <li class="career-item reveal" data-reveal>
    <div class="career-item__marker${item.current ? " is-current" : ""}" aria-hidden="true"></div>
    <div class="career-item__period">${escapeHtml(item.period)}</div>
    <div class="career-item__detail">
      <h3>${escapeHtml(item.company)}</h3>
      <p class="career-item__role">${escapeHtml(item.role)}</p>
      <p>${escapeHtml(item.description)}</p>
    </div>
  </li>`;

const renderCredential = (credential) => `
  <li class="credential${credential.featured ? " credential--featured" : ""}">
    <span class="credential__mark" aria-hidden="true">${
      credential.featured ? "ACE" : escapeHtml(credential.issuer.slice(0, 2).toUpperCase())
    }</span>
    <span>
      <strong>${escapeHtml(credential.name)}</strong>
      <small>${escapeHtml(credential.issuer)}</small>
    </span>
  </li>`;

export function renderPortfolioPage(portfolio) {
  const { identity } = portfolio;

  return `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="site-header" data-header>
      <div class="site-header__inner">
        <a class="wordmark" href="#home" aria-label="${escapeHtml(identity.name)} — Home">
          <span>${escapeHtml(identity.initials)}</span>
          <span>${escapeHtml(identity.name)}</span>
        </a>
        <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-navigation" data-menu-button>
          <span class="sr-only">Toggle navigation</span>
          <span></span><span></span>
        </button>
        <nav class="site-nav" id="site-navigation" aria-label="Primary navigation" data-navigation>
          ${portfolio.navigation
            .map(
              (item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`,
            )
            .join("")}
          <a class="site-nav__contact" href="#contact">Let’s talk</a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <section class="hero section-shell" id="home" aria-labelledby="hero-heading">
        <div class="hero__ambient hero__ambient--one" aria-hidden="true"></div>
        <div class="hero__ambient hero__ambient--two" aria-hidden="true"></div>
        <div class="hero__copy">
          <p class="eyebrow"><span></span>${escapeHtml(identity.eyebrow)}</p>
          <h1 id="hero-heading">${escapeHtml(identity.role)}</h1>
          <p class="hero__introduction">${escapeHtml(identity.introduction)}</p>
          <div class="credential-badge">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
              <path d="M12 2.5 15 5l3.9.1.9 3.8 2.7 2.9-1.6 3.6.8 3.8-3.5 1.7L12 22l-3.5-2.1L5 18.2l.8-3.8-1.6-3.6 2.7-2.9.9-3.8L12 5Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.3" />
              <path d="m8.8 12 2 2 4.4-4.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
            </svg>
            <span>${escapeHtml(identity.credential)}</span>
          </div>
          <div class="hero__actions">
            ${portfolio.contacts.map((contact) => renderContactLink(contact)).join("")}
          </div>
          <div class="hero__meta">
            <span>Based in ${escapeHtml(identity.location)}</span>
            <span aria-hidden="true"></span>
            <span>Architecture · Delivery · Mentoring</span>
          </div>
        </div>
        <div class="hero__portrait" aria-label="Professional portrait">
          <div class="portrait-frame">
            <div class="portrait-frame__grid" aria-hidden="true"></div>
            <div class="portrait-frame__orbit portrait-frame__orbit--one" aria-hidden="true"></div>
            <div class="portrait-frame__orbit portrait-frame__orbit--two" aria-hidden="true"></div>
            <img src="${escapeHtml(identity.headshot.src)}" alt="${escapeHtml(identity.headshot.alt)}" width="803" height="1262" fetchpriority="high" />
            <div class="portrait-frame__label">
              <span>Technical lead</span>
              <strong>Insurance platforms</strong>
            </div>
          </div>
        </div>
        <a class="scroll-cue" href="#work">
          <span>Selected work</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20"><path d="M10 3v13m0 0 5-5m-5 5-5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" /></svg>
        </a>
      </section>

      <section class="section section-shell" id="work" aria-labelledby="work-heading">
        <div class="section-heading reveal" data-reveal>
          <p class="section-kicker">Selected work</p>
          <h2 id="work-heading">Engineering leadership,<br /><span>made tangible.</span></h2>
          <p>Three capability-led narratives showing how I modernize platforms, strengthen reliability, and make delivery knowledge reusable.</p>
        </div>
        <div class="case-study-list">
          ${portfolio.caseStudies.map(renderCaseStudy).join("")}
        </div>
      </section>

      <section class="section section--tinted" id="accelerators" aria-labelledby="accelerators-heading">
        <div class="section-shell">
          <div class="section-heading section-heading--split reveal" data-reveal>
            <div>
              <p class="section-kicker">AI Delivery Accelerators</p>
              <h2 id="accelerators-heading">Better context.<br /><span>Stronger engineering judgment.</span></h2>
            </div>
            <p>Concepts I own and shape within EY’s delivery-excellence pilot. Each keeps engineers in control and grounds assistance in approved project knowledge.</p>
          </div>
          <div class="accelerator-grid">
            ${portfolio.accelerators.map(renderAccelerator).join("")}
          </div>
          <p class="pilot-note reveal" data-reveal>
            <span aria-hidden="true">✦</span>
            These initiatives are presented as design and pilot work—not delivered client systems.
          </p>
        </div>
      </section>

      <section class="section section-shell" id="focus" aria-labelledby="focus-heading">
        <div class="section-heading reveal" data-reveal>
          <p class="section-kicker">Technical focus</p>
          <h2 id="focus-heading">Depth where insurance<br /><span>platforms connect.</span></h2>
          <p>A focused capability set spanning core Guidewire engineering, dependable integration, and governed AI assistance.</p>
        </div>
        <div class="focus-grid">
          ${portfolio.focusAreas.map(renderFocusArea).join("")}
        </div>
      </section>

      <section class="section section--tinted" id="career" aria-labelledby="career-heading">
        <div class="section-shell">
          <div class="section-heading section-heading--split reveal" data-reveal>
            <div>
              <p class="section-kicker">Career & credentials</p>
              <h2 id="career-heading">A career built around<br /><span>complex systems.</span></h2>
            </div>
            <p>Progressive Guidewire delivery experience, reinforced by current cloud-integration certification and a broader backend foundation.</p>
          </div>
          <div class="career-layout">
            <ol class="career-list" aria-label="Career history">
              ${portfolio.career.map(renderCareerItem).join("")}
            </ol>
            <aside class="credentials-panel reveal" data-reveal aria-labelledby="credentials-heading">
              <p class="micro-label" id="credentials-heading">Selected credentials</p>
              <ul>${portfolio.credentials.map(renderCredential).join("")}</ul>
            </aside>
          </div>
        </div>
      </section>

      <section class="contact-section section-shell" id="contact" aria-labelledby="contact-heading">
        <div class="contact-section__ambient" aria-hidden="true"></div>
        <p class="section-kicker reveal" data-reveal>Start a conversation</p>
        <h2 id="contact-heading" class="reveal" data-reveal>Building dependable insurance<br /><span>platforms takes good dialogue.</span></h2>
        <p class="contact-section__copy reveal" data-reveal>If you’re hiring for Guidewire integration leadership, platform modernization, or applied AI in engineering delivery, I’d be glad to compare notes.</p>
        <div class="contact-section__actions reveal" data-reveal>
          ${portfolio.contacts.map((contact) => renderContactLink(contact, true)).join("")}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="section-shell site-footer__inner">
        <a class="wordmark" href="#home" aria-label="Back to the top"><span>${escapeHtml(identity.initials)}</span><span>${escapeHtml(identity.name)}</span></a>
        <p>Guidewire integration leadership · Texas</p>
        <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>`;
}
