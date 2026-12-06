(function () {
  const pageKey = document.body.dataset.page || "home";
  const personKey = document.body.dataset.person || "";
  const fellowKey = f => { const match = Object.entries(INVESTIGATOR_PROFILES).find(([k,p]) => (f.orcid && p.orcid === f.orcid) || p.displayName === f.name || p.name === f.name); return match ? match[0] : slug(f.name); };
  function profileHref(key) { return `profile-${key}.html`; }
  function profileRecord(key) { const investigator = teamDirectory().find(p=>p.key===key); const fellow = (SITE_DATA.fellowDirectory||[]).find(f=>f.approved===true && fellowKey(f)===key); return {investigator,fellow}; }
  const storageKey = "hacc-language";
  const programPageMap = { keaap: "keaap", zamdapp: "zamdapp", amtrip: "amtrip", trmtrip: "trmtrip" };
  const projectPageMap = Object.fromEntries(SITE_DATA.projects.map((project) => [`project-${project.id}`, project.id]));
  let lang = getStoredLanguage();

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
  const slug = (value) => String(value).toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-|-$/g, "");

  function getStoredLanguage() {
    try {
      const stored = localStorage.getItem(storageKey);
      return SITE_I18N[stored] ? stored : "en";
    } catch {
      return "en";
    }
  }

  function saveLanguage(next) {
    try { localStorage.setItem(storageKey, next); } catch {}
  }

  function i18n() {
    return SITE_I18N[lang];
  }

  function label(key) {
    return i18n().labels[key] || key;
  }

  function pageCopy(key = pageKey) {
    return i18n().pages[key] || i18n().pages.home;
  }

  function topLevelPrograms() {
    return SITE_DATA.programs.filter((program) => SITE_DATA.parentProgramIds.includes(program.id));
  }

  function zamdappSubPrograms() {
    return SITE_DATA.programs.filter((program) => SITE_DATA.zamdappSubProgramIds.includes(program.id));
  }

  function setLanguage(nextLang) {
    if (!SITE_I18N[nextLang]) return;
    lang = nextLang;
    saveLanguage(nextLang);
    render();
  }

  function render() {
    document.documentElement.lang = lang === "sw" ? "sw" : "en";
    $(".skip-link").textContent = label("skip");
    document.title = titleForPage();
    renderHeader();
    renderMain();
    renderFooter();
    // A nested page uses a base URL for assets; fragment-only links must still target the current page.
    if (document.querySelector("base")) {
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.href = location.href.split("#")[0] + link.getAttribute("href");
      });
    }
  }

  function titleForPage() {
    const copy = i18n();
    if (pageKey === "profile") { const {investigator:p,fellow:f}=profileRecord(personKey); return `${p?.displayName || p?.name || f?.name || "Researcher"} | ${copy.siteTitle}`; }
    const active = copy.nav.find((item) => item[2] === pageKey);
    if (active && pageKey !== "home") return `${active[0]} | ${copy.siteTitle}`;
    if (programPageMap[pageKey]) {
      const program = SITE_DATA.programs.find((item) => item.id === programPageMap[pageKey]);
      return `${program.name} | ${copy.siteTitle}`;
    }
    if (projectPageMap[pageKey]) {
      const project = SITE_DATA.projects.find((item) => item.id === projectPageMap[pageKey]);
      return `${project.title} | ${copy.siteTitle}`;
    }
    const page = copy.pages[pageKey];
    if (page && pageKey !== "home") return `${page.title} | ${copy.siteTitle}`;
    return copy.siteTitle;
  }

  function renderHeader() {
    const copy = i18n();
    const sw = lang === "sw";
    const links = Object.fromEntries(copy.nav.map(([text, href, key]) => [key, [text, href, key]]));
    const extra = (text, href, key) => [text, href, key];
    const groups = [
      [sw ? "Kuhusu" : "About", [links.about, links.organization, links.sites]],
      [sw ? "Utafiti" : "Research", [links.projects, links.facilities, extra(sw ? "Patholojia" : "Pathology", "pathology.html", "pathology"), extra(sw ? "Data na Biostatistiki" : "Data & Biostatistics", "data-core.html", "data-core")]],
      [sw ? "Programu" : "Programs", [links.programs, ...SITE_DATA.programs.map(p => extra(p.name, p.page, p.id))]],
      [sw ? "Watu" : "People", [extra(sw ? "Timu" : "Team", "team.html", "team"), links.training, extra(sw ? "Watafiti na wahitimu" : "Fellows and Alumni", "training.html#fellows-directory", "fellows")]],
      [sw ? "Rasilimali" : "Resources", [links.news, links.contact]]
    ];
    const link = ([text, href, key]) => `<a class="nav-link ${navItemActive(key) ? "is-active" : ""}" ${pageKey === key ? 'aria-current="page"' : ''} href="${esc(href)}">${esc(text)}</a>`;
    const group = ([name, items], i) => `<div class="nav-group"><button type="button" class="nav-group-toggle ${items.some(item => navItemActive(item[2])) ? 'is-active' : ''}" aria-expanded="false" aria-controls="nav-panel-${i}">${esc(name)}<span class="nav-chevron" aria-hidden="true"></span></button><div class="nav-panel" id="nav-panel-${i}" hidden>${items.map(link).join("")}</div></div>`;
    const header = $("#site-header");
    header.classList.add("swiss-header");
    header.innerHTML = `
      <div class="header-utility"><div class="header-utility-inner"><span>${sw ? "Zambia · Tanzania · Marekani" : "Zambia · Tanzania · United States"}</span><div class="language-toggle" role="group" aria-label="${esc(label("language"))}"><button type="button" data-lang="en" aria-label="English" aria-pressed="${lang === "en"}">EN</button><button type="button" data-lang="sw" aria-label="Kiswahili" aria-pressed="${lang === "sw"}">SW</button></div></div></div>
      <div class="header-inner">
        <a class="brand" href="index.html" aria-label="${esc(copy.siteTitle)}"><span><strong>KEAAP–ZAMDAPP</strong><small>${esc(sw ? copy.siteTitle : "HIV-Associated Cancer Research Consortium")}</small></span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">${esc(label("menu"))}</span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="${esc(label("primaryNav"))}">${link(links.home)}${groups.slice(0,4).map(group).join("")}${link(links.publications)}${group(groups[4],4)}</nav>
      </div>`;
    const nav = $("#primary-nav");
    const mobile = $(".nav-toggle");
    const toggles = $$(".nav-group-toggle", nav);
    const closeGroup = button => { button.setAttribute("aria-expanded", "false"); document.getElementById(button.getAttribute("aria-controls")).hidden = true; };
    const closeAll = () => toggles.forEach(closeGroup);
    toggles.forEach(button => button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      closeAll();
      if (!open) { button.setAttribute("aria-expanded", "true"); document.getElementById(button.getAttribute("aria-controls")).hidden = false; }
    }));
    const closeMobile = () => { mobile.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); closeAll(); };
    mobile.addEventListener("click", () => { const open = mobile.getAttribute("aria-expanded") === "true"; if (open) closeMobile(); else { mobile.setAttribute("aria-expanded", "true"); nav.classList.add("is-open"); } });
    header.onkeydown = event => { if (event.key === "Escape") { const open = toggles.find(b => b.getAttribute("aria-expanded") === "true"); if (open) { closeAll(); open.focus(); } else if (nav.classList.contains("is-open")) { closeMobile(); mobile.focus(); } } };
    document.onclick = event => { if (!header.contains(event.target)) closeMobile(); };
    nav.addEventListener("focusout", event => { if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeAll(); });
    $$("[data-lang]", header).forEach(button => button.addEventListener("click", () => { setLanguage(button.dataset.lang); $( `[data-lang="${lang}"]`, header).focus(); }));
  }

  function navItemActive(key) {
    if (key === pageKey) return true;
    if (pageKey === "profile" && key === "team") return true;
    if (key === "projects" && projectPageMap[pageKey]) return true;
    if (key === "programs" && programPageMap[pageKey]) return true;
    return false;
  }

  function renderFooter() {
    const copy = i18n();
    const sw = lang === "sw";
    const footerNotes = [copy.footer.disclaimer, copy.footer.funding].filter(Boolean);
    const links = Object.fromEntries(copy.nav.map(([text, href, key]) => [key, [text, href]]));
    const item = ([text, href]) => `<li><a href="${esc(href)}">${esc(text)}</a></li>`;
    const funding = SITE_DATA.nihFunding;
    const footer = $("#site-footer");
    footer.classList.add("swiss-footer");
    footer.innerHTML = `
      <div class="footer-inner footer-wrap">
        <div class="footer-brand"><a href="index.html"><strong>KEAAP–ZAMDAPP</strong></a><p class="footer-title">${esc(copy.siteTitle)}</p><p>${esc(copy.tagline)}</p>${copy.reviewNote ? `<p class="review-note">${esc(copy.reviewNote)}</p>` : ""}</div>
        <nav aria-label="${esc(copy.footer.quickLinks)}"><h2>${esc(copy.footer.quickLinks)}</h2><ul>${copy.nav.slice(1).filter(([text,href,key]) => !["programs","contact"].includes(key)).map(([text,href]) => item([text,href])).join("")}${item([sw ? 'Timu' : 'Investigator directory','team.html'])}${item([sw ? 'Taasisi washirika' : 'Partner institutions','sites.html#partner-institutions'])}</ul></nav>
        <nav aria-label="${esc(copy.footer.programs)}"><h2>${esc(copy.footer.programs)}</h2><ul>${SITE_DATA.programs.map(p=>item([p.name,p.page])).join("")}${item([sw ? 'Watafiti na wahitimu' : 'Fellows and Alumni','training.html#fellows-directory'])}</ul></nav>
        <div><h2>${sw ? 'Mawasiliano' : 'Contact'}</h2><p>${sw ? 'Zambia · Tanzania · Marekani' : 'Zambia · Tanzania · United States'}</p><p><a href="contact.html">${sw ? 'Wasiliana na muungano' : 'Contact the consortium'} <span aria-hidden="true">↗</span></a></p></div>
      </div>
      <section class="footer-funding footer-wrap"><h2>${sw ? 'Ufadhili wa utafiti' : 'Research funding'}</h2><p>${sw ? 'Shughuli za utafiti na mafunzo zimeungwa mkono kupitia programu zinazofadhiliwa na NIH.' : 'Research and training activities have been supported through NIH-funded programs.'}</p><ul>${funding.programs.map(p=>`<li><strong>${esc(p.acronym)}</strong><span>${esc(p.award)} · ${esc(p.duration)}</span></li>`).join("")}</ul><p><a href="about.html#nih-funding">${sw ? 'Maelezo ya ufadhili' : 'Full funding and institutional context'} <span aria-hidden="true">↗</span></a></p>${footerNotes.map(note=>`<p>${esc(note)}</p>`).join("")}</section>
      <div class="footer-bottom footer-wrap"><span>© ${new Date().getFullYear()} KEAAP–ZAMDAPP</span><a href="#site-header">${sw ? 'Rudi juu' : 'Back to top'} <span aria-hidden="true">↑</span></a></div>`;
  }

  function renderMain() {
    const main = $("#main");
    if (pageKey === "profile") { main.innerHTML = renderIndividualProfile(); $$("details", main).forEach(d=>d.open=true); }
    else if (pageKey === "home") main.innerHTML = renderHome();
    else if (pageKey === "about") {
      main.innerHTML = renderAbout();
      bindAboutSpotlight();
    }
    else if (pageKey === "programs") main.innerHTML = renderPrograms();
    else if (pageKey === "amtrip") main.innerHTML = renderAmtripPage();
    else if (pageKey === "trmtrip") main.innerHTML = renderTrmtripPage();
    else if (programPageMap[pageKey]) main.innerHTML = renderProgramDetail(programPageMap[pageKey]);
    else if (projectPageMap[pageKey]) main.innerHTML = renderProjectDetailPage(projectPageMap[pageKey]);
    else if (pageKey === "projects") {
      main.innerHTML = renderProjects();
      bindProjectsFilter();
    } else if (pageKey === "sites") main.innerHTML = renderSites();
    else if (pageKey === "facilities") main.innerHTML = renderFacilities();
    else if (pageKey === "training") { main.innerHTML = renderTraining(); bindFellowDirectory(); }
    else if (pageKey === "publications") {
      main.innerHTML = renderPublications();
      bindPublicationsFilter();
    } else if (pageKey === "data-core") main.innerHTML = renderDataCore();
    else if (pageKey === "pathology") main.innerHTML = renderPathology();
    else if (pageKey === "news") main.innerHTML = renderNews();
    else if (pageKey === "organization") main.innerHTML = renderOrganization();
    else if (pageKey === "contact") {
      main.innerHTML = renderContact();
      bindContactForm();
    } else if (pageKey === "team") { main.innerHTML = renderTeam(); bindTeamDirectory(); }
    else main.innerHTML = renderHome();
  }

  function reviewBanner() {
    return i18n().reviewNote ? `<aside class="review-banner" role="note">${esc(i18n().reviewNote)}</aside>` : "";
  }

  function pageHero(copy) {
    return `
      <section class="page-hero">
        <div class="section-inner narrow">
          ${reviewBanner()}
          <p class="eyebrow">${esc(copy.eyebrow)}</p>
          <h1>${esc(copy.title)}</h1>
          <p class="lead">${esc(copy.intro)}</p>
        </div>
      </section>
    `;
  }

  function sectionHeader(title, intro = "") {
    return `
      <div class="section-header">
        <h2>${esc(title)}</h2>
        ${intro ? `<p>${esc(intro)}</p>` : ""}
      </div>
    `;
  }

  function renderHomeThemeDomains() {
    const domains = [
      { en: "Cancer research", sw: "Utafiti wa saratani", themes: ["Kaposi sarcoma", "Ocular surface squamous neoplasia", "HIV-associated malignancies"] },
      { en: "Scientific investigation", sw: "Uchunguzi wa kisayansi", themes: ["Viral oncology", "Pathology and diagnostics", "Cancer epidemiology"] },
      { en: "Research capacity", sw: "Uwezo wa utafiti", themes: ["Biostatistics and data management", "Biobanking and tissue research", "Training and mentorship"] }
    ];
    return `<div class="home-theme-domains">${domains.map(domain => `<section class="home-theme-domain"><h3>${esc(lang === "sw" ? domain.sw : domain.en)}</h3><ul role="list">${domain.themes.filter(theme => SITE_DATA.themes.includes(theme)).map(theme => `<li>${esc(theme)}</li>`).join("")}</ul></section>`).join("")}</div>`;
  }

  function renderHome() {
    const copy = pageCopy("home");
    return `
      <section class="hero">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          ${reviewBanner()}
          <p class="eyebrow">${esc(copy.eyebrow)}</p>
          <h1>${esc(copy.title)}</h1>
          <p>${esc(copy.intro)}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="${esc(copy.primary[1])}">${esc(copy.primary[0])}</a>
            <a class="button button-secondary" href="${esc(copy.secondary[1])}">${esc(copy.secondary[0])}</a>
            ${copy.tertiary ? `<a class="button button-secondary" href="${esc(copy.tertiary[1])}">${esc(copy.tertiary[0])}</a>` : ""}
          </div>
        </div>
        <figure class="home-hero-photo">
          <img width="1670" height="941" fetchpriority="high" src="assets/img/consortium-research-hero.png" alt="${esc(lang === "sw" ? "Mchoro wa dunia, vifaa vya maabara na riboni zenye rangi za Zambia, Tanzania na Marekani" : "Illustrated globe, laboratory equipment and ribbons in the national colours of Zambia, Tanzania and the United States")}">
          <figcaption>${esc(lang === "sw" ? "Ushirikiano wa mabara katika utafiti wa saratani zinazohusiana na VVU na mafunzo." : "A transcontinental partnership for HIV-associated cancer research and training.")}</figcaption>
        </figure>
      </section>
      <section class="section section-compact home-mission">
        <div class="section-inner">
          <div class="mission-strip">
            <p class="eyebrow">${esc(label("mission"))}</p>
            <h2>${esc(copy.introTitle)}</h2>
            <p>${esc(copy.introText)}</p>
          </div>
        </div>
      </section>
      <section class="section section-muted section-compact home-programs">
        <div class="section-inner">
          ${sectionHeader(copy.programTitle, i18n().tagline)}
          <div class="home-program-grid">${renderHomeProgramCards()}</div>
        </div>
      </section>
      <section class="section home-pillars">
        <div class="section-inner">
          ${sectionHeader(copy.pillarTitle, copy.pillarIntro)}
          <div class="pillar-grid">${SITE_DATA.homePillars.map(renderPillarCard).join("")}</div>
        </div>
      </section>
      <section class="section home-themes">
        <div class="section-inner">
          ${sectionHeader(copy.themeTitle)}
          ${renderHomeThemeDomains()}
        </div>
      </section>
      <section class="section section-muted section-compact home-geography">
        <div class="section-inner">
          ${sectionHeader(copy.whereTitle, copy.whereIntro)}
          <div class="country-grid">${SITE_DATA.sites.map(renderCountryCard).join("")}</div>
          <div class="section-action"><a class="button button-outline" href="sites.html#partner-institutions">${lang === "sw" ? "Tazama taasisi washirika" : "Explore partner institutions"}</a></div>
        </div>
      </section>
      <section class="section home-impact">
        <div class="section-inner">
          ${sectionHeader(copy.impactTitle, copy.impactIntro)}
          <div class="impact-grid">${SITE_DATA.homeImpactStats.map(renderImpactCard).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner feature-band">
          <div>
            <p class="eyebrow">${esc(pageCopy("training").eyebrow)}</p>
            <h2>${esc(copy.trainingTitle)}</h2>
            <p>${esc(copy.trainingText)}</p>
          </div>
          <a class="button button-primary" href="training.html">${esc(pageCopy("training").title)}</a>
        </div>
      </section>
      <section class="section section-muted section-compact home-publications">
        <div class="section-inner">
          ${sectionHeader(copy.publicationsTitle)}
          <div class="home-latest-publications">${latestPublications(5).map(renderHomePublication).join("")}</div>
          <p class="home-publications-note">${esc(lang === "sw" ? "Mpangilio unategemea tarehe zilizopo katika hifadhidata ya machapisho." : "Ordered by available publication dates in the consortium database.")}</p>
          <div class="section-action"><a class="button button-primary" href="publications.html">${esc(label("viewAll"))}</a></div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          <div class="home-contact-cta">
            <div>
              <p class="eyebrow">${esc(pageCopy("contact").eyebrow)}</p>
              <h2>${esc(copy.contactTitle)}</h2>
              <p>${esc(copy.contactText)}</p>
            </div>
            <div class="cta-actions">
              <a class="button button-primary" href="${esc(copy.contactPrimary[1])}">${esc(copy.contactPrimary[0])}</a>
              <a class="button button-outline" href="${esc(copy.contactSecondary[1])}">${esc(copy.contactSecondary[0])}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPillarCard(pillar) {
    return `
      <article class="card pillar-card">
        <span class="card-accent" aria-hidden="true"></span>
        <h3>${esc(pillar.title)}</h3>
        <p>${esc(pillar.text)}</p>
      </article>
    `;
  }

  function renderCountryCard(site) {
    return `
      <article class="card country-card">
        ${site.homeImage ? `<figure class="home-country-figure"><div class="home-country-photo" data-country="${esc(slug(site.country))}"><img src="${esc(site.homeImage)}" alt="${esc(site.homeImageAlt)}" loading="lazy"></div><figcaption>${lang === "sw" ? "Kliniki ya Kaposi Sarcoma, Zambia" : "Kaposi Sarcoma Clinic, Zambia"}</figcaption></figure>` : `<div class="home-country-photo" data-country="${esc(slug(site.country))}">
          <svg viewBox="0 0 48 40" width="48" height="40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="44" height="36"/><circle cx="15" cy="12" r="4"/><path d="M3 32l12-12 9 9 8-13 13 16"/></svg>
          <span>${lang === "sw" ? "Picha itaongezwa" : "Photograph to be added"}</span>
        </div>`}
        <h3>${esc(site.country)}</h3>
        <p>${esc(site.summary)}</p>
        <div class="tag-list">${site.programs.map((item) => `<span>${esc(item)}</span>`).join("")}</div>
      </article>
    `;
  }

  function renderImpactCard(stat) {
    return `
      <article class="impact-card">
        <strong>${esc(stat.value)}</strong>
        <span>${esc(stat.label)}</span>
        <p>${esc(stat.text)}</p>
      </article>
    `;
  }

  function renderAbout() {
    const copy = pageCopy("about");
    return `
      ${renderAboutHero(copy)}
      <section class="section about-thesis-section">
        <div class="section-inner">
          <div class="about-thesis">
            <div>
              <p class="eyebrow">${esc(copy.thesisEyebrow)}</p>
              <h2>${esc(copy.thesisTitle)}</h2>
              <p>${esc(copy.thesisText)}</p>
            </div>
            <div class="about-statement-grid" aria-label="${esc(copy.valuesTitle)}">
              ${renderAboutStatement(label("mission"), copy.mission)}
              ${renderAboutStatement(label("vision"), copy.vision)}
            </div>
          </div>
        </div>
      </section>
      <section class="section section-muted about-place-section">
        <div class="section-inner about-place-layout">
          <div>
            <p class="eyebrow">${esc(copy.imagePanelTitle)}</p>
            <h2>${esc(copy.placeTitle)}</h2>
            <p>${esc(copy.placeText)}</p>
          </div>
          <div class="about-photo-mosaic">
            ${copy.images.map(renderAboutImage).join("")}
          </div>
        </div>
      </section>
      <section class="section about-values-section">
        <div class="section-inner">
          ${sectionHeader(copy.valuesTitle, copy.valuesIntro)}
          <div class="about-values-grid">
            ${copy.valueDetails.map(renderAboutValue).join("")}
          </div>
        </div>
      </section>
      <section class="section section-muted about-work-section">
        <div class="section-inner">
          ${sectionHeader(copy.workTitle, copy.workIntro)}
          <div class="about-work-list">
            ${copy.sections.map(renderAboutWorkItem).join("")}
          </div>
        </div>
      </section>
      ${renderAboutFundingSection(copy)}
    `;
  }

  function renderAboutHero(copy) {
    const spotlights = copy.spotlights || [];
    const activeSpotlight = spotlights[0] || copy.heroImage;
    return `
      <section class="page-hero about-hero">
        <div class="section-inner about-hero-layout">
          <div class="about-hero-copy">
            <p class="eyebrow">${esc(copy.eyebrow)}</p>
            <h1>${esc(copy.title)}</h1>
            <p class="lead">${esc(copy.intro)}</p>
            ${spotlights.length ? `
              <div class="about-highlight-panel">
                <p class="about-highlight-kicker">${esc(copy.spotlightPrompt || copy.countryLabel)}</p>
                <div class="about-country-row" aria-label="${esc(copy.spotlightInstruction || copy.countryLabel)}">
                  ${spotlights.map((item, index) => `
                    <button class="about-spotlight-button ${index === 0 ? "is-active" : ""}" type="button" data-about-spotlight="${index}" aria-pressed="${index === 0 ? "true" : "false"}">
                      ${esc(item.label)}
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
          <figure class="about-hero-image" data-fit="${esc(activeSpotlight.fit || "cover")}">
            <img src="${esc(activeSpotlight.src || copy.heroImage.src)}" alt="${esc(activeSpotlight.alt || copy.heroImage.alt)}" id="about-spotlight-image">
            <figcaption id="about-spotlight-caption">${esc(activeSpotlight.caption || copy.heroImage.caption)}</figcaption>
          </figure>
          ${spotlights.length ? `
            <article class="about-spotlight-story" aria-live="polite">
              <h2 id="about-spotlight-title">${esc(activeSpotlight.title || "")}</h2>
              <p id="about-spotlight-text">${esc(activeSpotlight.text || "")}</p>
            </article>
          ` : ""}
        </div>
      </section>
    `;
  }

  function bindAboutSpotlight() {
    const copy = pageCopy("about");
    const spotlights = copy.spotlights || [];
    if (!spotlights.length) return;

    const buttons = $$("[data-about-spotlight]");
    const image = $("#about-spotlight-image");
    const caption = $("#about-spotlight-caption");
    const title = $("#about-spotlight-title");
    const text = $("#about-spotlight-text");
    const figure = $(".about-hero-image");
    if (!buttons.length || !image || !caption || !title || !text || !figure) return;

    function setSpotlight(index) {
      const next = spotlights[index];
      if (!next) return;

      buttons.forEach((button, buttonIndex) => {
        const active = buttonIndex === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      figure.classList.add("is-changing");
      window.setTimeout(() => {
        image.src = next.src;
        image.alt = next.alt;
        figure.dataset.fit = next.fit || "cover";
        caption.textContent = next.caption;
        title.textContent = next.title;
        text.textContent = next.text;
        figure.classList.remove("is-changing");
      }, 120);
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => setSpotlight(Number(button.dataset.aboutSpotlight)));
    });
  }

  function renderAboutStatement(title, text) {
    return `
      <article class="about-statement">
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
      </article>
    `;
  }

  function renderAboutImage(image, index) {
    return `
      <figure class="about-mosaic-item ${index === 0 ? "is-large" : ""}">
        <img src="${esc(image.src)}" alt="${esc(image.alt)}">
        <figcaption>${esc(image.caption)}</figcaption>
      </figure>
    `;
  }

  function renderAboutValue([title, text]) {
    return `
      <article class="about-value">
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
      </article>
    `;
  }

  function renderAboutWorkItem([title, text], index) {
    return `
      <article class="about-work-item">
        <span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${esc(title)}</h3>
          <p>${esc(text)}</p>
        </div>
      </article>
    `;
  }

  function renderAboutFundingSection(copy) {
    const funding = SITE_DATA.nihFunding;
    return `
      <section class="section section-compact about-funding-section" id="nih-funding">
        <div class="section-inner">
          ${sectionHeader(copy.fundingContextTitle, copy.fundingContextIntro)}
          <div class="about-funding-list">
            ${funding.programs.map(renderAboutFundingDetail).join("")}
          </div>
          <div class="associated-support about-associated-support">
            <div class="associated-support-header">
              <p class="eyebrow">${esc(funding.associatedTitle)}</p>
              <h3>${esc(funding.associatedTitle)}</h3>
            </div>
            <div class="associated-support-grid">
              ${funding.associated.map(renderAssociatedSupportCard).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAboutFundingDetail(program) {
    return `
      <details class="about-funding-detail">
        <summary>
          <span>${esc(program.acronym)}</span>
          <strong>${esc(program.fullName)}</strong>
        </summary>
        <dl>
          <dt>NIH Award</dt><dd>${esc(program.award)}</dd>
          <dt>Duration</dt><dd>${esc(program.duration)}</dd>
          <dt>Institute/Center</dt><dd>${esc(program.institute)}</dd>
          <dt>Focus</dt><dd>${esc(program.focus)}</dd>
        </dl>
      </details>
    `;
  }

  function renderNihFundingSection() {
    const funding = SITE_DATA.nihFunding;
    return `
      <section class="section section-muted section-compact nih-funding-section" id="nih-funding">
        <div class="section-inner">
          ${sectionHeader(funding.title, funding.intro)}
          <div class="nih-funding-grid">
            ${funding.programs.map(renderNihFundingCard).join("")}
          </div>
          <div class="associated-support">
            <div class="associated-support-header">
              <p class="eyebrow">${esc(funding.associatedTitle)}</p>
              <h3>${esc(funding.associatedTitle)}</h3>
            </div>
            <div class="associated-support-grid">
              ${funding.associated.map(renderAssociatedSupportCard).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderNihFundingCard(program) {
    return `
      <article class="card nih-funding-card">
        <p class="tag">${esc(program.acronym)}</p>
        <h3>${esc(program.fullName)}</h3>
        <dl>
          <dt>NIH Award</dt><dd>${esc(program.award)}</dd>
          <dt>Duration</dt><dd>${esc(program.duration)}</dd>
          <dt>Institute/Center</dt><dd>${esc(program.institute)}</dd>
          <dt>Focus</dt><dd>${esc(program.focus)}</dd>
        </dl>
      </article>
    `;
  }

  function renderAssociatedSupportCard(program) {
    return `
      <article class="associated-support-card">
        <h4>${esc(program.acronym)}</h4>
        <p>${esc(program.fullName)}</p>
        <dl>
          <dt>NIH Award</dt><dd>${esc(program.award)}</dd>
          ${program.institute ? `<dt>Institute/Center</dt><dd>${esc(program.institute)}</dd>` : ""}
          <dt>Note</dt><dd>${esc(program.note)}</dd>
        </dl>
      </article>
    `;
  }

  function renderPrograms() {
    const copy = pageCopy("programs");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          <nav class="program-jump" aria-label="${esc(pageCopy("programs").title)}">${topLevelPrograms().map(program => `<a href="#${esc(program.id)}">${esc(program.name)} ↓</a>`).join("")}</nav>
          <div class="program-stack">${topLevelPrograms().map(renderProgramPanel).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader(label("crossCutting"))}
          <div class="grid three">
            ${renderInfoCard("Data Management and Biostatistics Core", pageCopy("data-core").intro, "data-core.html")}
            ${renderInfoCard("Pathology / POT", pageCopy("pathology").intro, "pathology.html")}
            ${renderInfoCard(pageCopy("facilities").title, pageCopy("facilities").intro, "facilities.html")}
            ${renderInfoCard(pageCopy("pathology").biobankTitle, pageCopy("pathology").biobankText, "pathology.html#biobank")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Project sub-pages")}
          <div class="grid three">${SITE_DATA.projects.map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderProgramDetail(id) {
    const program = SITE_DATA.programs.find((item) => item.id === id);
    const projects = SITE_DATA.projects.filter((project) => program.projectIds.includes(project.id));
    const subPrograms = id === "zamdapp" ? zamdappSubPrograms() : [];
    return `
      ${pageHero({ eyebrow: program.name, title: program.fullName, intro: program.description })}
      <section class="section">
        <div class="section-inner detail-layout">
          <aside class="detail-aside">
            <h2>${esc(program.name)}</h2>
            <dl>
              <dt>${esc(label("type"))}</dt><dd>${esc(program.type)}</dd>
              <dt>${esc(label("country"))}</dt><dd>${esc(program.countries.join(", "))}</dd>
              <dt>${esc(label("theme"))}</dt><dd>${esc(program.themes.join(", "))}</dd>
            </dl>
          </aside>
          <div>
            ${sectionHeader(label("programFocus"))}
            ${renderThemeGrid(program.focus)}
            ${subPrograms.length ? renderSubProgramLinks(subPrograms) : ""}
          </div>
        </div>
      </section>
      ${id === "zamdapp" ? renderZamdappInformationSection() : ""}
      ${id === "trmtrip" ? renderTanzaniaImageGallery() : ""}
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader(label("relatedProjects"))}
          <div class="grid three">${projects.map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderAmtripPage() {
    const program = SITE_DATA.programs.find((item) => item.id === "amtrip");
    const page = SITE_DATA.amtripPage;
    const projects = SITE_DATA.projects.filter((project) => program.projectIds.includes(project.id));
    return `
      ${pageHero({ eyebrow: "ZAMDAPP sub-program", title: program.name, intro: page.intro })}
      <section class="breadcrumb-band">
        <div class="section-inner">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="zamdapp.html">ZAMDAPP</a>
            <span aria-hidden="true">/</span>
            <span>${esc(program.name)}</span>
          </nav>
        </div>
      </section>
      <section class="section">
        <div class="section-inner split-intro">
          <div>
            <p class="eyebrow">Background and Rationale</p>
            <h2>${esc(program.fullName)}</h2>
            <p>${esc(page.background)}</p>
          </div>
          <div class="feature-band compact-feature">
            <div>
              <p class="eyebrow">Program Goal</p>
              <h2>Training and research capacity</h2>
              <p>${esc(page.goal)}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Training Focus Areas")}
          ${renderThemeGrid(page.focusAreas)}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training Plan", "AMTRIP combines degree pathways, focused technical training, and short-course learning for Zambia-based cancer research capacity building.")}
          <div class="grid four">${page.trainingPlan.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training Pathways")}
          <div class="grid three">${page.pathways.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted" aria-labelledby="amtrip-meeting-heading">
        <div class="section-inner program-image-feature amtrip-meeting-feature">
          <figure class="site-image-card">
            <img src="assets/img/amtrip-fellowship-meeting.webp" alt="${esc(lang === "sw" ? "Picha ya pamoja ya washiriki wa AMTRIP Zambia" : "Group photograph of AMTRIP Zambia meeting participants")}" width="2048" height="1536" loading="lazy" decoding="async">
            <figcaption>${esc(lang === "sw" ? "Mkutano wa wafadhiliwa wa AMTRIP Zambia" : "AMTRIP Zambia fellowship meeting")}</figcaption>
          </figure>
          <div>
            <p class="eyebrow">${esc(lang === "sw" ? "Jumuiya ya AMTRIP" : "AMTRIP Community")}</p>
            <h2 id="amtrip-meeting-heading">${esc(lang === "sw" ? "Mkutano wa wafadhiliwa na Profesa Charles Wood" : "Fellowship meeting with Professor Charles Wood")}</h2>
            <p>${esc(lang === "sw" ? "AMTRIP Zambia: mafunzo ya utafiti, ushauri na ushirikiano wa kisayansi." : "AMTRIP Zambia: research training, mentorship and scientific collaboration.")}</p>
          </div>
        </div>
      </section>
      ${renderImageGallery(page.facilities, "Zambia Facilities and Training Sites", page.facilitiesIntro, "section-muted amtrip-facilities-section")}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Recent Training Activities", "Recent training activities include research methods, ethics and regulatory preparation, scientific communication, pathology education, and implementation science.")}
          <div class="grid three">${page.recentTraining.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Partners and Collaborations", "AMTRIP is presented as a collaborative training initiative within the ZAMDAPP ecosystem.")}
          ${renderThemeGrid(page.partners)}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          <div class="feature-band">
            <div>
              <p class="eyebrow">Regional Impact</p>
              <h2>Strengthening Zambia-led cancer research</h2>
              <p>${esc(page.impact)}</p>
            </div>
            <a class="button button-primary" href="training.html?program=AMTRIP#fellows-directory">${esc(lang === "sw" ? "Watafiti na wahitimu" : "Fellows and Alumni")}</a>
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Capacity and Sustainability", "AMTRIP supports collaborative research capacity, workforce development, and sustainable research infrastructure in Zambia.")}
          <div class="grid three">${page.outcomes.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Publications and Outputs", page.publications)}
          <div class="grid three">${projects.map(renderProjectCard).join("")}</div>
          <div class="section-action"><a class="button button-primary" href="publications.html">${esc(pageCopy("publications").title)}</a></div>
        </div>
      </section>
    `;
  }

  function renderTrmtripPage() {
    const program = SITE_DATA.programs.find((item) => item.id === "trmtrip");
    const page = SITE_DATA.tamtrpPage;
    const projects = SITE_DATA.projects.filter((project) => program.projectIds.includes(project.id));
    return `
      ${pageHero({ eyebrow: "ZAMDAPP sub-program", title: program.name, intro: page.intro })}
      <section class="breadcrumb-band">
        <div class="section-inner">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="zamdapp.html">ZAMDAPP</a>
            <span aria-hidden="true">/</span>
            <span>${esc(program.name)}</span>
          </nav>
        </div>
      </section>
      <section class="section">
        <div class="section-inner split-intro">
          <div>
            <p class="eyebrow">Background and Rationale</p>
            <h2>${esc(program.fullName)}</h2>
            <p>${esc(page.background)}</p>
          </div>
          <div class="feature-band compact-feature">
            <div>
              <p class="eyebrow">Program Objective</p>
              <h2>Training and research capacity in Tanzania</h2>
              <p>${esc(page.goal)}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Short-Term Goals", "TAMTRP focuses on strengthening ORCI research infrastructure and mentored Tanzania-led cancer research training.")}
          <div class="grid two">${page.shortTermGoals.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Specific Aims")}
          <div class="grid three">${page.aims.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Training Plan", "The program combines long-term degree training, medium-term technical training, and short-course workshops for Tanzanian trainees and collaborating teams.")}
          <div class="grid four">${page.trainingPlan.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training Tracks", "Training areas span clinical research, public health, laboratory science, cancer genomics, data systems, and translational research.")}
          <div class="grid four">${page.trainingTracks.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${renderProgramImageFeature(page.teamImage, "TAMTRP Training Community", "The Tanzania training program brings together ORCI teams, trainees, mentors, and collaborating partners to strengthen cancer research capacity.")}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Progress Highlights", "Selected progress highlights from the Tanzania training program include degree training, medium-term placements, workshop activity, and responsible conduct of research training.")}
          <div class="grid four">${page.progress.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      ${renderTanzaniaImageGallery("ORCI Tanzania Campus", "Ocean Road Cancer Institute anchors Tanzania-based oncology, pathology, training, and translational research collaboration within the consortium.", "section-muted tanzania-gallery-section")}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Partners and Collaborations", "TAMTRP is presented as a collaborative training initiative within the ZAMDAPP ecosystem.")}
          ${renderThemeGrid(page.partners)}
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          <div class="feature-band">
            <div>
              <p class="eyebrow">Program Impact</p>
              <h2>Preparing for genomics-informed cancer research</h2>
              <p>${esc(page.impact)}</p>
            </div>
            <a class="button button-primary" href="training.html?program=TRMTRIP%2FTAMTRP#fellows-directory">${esc(lang === "sw" ? "Watafiti na wahitimu" : "Fellows and Alumni")}</a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Capacity and Sustainability", "TAMTRP supports trainee-led research capacity, institutional collaboration, and research infrastructure in Tanzania.")}
          <div class="grid three">${page.sustainability.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Publications and Outputs", page.publications)}
          <div class="grid three">${projects.map(renderProjectCard).join("")}</div>
          <div class="section-action"><a class="button button-primary" href="publications.html">${esc(pageCopy("publications").title)}</a></div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    const copy = pageCopy("projects");
    return `
      ${pageHero(copy)}
      <section class="section project-portfolio-section">
        <div class="section-inner">
          ${renderFilterBar("projects")}
          <div class="project-groups result-grid" id="project-results">${renderProjectGroups()}</div>
          <p class="empty-state" id="project-empty" hidden>${esc(label("noResults"))}</p>
        </div>
      </section>
    `;
  }

  function renderProjectDetailPage(id) {
    const project = SITE_DATA.projects.find((item) => item.id === id);
    if (!project) return renderProjects();
    const program = SITE_DATA.programs.find((item) => item.name === project.program || item.id === project.program.toLowerCase());
    const related = SITE_DATA.projects.filter((item) => item.id !== project.id && (item.program === project.program || item.theme === project.theme)).slice(0, 3);
    return `
      ${pageHero({ eyebrow: project.program, title: project.title, intro: project.description })}
      <section class="breadcrumb-band">
        <div class="section-inner">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="programs.html">Programs</a>
            <span aria-hidden="true">/</span>
            <a href="projects.html">Projects</a>
            <span aria-hidden="true">/</span>
            <span>${esc(project.title)}</span>
          </nav>
        </div>
      </section>
      <section class="section">
        <div class="section-inner detail-layout">
          <aside class="detail-aside">
            <h2>Project Details</h2>
            <dl>
              <dt>${esc(label("program"))}</dt><dd>${esc(project.program)}</dd>
              <dt>${esc(label("country"))}</dt><dd>${esc(project.countries.join(", "))}</dd>
              <dt>${esc(label("theme"))}</dt><dd>${esc(project.theme)}</dd>
              <dt>${esc(label("projectStatus"))}</dt><dd>${esc(project.status)}</dd>
              <dt>${esc(label("leads"))}</dt><dd>${esc(project.leads)}</dd>
            </dl>
          </aside>
          <div class="project-detail-main">
            ${sectionHeader("Public Project Summary")}
            <p>${esc(project.description)}</p>
            ${project.detail ? `<p>${esc(project.detail)}</p>` : ""}
            <div class="project-detail-actions">
              <a class="button button-primary" href="publications.html">${esc(label("relatedOutputs"))}</a>
              <a class="button button-secondary" href="projects.html#${esc(project.id)}">Back to Project Portfolio</a>
            </div>
          </div>
        </div>
      </section>
      ${project.id === "keaap-kshv-reservoirs" ? renderZambiaClinicFeature() : ""}
      ${renderProjectOrganization(project)}
      ${related.length ? `
        <section class="section section-muted">
          <div class="section-inner">
            ${sectionHeader("Related Project Sub-pages")}
            <div class="grid three">${related.map(renderProjectCard).join("")}</div>
          </div>
        </section>
      ` : ""}
    `;
  }

  // Project membership is separate from reporting relationships. No inferred reporting lines.
  function renderProjectOrganization(project) {
    const sw = lang === "sw";
    const sourceTitles = {
      "keaap-kshv-immune": "Project 2: KS immune response",
      "keaap-kshv-reservoirs": "Project 3: KS reservoirs",
      "data-core": "Data Management and Integration Core"
    };
    const source = SITE_DATA.organizationChart.sections.find(section => section.title === sourceTitles[project.id]);
    const people = source ? source.people : [];
    const pending = sw ? "Inasubiri uthibitisho" : "Pending confirmation";
    return `<section class="section section-muted project-organization" aria-labelledby="project-org-title">
      <div class="section-inner">
        <div class="section-header"><h2 id="project-org-title">${sw ? "Muundo wa mradi" : "Project Organization"}</h2></div>
        <div class="project-org-chart">
          <div class="project-org-root"><p class="eyebrow">${esc(project.program)}</p><h3>${esc(project.title)}</h3></div>
          <div class="project-org-connector" aria-hidden="true"></div>
          <div class="project-org-members">
            <h3>${sw ? "Timu ya mradi" : "Project team"}</h3>
            ${people.length ? `<ul class="project-org-people">${people.map(renderOrganizationPerson).join("")}</ul>` : `<div class="project-org-placeholder"><span class="org-portrait" aria-hidden="true">—</span><div><strong>${pending}</strong><p>${sw ? "Majina na majukumu ya timu" : "Team members and roles"}</p><p>ORCID: ${sw ? "inasubiri" : "pending"}</p></div></div>`}
          </div>
        </div>
        <p class="project-org-note">${sw ? "Muundo wa uongozi na mahusiano ya kuripoti yanasubiri uthibitisho. Mistari inaonyesha uhusiano na mradi pekee." : "Leadership and reporting relationships are pending confirmation. The connector indicates project membership, not a reporting line."}</p>
      </div>
    </section>`;
  }

  function renderZambiaClinicFeature() {
    const sw = lang === "sw";
    const site = SITE_DATA.sites.find(item => item.country === "Zambia");
    return `<section class="section section-muted" id="zambia-ks-clinic"><div class="section-inner">
      ${sectionHeader(sw ? "Kliniki ya Kaposi Sarcoma, Zambia" : "Kaposi Sarcoma Clinic, Zambia")}
      <figure class="clinic-facility-photo"><img src="${esc(site.homeImage)}" alt="${esc(site.homeImageAlt)}" loading="lazy"><figcaption>${sw ? "Kituo cha utafiti nchini Zambia" : "Zambia research facility"}</figcaption></figure>
      <p>${sw ? "Kliniki hii inahifadhi sehemu ya Zambia ya Mradi wa 3 wa KEAAP, maabara ya patholojia na friji za kuhifadhi sampuli za kibayolojia." : "The clinic houses the Zambia component of KEAAP Project 3, the pathology laboratory and biospecimen refrigerators."}</p>
      <div class="project-detail-actions"><a class="button button-secondary" href="project-keaap-kshv-reservoirs.html">KEAAP Project 3</a><a class="button button-secondary" href="pathology.html#biobank">${sw ? "Patholojia na sampuli" : "Pathology and biobanking"}</a><a class="button button-secondary" href="facilities.html#facility-types">${sw ? "Miundombinu" : "Research facilities"}</a></div>
    </div></section>`;
  }

  function renderFacilities() {
    const copy = pageCopy("facilities");
    return `
      ${pageHero(copy)}
      <div class="section-inner"><nav class="infra-jump" aria-label="${lang === "sw" ? "Miundombinu" : "Infrastructure"}"><a href="#facility-types">${esc(copy.typesTitle)} ↓</a><a href="#facility-services">${esc(copy.servicesTitle)} ↓</a><a href="pathology.html">${lang === "sw" ? "Patholojia" : "Pathology"} ↗</a><a href="data-core.html">${lang === "sw" ? "Takwimu na biostatistiki" : "Data and biostatistics"} ↗</a></nav></div>
      <section class="section" id="facility-types">
        <div class="section-inner">
          ${sectionHeader(copy.typesTitle)}
          <div class="grid facility-grid">${SITE_DATA.labFacilities.map(renderFacilityCard).join("")}</div>
        </div>
      </section>
      <section class="section section-muted" id="facility-services">
        <div class="section-inner">
          ${sectionHeader(copy.servicesTitle)}
          <div class="grid three">${SITE_DATA.facilityServices.map(renderFacilityServiceCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderFacilityCard(facility) {
    return `
      <article class="card facility-card" data-fit="${esc(facility.fit || "cover")}">
        <img src="${esc(facility.image || "assets/img/site-placeholder.svg")}" alt="${esc(facility.alt || facility.name)}">
        <div>
          <p class="tag">${esc(facility.location)}</p>
          <h3>${esc(facility.name)}</h3>
          <p>${esc(facility.description)}</p>
          ${facility.image === SITE_DATA.sites.find(item => item.country === "Zambia").homeImage ? `<p><a href="project-keaap-kshv-reservoirs.html#zambia-ks-clinic">${lang === "sw" ? "Mradi wa 3 wa KEAAP" : "KEAAP Project 3 — clinic research facility"}</a></p>` : ""}
          <dl>
            <dt>Equipment</dt><dd>${renderFacilityList(facility.equipment)}</dd>
            <dt>Services</dt><dd>${renderFacilityList(facility.services)}</dd>
          </dl>
        </div>
      </article>
    `;
  }

  function renderFacilityList(items) {
    return `<ul class="facility-list">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
  }

  function renderFacilityServiceCard(service) {
    return `
      <article class="card">
        <p class="tag">${esc(service.type)}</p>
        <h3>${esc(service.title)}</h3>
        <p>${esc(service.description)}</p>
      </article>
    `;
  }

  function renderSites() {
    const copy = pageCopy("home");
    const sw = lang === "sw";
    return `
      ${pageHero(pageCopy("sites"))}
      <div class="section-inner"><nav class="infra-jump" aria-label="${sw ? "Maeneo ya utafiti" : "Research sites"}">
        ${SITE_DATA.sites.map(site => `<a href="#site-${slug(site.country)}">${esc(site.country)} ↓</a>`).join("")}
        <a href="#partner-institutions">${sw ? "Taasisi washirika" : "Partner institutions"} ↓</a>
      </nav></div>
      <section class="section" id="research-sites">
        <div class="section-inner">
          ${sectionHeader(sw ? "Maeneo ya utafiti" : "Research sites")}
          <div class="grid three">${SITE_DATA.sites.map(site => renderSiteCard(site).replace('<article class="card image-card">', `<article id="site-${slug(site.country)}" class="card image-card">`)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted collaborating-sites-section" id="partner-institutions">
        <div class="section-inner">
          ${sectionHeader(sw ? "Taasisi washirika" : "Partner institutions", copy.siteIntro)}
          <div class="collaborating-logo-grid">${SITE_DATA.collaboratingSiteLogos.map(renderCollaboratingLogoCard).join("")}</div>
          <div class="section-action"><h3>${sw ? "Taasisi na vitengo vingine vya ushirikiano" : "Additional collaborating institutions and academic units"}</h3>${renderThemeGrid(SITE_DATA.teamGovernance.institutions.filter(name => !name.startsWith("Ocean Road Cancer Institute")))}</div>
        </div>
      </section>
      ${renderZambiaImageGallery("Zambia Research and Training Sites", "University Teaching Hospitals and Kaposi sarcoma research and training spaces support Zambia-based clinical, laboratory, pathology, and training activities.")}
      ${renderTanzaniaImageGallery("ORCI Tanzania Campus", "Ocean Road Cancer Institute anchors Tanzania-based oncology, pathology, training, and translational research collaboration within the consortium.", "tanzania-gallery-section")}
    `;
  }

  function renderFellowDirectory() {
    const t = (en, sw) => lang === "sw" ? sw : en;
    const records = (SITE_DATA.fellowDirectory || []).filter(f => f.approved === true && f.name && ["AMTRIP", "TRMTRIP/TAMTRP"].includes(f.program));
    const opts = (values, all) => `<option value="">${esc(all)}</option>${values.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join("")}`;
    return `<div id="fellows-directory" class="fellows-directory">
      <p class="eyebrow">${t("RESEARCH TRAINING", "MAFUNZO YA UTAFITI")}</p><h2>${t("Fellows and Alumni", "Watafiti na wahitimu")}</h2>
      <form id="fellows-filter" class="fellows-filter"><label>${t("Search", "Tafuta")}<input id="fellows-search" type="search" placeholder="${t("Name, institution or research interest", "Jina, taasisi au eneo la utafiti")}"></label>
      <label>${t("Programme", "Programu")}<select data-filter="program">${opts(["AMTRIP", "TRMTRIP/TAMTRP"],t("All programmes","Programu zote"))}</select></label>
      <label>${t("Status", "Hali")}<select data-filter="status"><option value="">${t("All statuses","Hali zote")}</option><option value="Current fellow">${t("Current fellow","Mtafiti wa sasa")}</option><option value="Alumni">${t("Alumni","Wahitimu")}</option></select></label>
      <label>${t("Cohort", "Kundi")}<select data-filter="cohort">${opts([...new Set(records.map(f=>String(f.cohort||"")).filter(Boolean))].sort().reverse(),t("All cohorts","Makundi yote"))}</select></label><button type="reset" class="button button-secondary">${t("Clear filters","Futa vichujio")}</button></form>
      <p id="fellows-count" role="status" aria-live="polite"></p><div id="fellows-results" class="fellows-grid">${records.sort((a,b)=>a.name.localeCompare(b.name)).map(renderFellowProfile).join("")}</div>
      <p id="fellows-empty">${records.length ? t("No matching fellows.","Hakuna watafiti wanaolingana.") : t("Fellow profiles will be added after confirmation.","Wasifu utaongezwa baada ya uthibitisho.")}</p>
      ${records.length ? "" : `<div class="fellows-template"><p class="eyebrow">${t("PROFILE TEMPLATE — NOT A FELLOW RECORD", "MFANO WA WASIFU — SI REKODI YA MTAFITI")}</p><div class="fellow-portrait"><img src="assets/img/profile-placeholder.svg" alt=""></div><h3>${t("Fellow name", "Jina la mtafiti")}</h3><p>${t("Affiliation · Country · Cohort", "Taasisi · Nchi · Kundi")}</p><p>ORCID: ${t("pending","inasubiri")}</p></div>`}
    </div>`;
  }
  function renderFellowProfile(f) {
    const t = (en, sw) => lang === "sw" ? sw : en;
    const id = String(f.orcid||"").trim().replace(/^https:\/\/orcid\.org\//i, "").toUpperCase();
    const raw = id.replaceAll("-", "");
    const valid = /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(id) && ((12 - [...raw.slice(0,15)].reduce((sum,d)=>(sum+Number(d))*2,0)%11)%11 === (raw[15]==="X"?10:Number(raw[15])));
    const image = f.photoApproved === true && /^assets\/img\/[\w./-]+\.(jpg|jpeg|png|webp)$/i.test(f.image||"") && !f.image.includes("..") ? f.image : "assets/img/profile-placeholder.svg";
    const fields = [[t("Qualifications","Sifa za kitaaluma"),f.qualifications],[t("Research interests","Maslahi ya utafiti"),f.interests],[t("Research project","Mradi wa utafiti"),f.project],[t("Mentors","Washauri"),f.mentors],[t("Publications","Machapisho"),f.publications],[t("Biography","Wasifu"),f.bio]];
    const publications = Array.isArray(f.publicationRecords) ? f.publicationRecords : [];
    const publicationList = publications.length ? `<h4>${t("Selected publications", "Machapisho teule")} (${publications.length})</h4><ol class="fellow-publications">${publications.map(p => `<li><strong>${esc(p.title)}</strong><p>${esc(p.authors)}. ${esc(p.journal)} (${esc(p.year)}).</p>${/^10\.\d{4,9}\/[-.\w;()/:]+$/i.test(p.doi||"") ? `<a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener noreferrer">DOI: ${esc(p.doi)} ↗</a>` : ""}</li>`).join("")}</ol>` : "";
    return `<article class="fellow-record" data-program="${esc(f.program)}" data-status="${esc(f.status)}" data-cohort="${esc(f.cohort)}"><div class="fellow-portrait"><img src="${esc(image)}" alt="" loading="lazy"></div><div><p class="eyebrow">${esc(f.program)}</p><h3>${esc(f.name)}</h3><p>${esc([f.affiliation,f.country].filter(Boolean).join(" · "))}</p><p>${esc(f.status === "Current fellow" ? t("Current fellow","Mtafiti wa sasa") : f.status === "Alumni" ? t("Alumni","Wahitimu") : t("Status pending","Hali inasubiri"))} · ${t("Cohort","Kundi")}: ${esc(f.cohort||t("pending","inasubiri"))}</p><p>${valid ? `<a href="https://orcid.org/${esc(id)}" target="_blank" rel="noopener noreferrer">ORCID: ${esc(id)} ↗</a>` : `ORCID: ${t("pending","inasubiri")}`}</p><details><summary>${t("View fellow profile","Tazama wasifu")}</summary><dl>${fields.filter(([_,v])=>v).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${publicationList}</details>${pageKey!=="profile"?`<p><a href="${profileHref(fellowKey(f))}">${t("Individual profile page","Ukurasa wa wasifu")} ↗</a></p>`:""}</div></article>`;
  }
  function bindFellowDirectory() {
    const form = $("#fellows-filter"), search = $("#fellows-search"), cards = $$(".fellow-record"), empty = $("#fellows-empty"), count = $("#fellows-count");
    const program = new URLSearchParams(location.search).get("program");
    const select = $("[data-filter=program]", form);
    if (["AMTRIP","TRMTRIP/TAMTRP"].includes(program)) select.value=program;
    const update = () => { const query=search.value.trim().toLowerCase(), filters=$$("[data-filter]",form); let n=0; cards.forEach(c=>{ c.hidden=!(c.textContent.toLowerCase().includes(query) && filters.every(f=>!f.value||c.dataset[f.dataset.filter]===f.value)); if(!c.hidden)n++; }); count.textContent=lang==="sw"?`${n} kati ya ${cards.length} wasifu`:`${n} of ${cards.length} confirmed profiles`; empty.hidden=n>0; };
    form.addEventListener("input",update); form.addEventListener("change",update); form.addEventListener("submit",e=>e.preventDefault()); form.addEventListener("reset",()=>setTimeout(update,0)); update();
    if(location.hash==="#fellows-directory") requestAnimationFrame(()=>$("#fellows-directory").scrollIntoView());
  }

  function renderTraining() {
    const copy = pageCopy("training");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training community")}
          <div class="grid three">
            ${renderInfoCard("Fellows and trainees", "Training activities support emerging investigators and technical teams working in HIV-associated cancer research, pathology, diagnostics, epidemiology, and data systems.")}
            ${renderInfoCard("Mentorship and workshops", "Mentorship, short courses, and workshops support scientific writing, research methods, ethics, biostatistics, bioinformatics, pathology, and laboratory methods.")}
            ${renderInfoCard("Research outputs", "Trainee-associated publications and scholarly outputs are maintained in the consortium publication database.", "publications.html")}
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader(label("trainingAreas"))}
          ${renderThemeGrid(SITE_DATA.trainingAreas)}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${renderFellowDirectory()}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          <div class="grid two">
            ${renderInfoCard(label("studentProjects"), "Student-led projects are organized through ZAMDAPP and its regional training initiatives, including AMTRIP Zambia and TRMTRIP/TAMTRP Tanzania.", "projects.html")}
            ${renderInfoCard(label("mentorshipModel"), "The training model emphasizes mentorship, hands-on research participation, scientific writing, data quality, laboratory and pathology skills, and locally relevant cancer research questions.")}
          </div>
        </div>
      </section>
    `;
  }

  function renderPublications() {
    const t = (en, sw) => lang === "sw" ? sw : en;
    const ordered = SITE_DATA.publications.map((pub, index) => ({pub, index})).sort((a,b) => Number(b.pub.year)-Number(a.pub.year));
    return `
      ${pageHero(pageCopy("publications"))}
      <section class="section publication-directory">
        <div class="section-inner">
          ${renderFilterBar("publications")}
          <p id="publication-count" role="status" aria-live="polite"></p>
          <div id="publication-results">${ordered.map(({pub,index}) => renderEditorialPublication(pub,index)).join("")}</div>
          <p class="empty-state" id="publication-empty" hidden>${esc(label("noResults"))}</p>
        </div>
      </section>`;
  }

  function renderEditorialPublication(pub,index) {
    const ids = publicationIds(pub);
    const doi = /^10\.\d{4,9}\/\S+$/.test(pub.doi || "") ? pub.doi : "";
    const pmid = /^\d+$/.test(ids.pmid) ? ids.pmid : "";
    const pmcid = /^PMC\d+$/i.test(ids.pmcid) ? ids.pmcid : "";
    const t = (en, sw) => lang === "sw" ? sw : en;
    return `<article class="publication-card editorial-citation" data-program="${esc(pub.program)}" data-year="${esc(pub.year)}" data-topic="${esc(pub.topic)}" data-country="${esc(pub.country)}">
      <div class="citation-year">${esc(pub.year)}</div>
      <div class="citation-body">
        <p class="citation-tags">${esc(pub.program)} · ${esc(pub.topic)} · ${esc(pub.country)}</p>
        <h2>${esc(pub.title)}</h2>
        <p class="citation-authors">${esc(pub.authors)}</p>
        <p class="citation-journal">${esc(pub.journal)}</p>
        <div class="citation-actions">
          ${doi ? `<a href="https://doi.org/${esc(doi)}" target="_blank" rel="noopener noreferrer">DOI: ${esc(doi)} ↗</a>` : ""}
          ${pmid ? `<a href="https://pubmed.ncbi.nlm.nih.gov/${esc(pmid)}/" target="_blank" rel="noopener noreferrer">PubMed: ${esc(pmid)} ↗</a>` : ""}
          ${pmcid ? `<a href="https://pmc.ncbi.nlm.nih.gov/articles/${esc(pmcid)}/" target="_blank" rel="noopener noreferrer">PMC: ${esc(pmcid)} ↗</a>` : ""}
          <button type="button" data-citation-export="${index}">${esc(t("Download citation (.txt)","Pakua nukuu (.txt)"))}</button>
        </div>
        ${!doi && !pmid && !pmcid ? `<p class="citation-pending">${esc(t("Article identifiers pending", "Vitambulisho vya makala vinasubiriwa"))}</p>` : ""}
      </div>
    </article>`;
  }

  function renderZamdappInformationSection() {
    return `
      <section class="section section-muted" id="zamdapp-information">
        <div class="section-inner">
          ${sectionHeader(label("zamdappInformation"), label("zamdappInformationIntro"))}
          <div class="grid three">
            ${SITE_DATA.zamdappCategories.map((category) => renderInfoCard(category.title, category.shortDescription, "publications.html")).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderZambiaImageGallery(title = "Zambia Research Site", intro = "University Teaching Hospitals, Cancer Diseases Hospital, and University of Zambia partners support Zambia-based consortium research, training, pathology, diagnostics, and data-focused activities.", className = "section-muted zambia-gallery-section") {
    return renderImageGallery(SITE_DATA.zambiaImages, title, intro, className);
  }

  function renderTanzaniaImageGallery(title = "Tanzania Research Site", intro = "Ocean Road Cancer Institute provides an institutional home for Tanzania-based consortium research, training, oncology, pathology, and translational research activities.", className = "section-muted tanzania-gallery-section") {
    return renderImageGallery(SITE_DATA.tanzaniaImages, title, intro, className);
  }

  function renderImageGallery(images, title, intro, className = "section-muted") {
    return `
      <section class="section ${esc(className)}">
        <div class="section-inner">
          ${sectionHeader(title, intro)}
          <div class="site-image-gallery">
            ${images.map(renderSiteImageCard).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderSiteImageCard(image) {
    return `
      <figure class="site-image-card">
        <img src="${esc(image.src)}" alt="${esc(image.alt)}">
        <figcaption>${esc(image.caption)}</figcaption>
      </figure>
    `;
  }

  function renderProgramImageFeature(image, title, text) {
    return `
      <div class="program-image-feature">
        <figure class="site-image-card program-feature-figure">
          <img src="${esc(image.src)}" alt="${esc(image.alt)}">
          <figcaption>${esc(image.caption)}</figcaption>
        </figure>
        <div>
          <p class="eyebrow">Program Community</p>
          <h2>${esc(title)}</h2>
          <p>${esc(text)}</p>
        </div>
      </div>
    `;
  }

  function renderDataCore() {
    const copy = pageCopy("data-core");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(label("coreFunctions"), copy.note)}
          ${renderThemeGrid(SITE_DATA.dataCoreFunctions)}
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader(label("relatedProjects"))}
          <div class="grid three">${SITE_DATA.projects.filter((project) => project.theme === "Data").map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderPathology() {
    const copy = pageCopy("pathology");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(label("subsections"))}
          ${renderThemeGrid(SITE_DATA.pathologySections)}
        </div>
      </section>
      <section class="section section-muted" id="biobank">
        <div class="section-inner">
          <div class="feature-band">
            <div>
              <p class="eyebrow">${esc(label("biobankResearch"))}</p>
              <h2>${esc(copy.biobankTitle)}</h2>
              <p>${esc(copy.biobankText)}</p>
              <p><a href="project-keaap-kshv-reservoirs.html#zambia-ks-clinic">${lang === "sw" ? "Kliniki ya Kaposi Sarcoma, Zambia" : "Kaposi Sarcoma Clinic, Zambia — pathology and biospecimen storage"}</a></p>
            </div>
            <a class="button button-primary" href="projects.html">${esc(pageCopy("projects").title)}</a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(label("relatedProjects"))}
          <div class="grid three">${SITE_DATA.projects.filter((project) => ["Pathology", "OSSN", "Biobank"].includes(project.theme)).map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderNews() {
    const copy = pageCopy("news");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          <div class="grid three">${SITE_DATA.news.map(renderNewsCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderContact() {
    const sw = lang === "sw";
    const t = (en, kis) => sw ? kis : en;
    const copy = pageCopy("contact");
    const topics = [["General enquiry","Swali la jumla"],["Research collaboration","Ushirikiano wa utafiti"],["AMTRIP fellowship","Mafunzo ya AMTRIP"],["TRMTRIP / TAMTRP fellowship","Mafunzo ya TRMTRIP / TAMTRP"],["Data access enquiry","Ombi la kupata data"],["Biospecimen access enquiry","Ombi la sampuli za kibaolojia"],["Publications","Machapisho"],["Website feedback","Maoni kuhusu tovuti"],["Other","Nyingine"]];
    return `${pageHero({...copy, intro:t("For collaboration, training, publication or program-related inquiries.","Kwa maswali kuhusu ushirikiano, mafunzo, machapisho au programu.")})}
      <section class="section"><div class="section-inner narrow">
        <h2>${t("Send an enquiry","Tuma swali")}</h2>
        <p>${t("Fields marked * are required.","Sehemu zenye * ni lazima.")}</p>
        <form id="consortium-contact" class="contact-form" action="https://formspree.io/f/mdezowbk" method="POST" aria-describedby="contact-privacy">
          <label for="contact-name">${t("Full name","Jina kamili")} *</label>
          <input id="contact-name" name="name" autocomplete="name" required maxlength="150">
          <label for="contact-email">${t("Email address","Barua pepe")} *</label>
          <input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254">
          <label for="contact-org">${t("Institution or organisation","Taasisi au shirika")}</label>
          <input id="contact-org" name="institution" autocomplete="organization" maxlength="200">
          <label for="contact-country">${t("Country","Nchi")}</label>
          <input id="contact-country" name="country" autocomplete="country-name" maxlength="100">
          <label for="contact-topic">${t("Nature of enquiry","Aina ya swali")} *</label>
          <select id="contact-topic" name="topic" required><option value="">${t("Select enquiry type","Chagua aina ya swali")}</option>${topics.map(([en,kis])=>`<option value="${esc(en)}">${esc(t(en,kis))}</option>`).join("")}</select>
          <label for="contact-message">${t("Message","Ujumbe")} *</label>
          <textarea id="contact-message" name="message" rows="6" required maxlength="3000" aria-describedby="contact-privacy"></textarea>
          <input type="hidden" name="_subject" value="KEAAP-ZAMDAPP website enquiry">
          <div hidden><label for="contact-trap">Leave empty</label><input id="contact-trap" name="_gotcha" tabindex="-1" autocomplete="off"></div>
          <p id="contact-privacy">${t("Do not submit patient-identifiable information, medical records, confidential research data or specimens. Your enquiry is transmitted through Formspree, a third-party form service, for the purpose of responding to your message.","Usitume taarifa zinazomtambulisha mgonjwa, rekodi za matibabu, data za siri za utafiti au sampuli. Ujumbe wako unatumwa kupitia Formspree, huduma ya nje, kwa madhumuni ya kujibu swali lako.")} <a href="https://formspree.io/legal/privacy-policy/">${t("Formspree privacy policy","Sera ya faragha ya Formspree")}</a>.</p>
          <label class="checkbox-row" for="contact-consent"><input id="contact-consent" type="checkbox" name="consent" value="yes" required><span>${t("I agree to the use of my submitted information to respond to this enquiry.","Ninakubali taarifa nilizotuma zitumike kujibu swali hili.")} *</span></label>
          <button type="submit" class="button button-primary">${t("Submit enquiry","Tuma swali")}</button>
          <p class="form-status" role="status" aria-live="polite" aria-atomic="true"></p>
        </form>
      </div></section>`;
  }

  function bindContactForm() {
    const form = $("#consortium-contact");
    if (!form || typeof fetch !== "function") return;
    const sw = lang === "sw";
    const button = $("button[type=submit]", form);
    const status = $(".form-status", form);
    let sending = false;
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (sending || !form.reportValidity()) return;
      sending = true;
      button.disabled = true;
      status.textContent = sw ? "Inatuma..." : "Sending enquiry...";
      try {
        const response = await fetch(form.action, {method:"POST", body:new FormData(form), headers:{Accept:"application/json"}});
        if (!response.ok) throw new Error("Submission failed");
        const result = await response.json();
        if (result.ok !== true) throw new Error("Submission not confirmed");
        form.reset();
        status.textContent = sw ? "Asante. Ujumbe wako umepokelewa na huduma ya fomu." : "Thank you. Your enquiry has been accepted by the form service.";
      } catch (error) {
        status.textContent = sw ? "Hatukuweza kuthibitisha utumaji. Ujumbe wako umehifadhiwa kwenye fomu; jaribu tena baadaye." : "We could not confirm submission. Your entries remain in the form. Please try again later; a retry may send a duplicate.";
      } finally {
        sending = false;
        button.disabled = false;
      }
    });
  }

  function renderOrganization() {
    const copy = pageCopy("organization");
    const chart = SITE_DATA.organizationChart;
    const sw = lang === "sw";
    const groups = [
      ["Leadership", sw ? "Uongozi" : "Leadership"],
      ["Governance", sw ? "Utawala" : "Governance"],
      ["Core", sw ? "Vitengo" : "Research cores"],
      ["Project", sw ? "Miradi" : "Research projects"]
    ];
    return `
      ${pageHero(copy)}
      <section class="section organization-directory-section" aria-labelledby="org-directory-heading">
        <div class="section-inner">
          <div class="section-header"><h2 id="org-directory-heading">${esc(copy.directoryTitle)}</h2></div>
          <nav class="org-jump" aria-label="${sw ? "Sehemu za orodha" : "Directory sections"}">
            ${groups.map(([type, title]) => `<a href="#org-${slug(type)}">${esc(title)} <span aria-hidden="true">↓</span></a>`).join("")}
          </nav>
          ${groups.map(([type, title]) => `
            <section class="org-group" id="org-${slug(type)}" aria-labelledby="org-${slug(type)}-title">
              <h3 id="org-${slug(type)}-title" class="org-group-title">${esc(title)}</h3>
              <div class="organization-grid org-${slug(type)}">${chart.sections.filter(section => section.type === type).map(renderOrganizationCard).join("")}</div>
            </section>`).join("")}
        </div>
      </section>
    `;
  }

  function renderOrganizationCard(section) {
    return `
      <article class="card organization-card">
        <p class="tag">${esc(section.type)}</p>
        <h4>${esc(section.title)}</h4>
        <ul>
          ${section.people.map(renderOrganizationPerson).join("")}
        </ul>
      </article>
    `;
  }

  function investigatorProfile(person) {
    const key = slug(person.name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.\s*/i, ""));
    return INVESTIGATOR_PROFILES[key] || {};
  }

  function investigatorMetadata(person) {
    const profile = investigatorProfile(person);
    const affiliation = ({ LSU: "LSU Health New Orleans", UTH: "University Teaching Hospitals", ORCI: "Ocean Road Cancer Institute", CDH: "Cancer Diseases Hospital" })[person.affiliation] || person.affiliation || profile.affiliation;
    const country = profile.country || person.country || "";
    const sw = lang === "sw";
    const id = String(profile.orcid || person.orcid || "").trim().replace(/^https:\/\/orcid\.org\//i, "").toUpperCase();
    const valid = /^\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/.test(id) && (() => {
      const raw = id.replaceAll("-", "");
      let total = 0;
      for (const digit of raw.slice(0, 15)) total = (total + Number(digit)) * 2;
      const check = (12 - total % 11) % 11;
      return raw[15] === (check === 10 ? "X" : String(check));
    })();
    return `<div class="investigator-meta"><span>${esc(affiliation || (sw ? "Taasisi: inasubiri taarifa" : "Affiliation pending"))}</span><span>${esc(sw && country === "United States" ? "Marekani" : country || (sw ? "Nchi: inasubiri taarifa" : "Country pending"))}</span><span class="investigator-orcid">${valid ? `<span class="orcid-symbol" aria-hidden="true">iD</span><a href="https://orcid.org/${esc(id)}" target="_blank" rel="noopener noreferrer">${esc(id)} <span aria-hidden="true">↗</span></a>` : `<span class="orcid-symbol pending" aria-hidden="true">iD</span><span>${sw ? "ORCID: inasubiri" : "ORCID: pending"}</span>`}</span></div>`;
  }

  function renderOrganizationPerson(person) {
    const details = [person.role, person.affiliation].filter(Boolean).join(", ");
    const collective = ["Principal Investigators", "Associate Directors", "Project Leads", "Core Leads", "External Advisory Panel", "Directors"].includes(person.name);
    const image = investigatorProfile(person).image || person.image;
    const initials = person.name.trim().split(/\s+/).map(part => part.charAt(0)).filter(Boolean).slice(0, 3).join("").toUpperCase();
    const placeholder = collective ? `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="24" cy="14" r="5"/><circle cx="10" cy="19" r="3.5"/><circle cx="38" cy="19" r="3.5"/><path d="M14 37v-5a10 10 0 0 1 20 0v5M3 34v-4a7 7 0 0 1 9-7M45 34v-4a7 7 0 0 0-9-7"/></svg>` : esc(initials);
    return `
      <li class="org-person">
        <div class="org-portrait" aria-hidden="true">${image && !image.endsWith("profile-placeholder.svg") ? `<img src="${esc(image)}" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="org-portrait-fallback" hidden>${placeholder}</div>` : placeholder}</div>
        <div class="org-person-details"><strong>${esc(investigatorProfile(person).displayName || person.name)}</strong>
        ${collective ? (details ? `<span>${esc(details)}</span>` : "") : `${person.role ? `<span>${esc(person.role)}</span>` : ""}${investigatorMetadata(person)}`}</div>
      </li>
    `;
  }

  function teamDirectory() {
    const records = Object.entries(INVESTIGATOR_PROFILES).map(([key, profile]) => ({...profile, key, assignments: [], roles: []}));
    const byKey = new Map(records.map(p => [p.key, p]));
    const add = (person, group) => {
      const key = slug(person.name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.\s*/i, ""));
      const p = byKey.get(key);
      if (!p) return;
      if (!p.assignments.includes(group)) p.assignments.push(group);
      if (person.role && !p.roles.includes(person.role)) p.roles.push(person.role);
    };
    const g = SITE_DATA.teamGovernance;
    for (const [key, title] of [["administration", "Administration"], ["zambiaAdministrativeCore", "Zambia Administrative Core"], ["steeringAdvisory", "Steering / Advisory Committee"]]) g[key].forEach(p => add(p,title));
    SITE_DATA.organizationChart.sections.forEach(section => section.people.forEach(p => add(p, section.title)));
    return records.sort((a,b) => a.name.localeCompare(b.name));
  }

  function renderTeam() {
    const sw = lang === "sw";
    const people = teamDirectory();
    const options = (values) => [...new Set(values.filter(Boolean))].sort().map(v => `<option value="${esc(v)}">${esc(sw && v === "United States" ? "Marekani" : v)}</option>`).join("");
    return `
      ${pageHero({eyebrow: sw ? "Watu" : "People", title: sw ? "Timu na Washirika" : "Team and Collaborators", intro: sw ? "Muungano unaunganisha watafiti, wataalamu wa afya, maabara na data, wanafunzi na taasisi washirika nchini Zambia, Tanzania na Marekani." : "The consortium brings together investigators, clinicians, pathologists, laboratory scientists, data specialists, trainees, and institutional partners across Zambia, Tanzania, and the United States."})}
      <section class="section team-directory"><div class="section-inner">
        <h2>${sw ? "Orodha ya watafiti" : "Investigator directory"}</h2>
        <form id="team-filter" class="team-filters" role="search">
          <label>${sw ? "Tafuta" : "Search"}<input name="query" type="search" placeholder="${sw ? "Jina, taasisi au jukumu" : "Name, institution or role"}"></label>
          <label>${sw ? "Nchi" : "Country"}<select name="country"><option value="">${sw ? "Zote" : "All countries"}</option>${options(people.map(p=>p.country))}</select></label>
          <label>${sw ? "Kundi" : "Consortium group"}<select name="group"><option value="">${sw ? "Zote" : "All groups"}</option>${options(people.flatMap(p=>p.assignments))}</select></label>
          <button type="reset">${sw ? "Futa" : "Clear filters"}</button>
        </form>
        <p id="team-count" role="status" aria-live="polite">${people.length} ${sw ? "watafiti" : "people"}</p>
        <div class="team-results">${people.map(renderDirectoryProfile).join("")}</div>
        <p id="team-empty" hidden>${sw ? "Hakuna matokeo." : "No matching profiles. Try another search or clear the filters."}</p>
      </div></section>
      <section class="section section-compact team-institutions"><div class="section-inner"><a class="button button-outline" href="sites.html#partner-institutions">${sw ? "Tazama taasisi washirika" : "Explore partner institutions"}</a></div></section>`;
  }

  function renderDirectoryProfile(p) {
    const initials = p.name.split(/\s+/).map(v=>v[0]).slice(0,3).join("").toUpperCase();
    return `<article class="team-profile" data-key="${esc(p.key)}">
      <div class="team-portrait" aria-hidden="true">${p.image && !p.image.endsWith("profile-placeholder.svg") ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>${esc(initials)}</span>` : esc(initials)}</div>
      <div class="team-profile-info"><h3>${esc(p.displayName || p.name)}</h3>${p.professionalTitle || p.roles.length ? `<p class="team-role">${esc(p.professionalTitle || p.roles.join(" · "))}</p>` : ""}${investigatorMetadata(p)}
        ${p.assignments.length ? `<ul class="team-memberships" aria-label="${lang === "sw" ? "Vikundi" : "Consortium groups"}">${p.assignments.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>` : ""}${renderExtendedInvestigator(p)}${pageKey!=="profile"?`<p><a href="${profileHref(p.key)}">${lang === "sw" ? "Ukurasa wa wasifu" : "Individual profile page"} ↗</a></p>`:""}</div></article>`;
  }

  function renderIndividualProfile() {
    const {investigator:p,fellow:f}=profileRecord(personKey);
    const sw=lang==="sw", name=p?.displayName || p?.name || f?.name || "Researcher";
    const title=p?.professionalTitle || p?.roles?.join(" · ") || "";
    const affiliation=p?.affiliation || f?.affiliation || "";
    return `${pageHero({eyebrow:sw?"Wasifu wa mtafiti":"Researcher profile",title:name,intro:[title,affiliation,p?.country||f?.country].filter(Boolean).join(" · ")})}
    <section class="section team-directory"><div class="section-inner"><p><a href="team.html">${sw?"Orodha ya watafiti":"Investigator directory"}</a>${f?` · <a href="training.html?program=${encodeURIComponent(f.program)}#fellows-directory">${esc(f.program)} ${sw?"Watafiti na wahitimu":"Fellows and Alumni"}</a>`:""}</p>
    ${p?renderDirectoryProfile(p):renderFellowProfile(f)}
    ${p&&f?`<p>${esc(f.program)} · ${sw?"Kundi":"Cohort"}: ${esc(f.cohort||"pending")} · ${esc(f.status||"Status pending")}</p>`:""}
    </div></section>`;
  }

  function renderExtendedInvestigator(p) {
    if (!p.biography && !p.interests?.length && !p.publications?.length) return "";
    const sw = lang === "sw";
    const items = (p.publications || []).filter(x => x.journal);
    const other = (p.publications || []).filter(x => !x.journal);
    const citation = x => `<li><strong>${esc(x.title)}</strong><span>${esc(x.authors)}</span><span><i>${esc(x.journal)}</i>${esc([x.year, x.volume ? x.volume + (x.issue ? `(${x.issue})` : "") : "", x.pages].filter(Boolean).join(" · ") ? " · " + [x.year, x.volume ? x.volume + (x.issue ? `(${x.issue})` : "") : "", x.pages].filter(Boolean).join(" · ") : "")}</span>${x.type !== "Journal article" ? `<span>${esc(x.type)}</span>` : ""}</li>`;
    return `<details class="team-extended"><summary>${sw ? "Wasifu kamili" : "View full profile"}</summary><div class="team-extended-body" lang="en">
      ${p.qualifications ? `<p class="team-qualifications">${esc(p.qualifications)}</p>` : ""}
      ${p.biography ? `<h4>Biography</h4><p>${esc(p.biography)}</p>` : ""}
      ${p.interests?.length ? `<h4>Research interests</h4><ul class="team-interests">${p.interests.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${items.length ? `<h4>Publications and conference abstracts (${items.length})</h4><p class="team-citation-note">Bibliographic details supplied by the investigator; author lists may be incomplete.</p><ol class="team-citations">${items.map(citation).join("")}</ol>` : ""}
      ${other.length ? `<h4>Other research outputs</h4><p class="team-citation-note">Publication status not confirmed.</p><ol class="team-citations">${other.map(citation).join("")}</ol>` : ""}
      </div></details>`;
  }

  function bindTeamDirectory() {
    const form = $("#team-filter");
    const records = teamDirectory();
    const cards = new Map($$(".team-profile").map(c=>[c.dataset.key,c]));
    const normalize = v => String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    function update() {
      const query = normalize(form.elements.query.value).trim().split(/\s+/).filter(Boolean);
      const country = form.elements.country.value;
      const group = form.elements.group.value;
      let count = 0;
      records.forEach(p=>{
        const hay = normalize([p.name,p.displayName,p.professionalTitle,p.affiliation,p.country,p.orcid,...p.roles,...p.assignments,...(p.interests || [])].join(" "));
        const match = query.every(q=>hay.includes(q)) && (!country || p.country === country) && (!group || p.assignments.includes(group));
        cards.get(p.key).hidden = !match;
        if (match) count++;
      });
      $("#team-count").textContent = lang === "sw" ? `${count} kati ya ${records.length} watafiti` : `${count} of ${records.length} people`;
      $("#team-empty").hidden = count !== 0;
    }
    form.addEventListener("submit", e=>e.preventDefault());
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("reset", ()=>setTimeout(update,0));
    update();
  }

  function renderGovernanceProfileCard(person) {
    const image = investigatorProfile(person).image || person.image || "assets/img/profile-placeholder.svg";
    return `
      <article class="card profile-card governance-card">
        <figure>
          <img src="${esc(image)}" alt="${esc(person.name)} profile image">
        </figure>
        <div class="profile-card-body">
          <p class="tag">${esc(person.role)}</p>
          <h3>${esc(person.name)}</h3>
          ${investigatorMetadata(person)}
        </div>
      </article>
    `;
  }

  function renderProgramCard(program) {
    return `
      <article class="card program-card">
        <div class="program-code">${esc(program.name.split(" ")[0].slice(0, 4))}</div>
        <p class="tag">${esc(program.type)}</p>
        <h3>${esc(program.name)}</h3>
        <p><strong>${esc(program.fullName)}</strong></p>
        <p>${esc(program.summary)}</p>
        <a href="${esc(program.page)}">${esc(label("learnMore"))}</a>
      </article>
    `;
  }

  function renderHomeProgramCards() {
    const keaap = SITE_DATA.programs.find((program) => program.id === "keaap");
    const zamdapp = SITE_DATA.programs.find((program) => program.id === "zamdapp");
    const subPrograms = zamdappSubPrograms();
    return [renderKeaapHomeCard(keaap), renderZamdappHomeCard(zamdapp, subPrograms)].join("");
  }

  function renderKeaapHomeCard(program) {
    const projects = program.projectIds.map(id => SITE_DATA.projects.find(project => project.id === id)).filter(Boolean);
    return `
      <article class="card program-card home-program-card">
        <div class="program-code">${esc(program.name.slice(0, 4))}</div>
        <p class="tag">${esc(program.type)}</p>
        <h3>${esc(program.name)}</h3>
        <p><strong>${esc(program.fullName)}</strong></p>
        <p>${esc(program.summary)}</p>
        <div class="sub-programs" aria-label="${esc(label("homeResearchProjects"))}">
          <h4>${esc(label("homeResearchProjects"))}</h4>
          <div>
            ${projects.map(project => {
              const [number, ...title] = project.title.replace(/^KEAAP /, "").split(": ");
              return `<a href="project-${esc(project.id)}.html"><span>${esc(number)}</span><small>${esc(title.join(": "))}</small><em>${esc(label("moreInformation"))}</em></a>`;
            }).join("")}
          </div>
        </div>
        <a href="${esc(program.page)}">${esc(label("learnMore"))}</a>
      </article>
    `;
  }

  function renderZamdappHomeCard(program, subPrograms) {
    return `
      <article class="card program-card home-program-card">
        <div class="program-code">${esc(program.name.slice(0, 4))}</div>
        <p class="tag">${esc(program.type)}</p>
        <h3>${esc(program.name)}</h3>
        <p><strong>${esc(program.fullName)}</strong></p>
        <p>${esc(program.summary)} ${esc(label("zamdappIncludesTraining"))}</p>
        <div class="sub-programs" aria-label="${esc(label("regionalTrainingInitiatives"))}">
          <h4>${esc(label("regionalTrainingInitiatives"))}</h4>
          <div>
            ${subPrograms.map((item) => `<a href="${esc(item.page)}"><span>${esc(item.name)}</span><small>${esc(item.fullName)}</small><em>${esc(label("moreInformation"))}</em></a>`).join("")}
          </div>
        </div>
        <a href="${esc(program.page)}">${esc(label("learnMore"))}</a>
      </article>
    `;
  }

  function renderProgramPanel(program) {
    const projects = SITE_DATA.projects.filter((project) => program.projectIds.includes(project.id));
    const subPrograms = program.id === "zamdapp" ? zamdappSubPrograms() : [];
    return `
      <article class="program-panel" id="${esc(program.id)}">
        <div>
          <p class="eyebrow">${esc(program.type)}</p>
          <h2>${esc(program.name)}</h2>
          <p class="lead">${esc(program.fullName)}</p>
          <p>${esc(program.description)}</p>
          <div class="tag-list">${program.themes.map((theme) => `<span>${esc(theme)}</span>`).join("")}</div>
          ${subPrograms.length ? renderSubProgramLinks(subPrograms) : ""}
          <a class="button button-primary" href="${esc(program.page)}">${esc(label("learnMore"))}</a>
        </div>
        <div class="mini-list">
          <h3>${esc(label("suggestedProjects"))}</h3>
          ${projects.map((project) => `<a href="projects.html#${esc(project.id)}">${esc(project.title)}</a>`).join("")}
        </div>
      </article>
    `;
  }

  function renderSubProgramLinks(subPrograms) {
    return `
      <div class="sub-programs program-sub-programs" aria-label="${esc(label("regionalTrainingInitiatives"))}">
        <h4>${esc(label("regionalTrainingInitiatives"))}</h4>
        <div>
          ${subPrograms.map((item) => `<a href="${esc(item.page)}"><span>${esc(item.name)}</span><small>${esc(item.fullName)}</small><em>${esc(label("moreInformation"))}</em></a>`).join("")}
        </div>
      </div>
    `;
  }

  function renderProjectCard(project) {
    const detailHref = projectPageHref(project);
    return `
      <article class="card project-card" id="${esc(project.id)}" data-program="${esc(project.program)}" data-country="${esc(project.countries.join("|"))}" data-theme="${esc(project.theme)}" data-status="${esc(project.status)}">
        <div class="project-tag-row">
          <span>${esc(project.program)}</span>
          ${project.countries.map((country) => `<span>${esc(country)}</span>`).join("")}
          <span>${esc(project.theme)}</span>
        </div>
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.description)}</p>
        <div class="project-card-footer">
          <p><strong>${esc(label("projectStatus"))}:</strong> ${esc(project.status)}</p>
          <a href="${esc(detailHref)}">${esc(label("viewDetails"))}</a>
        </div>
      </article>
    `;
  }

  function projectPageHref(project) {
    return `project-${project.id}.html`;
  }

  function renderProjectGroups() {
    const copy = pageCopy("projects");
    return projectGroups().map((group) => {
      const projects = SITE_DATA.projects.filter(group.includes);
      if (!projects.length) return "";
      const groupCopy = copy.groups[group.id];
      return `
        <section class="project-group" data-project-group="${esc(group.id)}" aria-labelledby="${esc(group.id)}-heading">
          <div class="project-group-header">
            <p class="eyebrow">${esc(label("projectArea"))}</p>
            <h2 id="${esc(group.id)}-heading">${esc(groupCopy.title)}</h2>
            <p>${esc(groupCopy.intro)}</p>
          </div>
          <div class="grid three">${projects.map(renderProjectCard).join("")}</div>
        </section>
      `;
    }).join("");
  }

  function projectGroups() {
    return [
      { id: "keaap", includes: (project) => project.program === "KEAAP" },
      { id: "zamdapp", includes: (project) => ["zamdapp-ks-art", "zamdapp-ossn-pathology", "pot-pathology"].includes(project.id) },
      { id: "training", includes: (project) => project.program === "AMTRIP" || project.program === "TRMTRIP/TAMTRP" },
      { id: "pathology", includes: (project) => ["ossn-pathology", "biobank-tissue"].includes(project.id) },
      { id: "data", includes: (project) => project.program === "Data Core" }
    ];
  }

  function renderSiteCard(site) {
    return `
      <article class="card image-card">
        <img src="${esc(site.image || "assets/img/site-placeholder.svg")}" alt="${esc(site.imageAlt || label("siteAlt"))}">
        <div class="card-body">
          <h3>${esc(site.country)}</h3>
          <p>${esc(site.summary)}</p>
          <div class="tag-list">${site.programs.map((item) => `<span>${esc(item)}</span>`).join("")}</div>
          <h4>${esc(label("keyInstitutions"))}</h4>
          <ul>${site.institutions.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>
      </article>
    `;
  }

  function renderCollaboratingLogoCard(site) {
    return `
      <article class="card collaborating-logo-card">
        <div class="logo-frame ${site.logos.length > 1 ? "logo-frame-pair" : ""}">
          ${site.logos.map((logo) => `<img src="${esc(logo.src)}" alt="${esc(logo.alt)}">`).join("")}
        </div>
        <div class="card-body">
          <h3>${esc(site.name)}</h3>
          <p>${esc(site.description)}</p>
        </div>
      </article>
    `;
  }

  function renderFellowCard(fellow) {
    return `
      <article class="card profile-card">
        <img src="assets/img/profile-placeholder.svg" alt="${esc(label("profileAlt"))}">
        <div>
          <p class="tag">${esc(fellow.program)}</p>
          <h3>${esc(fellow.name)}</h3>
          <p>${esc(fellow.bio)}</p>
          <dl>
            <dt>${esc(label("country"))}</dt><dd>${esc(fellow.country)}</dd>
            <dt>Period</dt><dd>${esc(fellow.period)}</dd>
            <dt>Area</dt><dd>${esc(fellow.area)}</dd>
            <dt>Output</dt><dd>${esc(fellow.output)}</dd>
            <dt>Role</dt><dd>${esc(fellow.role)}</dd>
          </dl>
        </div>
      </article>
    `;
  }

  function latestPublications(limit) {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const key = pub => {
      const year = Number(pub.year) || 0;
      const match = (pub.journal || "").match(/\b\d{4}\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+(\d{1,2}))?\b/i);
      const month = match ? months.findIndex(m => m.toLowerCase() === match[1].toLowerCase()) + 1 : 0;
      return year * 10000 + month * 100 + (match && match[2] ? Number(match[2]) : 0);
    };
    return [...SITE_DATA.publications].sort((a,b) => key(b)-key(a)).slice(0,limit);
  }

  function renderHomePublication(pub) {
    const url = publicationArticleUrl(pub, publicationIds(pub));
    return `<article class="home-latest-citation">
      <p class="home-citation-meta">${esc(pub.year)} · ${esc(pub.program)}</p>
      <div><h3>${esc(pub.title)}</h3><p>${esc(pub.authors)}</p><p class="home-citation-journal">${esc(pub.journal)}</p>
      ${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(lang === "sw" ? "Soma makala" : "View article")} ↗</a>` : ""}</div></article>`;
  }

  function renderPublicationCard(pub) {
    const ids = publicationIds(pub);
    const articleUrl = publicationArticleUrl(pub, ids);
    return `
      <article class="card publication-card" data-program="${esc(pub.program)}" data-year="${esc(pub.year)}" data-topic="${esc(pub.topic)}" data-country="${esc(pub.country)}">
        <div class="publication-meta"><span>${esc(pub.program)}</span><span>${esc(pub.year)}</span><span>${esc(pub.topic)}</span></div>
        <h3>${esc(pub.title)}</h3>
        <p>${esc(pub.authors)}</p>
        <p>${esc(pub.journal)} | ${esc(pub.country)}</p>
        <dl class="publication-identifiers">
          ${pub.doi ? `<dt>DOI</dt><dd>${esc(pub.doi)}</dd>` : ""}
          ${ids.pmid ? `<dt>PMID</dt><dd>${esc(ids.pmid)}</dd>` : ""}
          ${ids.pmcid ? `<dt>PMCID</dt><dd>${esc(ids.pmcid)}</dd>` : ""}
        </dl>
        <div class="publication-links">
          ${articleUrl ? `<a href="${esc(articleUrl)}" target="_blank" rel="noopener">View Article</a>` : ""}
          <button type="button">${esc(label("exportCitation"))}</button>
        </div>
      </article>
    `;
  }

  function publicationIds(pub) {
    const pubmed = pub.pubmed || "";
    return {
      pmid: pub.pmid || (pubmed.match(/PMID:\s*([0-9]+)/i) || [])[1] || "",
      pmcid: pub.pmcid || (pubmed.match(/PMCID:\s*(PMC[0-9]+)/i) || [])[1] || ""
    };
  }

  function publicationArticleUrl(pub, ids) {
    if (pub.doi && /^10\./.test(pub.doi)) return `https://doi.org/${pub.doi}`;
    if (ids.pmcid) return `https://pmc.ncbi.nlm.nih.gov/articles/${ids.pmcid}/`;
    if (ids.pmid) return `https://pubmed.ncbi.nlm.nih.gov/${ids.pmid}/`;
    return "";
  }

  function renderNewsCard(item) {
    return `
      <article class="card news-card">
        <p class="tag">${esc(item.type)}</p>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.summary)}</p>
        <time>${esc(item.date)}</time>
      </article>
    `;
  }

  function renderInfoCard(title, text, href = "") {
    const inner = `
      <span class="card-accent" aria-hidden="true"></span>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      ${href ? `<a href="${esc(href)}">${esc(label("learnMore"))}</a>` : ""}
    `;
    return `<article class="card info-card">${inner}</article>`;
  }

  function renderThemeGrid(items) {
    return `<div class="theme-grid">${items.map((item) => `<span>${esc(item)}</span>`).join("")}</div>`;
  }

  function renderFilterBar(kind) {
    if (kind === "projects") {
      return `
        <form class="filter-bar project-filter-panel" id="project-filter">
          <div class="filter-intro">
            <h2>${esc(label("projectFilters"))}</h2>
            <p>${esc(label("projectFiltersText"))}</p>
          </div>
          ${searchField("project-search", label("searchProjects"))}
          ${selectField("program", unique(SITE_DATA.projects.map((item) => item.program)))}
          ${selectField("country", unique(SITE_DATA.projects.flatMap((item) => item.countries)))}
          ${selectField("theme", unique(SITE_DATA.projects.map((item) => item.theme)))}
          ${selectField("status", unique(SITE_DATA.projects.map((item) => item.status)))}
          <button type="reset">${esc(label("clear"))}</button>
        </form>
      `;
    }
    return `
      <form class="filter-bar" id="publication-filter">
        ${searchField("publication-search", lang === "sw" ? "Tafuta kichwa, mwandishi, jarida au DOI" : "Search title, author, journal or DOI")}
        ${selectField("program", unique(SITE_DATA.publications.map((item) => item.program)))}
        ${selectField("year", unique(SITE_DATA.publications.map((item) => item.year)).reverse())}
        ${selectField("topic", unique(SITE_DATA.publications.map((item) => item.topic)))}
        ${selectField("country", unique(SITE_DATA.publications.map((item) => item.country)))}
        <button type="reset">${esc(label("clear"))}</button>
      </form>
    `;
  }

  function searchField(id, text = label("search")) {
    return `<label><span>${esc(text)}</span><input id="${esc(id)}" type="search" placeholder="${esc(text)}"></label>`;
  }

  function selectField(name, options) {
    return `
      <label>
        <span>${esc(label(name))}</span>
        <select name="${esc(name)}" data-filter="${esc(name)}">
          <option value="">${esc(label("all"))}</option>
          ${options.map((option) => `<option value="${esc(option)}">${esc(option)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function unique(items) {
    return Array.from(new Set(items)).sort();
  }

  function bindProjectsFilter() {
    const form = $("#project-filter");
    const search = $("#project-search");
    const cards = $$("#project-results .project-card");
    const empty = $("#project-empty");
    const groups = $$("#project-results .project-group");
    bindGenericFilter(form, search, cards, empty, (card, filters, query) => {
      const text = card.textContent.toLowerCase();
      const matchQuery = !query || text.includes(query);
      const matchProgram = !filters.program || card.dataset.program === filters.program;
      const matchCountry = !filters.country || card.dataset.country.includes(filters.country);
      const matchTheme = !filters.theme || card.dataset.theme === filters.theme;
      const matchStatus = !filters.status || card.dataset.status === filters.status;
      return matchQuery && matchProgram && matchCountry && matchTheme && matchStatus;
    }, () => {
      groups.forEach((group) => {
        group.hidden = $$(".project-card", group).every((card) => card.hidden);
      });
    });
  }

  function bindPublicationsFilter() {
    const form = $("#publication-filter");
    const search = $("#publication-search");
    const cards = $$("#publication-results .publication-card");
    const empty = $("#publication-empty");
    const count = $("#publication-count");
    const updateCount = () => {
      const n = cards.filter(card => !card.hidden).length;
      count.textContent = lang === "sw" ? `${n} kati ya ${cards.length} machapisho` : `${n} of ${cards.length} publications`;
    };
    bindGenericFilter(form, search, cards, empty, (card, filters, query) => {
      const text = card.textContent.toLowerCase();
      return (!query || text.includes(query))
        && (!filters.program || card.dataset.program === filters.program)
        && (!filters.year || card.dataset.year === filters.year)
        && (!filters.topic || card.dataset.topic === filters.topic)
        && (!filters.country || card.dataset.country === filters.country);
    }, updateCount);
    form.addEventListener("submit", event => event.preventDefault());
    updateCount();
    $("#publication-results").addEventListener("click", event => {
      const button = event.target.closest("[data-citation-export]");
      if (!button) return;
      const pub = SITE_DATA.publications[Number(button.dataset.citationExport)];
      if (!pub) return;
      const ids = publicationIds(pub);
      const lines = [`${pub.authors}. ${pub.title}. ${pub.journal}.`];
      if (/^10\.\d{4,9}\/\S+$/.test(pub.doi || "")) lines.push(`https://doi.org/${pub.doi}`);
      if (/^\d+$/.test(ids.pmid)) lines.push(`PMID: ${ids.pmid}`);
      if (/^PMC\d+$/i.test(ids.pmcid)) lines.push(`PMCID: ${ids.pmcid}`);
      const url = URL.createObjectURL(new Blob([lines.join("\n") + "\n"], {type:"text/plain;charset=utf-8"}));
      const link = document.createElement("a");
      link.href = url; link.download = `citation-${pub.year}-${button.dataset.citationExport}.txt`;
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function bindGenericFilter(form, search, cards, empty, predicate, afterUpdate = () => {}) {
    const update = () => {
      const filters = Object.fromEntries($$("[data-filter]", form).map((field) => [field.dataset.filter, field.value]));
      const query = search.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const visible = predicate(card, filters, query);
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      afterUpdate();
      empty.hidden = shown > 0;
    };
    form.addEventListener("submit", event => event.preventDefault());
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("reset", () => setTimeout(update, 0));
    update();
  }

  render();
})();
