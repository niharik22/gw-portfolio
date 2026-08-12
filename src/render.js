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

const renderTags = (items, label) =>
  `<ul class="tag-list" aria-label="${escapeHtml(label)}">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;

const renderContactLink = (contact, compact = false) => {
  const className = compact
    ? "contact-link contact-link--compact"
    : `button button--${contact.appearance}`;
  const label = compact ? contact.shortLabel : contact.label;
  const icon = contact.channel === "email" ? mailIcon : arrowIcon;

  return `<a class="${className}" href="${escapeHtml(contact.href)}"${
    contact.external ? ' target="_blank" rel="noreferrer"' : ""
  }>${escapeHtml(label)}${icon}</a>`;
};

const renderCaseStudy = (study, labels) => `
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
          <p class="micro-label">${escapeHtml(labels.context)}</p>
          <p>${escapeHtml(study.context)}</p>
        </div>
        <div class="narrative-block">
          <p class="micro-label">${escapeHtml(labels.leadershipContribution)}</p>
          <p>${escapeHtml(study.contribution)}</p>
        </div>
        <div class="narrative-block narrative-block--wide">
          <p class="micro-label">${escapeHtml(labels.engineeringApproach)}</p>
          <p>${escapeHtml(study.approach)}</p>
        </div>
      </div>
      <div class="evidence-panel">
        <p class="micro-label">${escapeHtml(labels.selectedEvidence)}</p>
        <ul>${study.evidence
          .map((evidence) => `<li>${escapeHtml(evidence)}</li>`)
          .join("")}</ul>
      </div>
      ${renderTags(study.capabilities, labels.capabilities)}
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

const renderFocusArea = (area, labels) => `
  <article class="focus-card reveal" data-reveal>
    <span class="focus-card__number">${escapeHtml(area.number)}</span>
    <h3>${escapeHtml(area.title)}</h3>
    <p>${escapeHtml(area.description)}</p>
    ${renderTags(area.capabilities, labels.capabilities)}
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

const renderSectionHeading = (section, split = false) => {
  const heading = `<h2 id="${escapeHtml(section.id)}-heading">${escapeHtml(
    section.heading[0],
  )}<br /><span>${escapeHtml(section.heading[1])}</span></h2>`;

  if (split) {
    return `<div class="section-heading section-heading--split reveal" data-reveal>
      <div>
        <p class="section-kicker">${escapeHtml(section.kicker)}</p>
        ${heading}
      </div>
      <p>${escapeHtml(section.description)}</p>
    </div>`;
  }

  return `<div class="section-heading reveal" data-reveal>
    <p class="section-kicker">${escapeHtml(section.kicker)}</p>
    ${heading}
    <p>${escapeHtml(section.description)}</p>
  </div>`;
};

const renderHeroSection = (section, portfolio) => {
  const { identity } = portfolio;

  return `<section class="hero section-shell" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    <div class="hero__ambient hero__ambient--one" aria-hidden="true"></div>
    <div class="hero__ambient hero__ambient--two" aria-hidden="true"></div>
    <div class="hero__copy">
      <p class="eyebrow"><span></span>${escapeHtml(identity.eyebrow)}</p>
      <h1 id="${escapeHtml(section.id)}-heading">${escapeHtml(identity.role)}</h1>
      <p class="hero__introduction">${escapeHtml(identity.introduction)}</p>
      <div class="credential-badge">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
          <path d="M12 2.5 15 5l3.9.1.9 3.8 2.7 2.9-1.6 3.6.8 3.8-3.5 1.7L12 22l-3.5-2.1L5 18.2l.8-3.8-1.6-3.6 2.7-2.9.9-3.8L12 5Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.3" />
          <path d="m8.8 12 2 2 4.4-4.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
        </svg>
        <span>${escapeHtml(identity.credential)}</span>
      </div>
      <div class="hero__actions">${portfolio.contacts.map((contact) => renderContactLink(contact)).join("")}</div>
      <div class="hero__meta">
        <span>${escapeHtml(portfolio.labels.basedIn)} ${escapeHtml(identity.location)}</span>
        <span aria-hidden="true"></span>
        <span>${escapeHtml(identity.expertiseLine)}</span>
      </div>
    </div>
    <div class="hero__portrait" aria-label="${escapeHtml(portfolio.labels.professionalPortrait)}">
      <div class="portrait-frame">
        <div class="portrait-frame__grid" aria-hidden="true"></div>
        <div class="portrait-frame__orbit portrait-frame__orbit--one" aria-hidden="true"></div>
        <div class="portrait-frame__orbit portrait-frame__orbit--two" aria-hidden="true"></div>
        <img src="${escapeHtml(identity.headshot.src)}" alt="${escapeHtml(identity.headshot.alt)}" width="853" height="1280" fetchpriority="high" />
        <div class="portrait-frame__label">
          <span>${escapeHtml(identity.portraitLabel.eyebrow)}</span>
          <strong>${escapeHtml(identity.portraitLabel.value)}</strong>
        </div>
      </div>
    </div>
    <a class="scroll-cue" href="#${escapeHtml(section.scrollTarget)}">
      <span>${escapeHtml(section.scrollLabel)}</span>
      <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20"><path d="M10 3v13m0 0 5-5m-5 5-5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" /></svg>
    </a>
  </section>`;
};

const renderWorkSection = (section, portfolio) => `
  <section class="section section-shell" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    ${renderSectionHeading(section)}
    <div class="case-study-list">${portfolio.caseStudies.map((study) => renderCaseStudy(study, portfolio.labels)).join("")}</div>
  </section>`;

const renderAcceleratorsSection = (section, portfolio) => `
  <section class="section section--tinted" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    <div class="section-shell">
      ${renderSectionHeading(section, true)}
      <div class="accelerator-grid">${portfolio.accelerators.map(renderAccelerator).join("")}</div>
      <p class="pilot-note reveal" data-reveal><span aria-hidden="true">✦</span>${escapeHtml(section.note)}</p>
    </div>
  </section>`;

const renderFocusSection = (section, portfolio) => `
  <section class="section section-shell" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    ${renderSectionHeading(section)}
    <div class="focus-grid">${portfolio.focusAreas.map((area) => renderFocusArea(area, portfolio.labels)).join("")}</div>
  </section>`;

const renderCareerSection = (section, portfolio) => `
  <section class="section section--tinted" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    <div class="section-shell">
      ${renderSectionHeading(section, true)}
      <div class="career-layout">
        <ol class="career-list" aria-label="${escapeHtml(portfolio.labels.careerHistory)}">${portfolio.career.map(renderCareerItem).join("")}</ol>
        <aside class="credentials-panel reveal" data-reveal aria-labelledby="credentials-heading">
          <p class="micro-label" id="credentials-heading">${escapeHtml(section.credentialsLabel)}</p>
          <ul>${portfolio.credentials.map(renderCredential).join("")}</ul>
        </aside>
      </div>
    </div>
  </section>`;

const renderContactSection = (section, portfolio) => `
  <section class="contact-section section-shell" id="${escapeHtml(section.id)}" aria-labelledby="${escapeHtml(section.id)}-heading">
    <div class="contact-section__ambient" aria-hidden="true"></div>
    <p class="section-kicker reveal" data-reveal>${escapeHtml(section.kicker)}</p>
    <h2 id="${escapeHtml(section.id)}-heading" class="reveal" data-reveal>${escapeHtml(section.heading[0])}<br /><span>${escapeHtml(section.heading[1])}</span></h2>
    <p class="contact-section__copy reveal" data-reveal>${escapeHtml(section.description)}</p>
    <div class="contact-section__actions reveal" data-reveal>${portfolio.contacts.map((contact) => renderContactLink(contact, true)).join("")}</div>
  </section>`;

const sectionRenderers = {
  hero: renderHeroSection,
  work: renderWorkSection,
  accelerators: renderAcceleratorsSection,
  focus: renderFocusSection,
  career: renderCareerSection,
  contact: renderContactSection,
};

export function renderPortfolioPage(portfolio) {
  const { identity } = portfolio;
  const homeSection = portfolio.sections.find(({ key }) => key === "hero");
  const navigationSections = portfolio.sections.filter(({ navigation }) => navigation);

  return `
    <a class="skip-link" href="#main-content">${escapeHtml(portfolio.labels.skipToContent)}</a>
    <header class="site-header" data-header>
      <div class="site-header__inner">
        <a class="wordmark" href="#${escapeHtml(homeSection.id)}" aria-label="${escapeHtml(identity.name)} — ${escapeHtml(portfolio.labels.home)}">
          <span>${escapeHtml(identity.initials)}</span><span>${escapeHtml(identity.name)}</span>
        </a>
        <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-navigation" data-menu-button>
          <span class="sr-only">${escapeHtml(portfolio.labels.toggleNavigation)}</span><span></span><span></span>
        </button>
        <nav class="site-nav" id="site-navigation" aria-label="${escapeHtml(portfolio.labels.primaryNavigation)}" data-navigation>
          ${navigationSections
            .map(
              (section) => `<a class="${section.navigation.appearance === "contact" ? "site-nav__contact" : ""}" href="#${escapeHtml(section.id)}">${escapeHtml(section.navigation.label)}</a>`,
            )
            .join("")}
        </nav>
      </div>
    </header>
    <main id="main-content">${portfolio.sections
      .map((section) => sectionRenderers[section.key](section, portfolio))
      .join("")}</main>
    <footer class="site-footer">
      <div class="section-shell site-footer__inner">
        <a class="wordmark" href="#${escapeHtml(homeSection.id)}" aria-label="${escapeHtml(portfolio.labels.backToTop)}"><span>${escapeHtml(identity.initials)}</span><span>${escapeHtml(identity.name)}</span></a>
        <p>${escapeHtml(portfolio.footer.description)}</p>
        <a href="#${escapeHtml(homeSection.id)}">${escapeHtml(portfolio.footer.backToTop)} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>`;
}
