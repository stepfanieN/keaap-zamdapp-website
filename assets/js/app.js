(function () {
  const pageKey = document.body.dataset.page || "home";
  const personKey = document.body.dataset.person || "";
  const pilotKey = document.body.dataset.pilot || "";
  const fellowKey = f => { const match = Object.entries(INVESTIGATOR_PROFILES).find(([k,p]) => (f.orcid && p.orcid === f.orcid) || p.displayName === f.name || p.name === f.name); return match ? match[0] : slug(f.name); };
  function profileHref(key) { return `profile-${key}.html`; }
  function profileRecord(key) { const investigator = teamDirectory().find(p=>p.key===key); const fellow = (SITE_DATA.fellowDirectory||[]).find(f=>f.approved===true && fellowKey(f)===key); return {investigator,fellow}; }
  const storageKey = "hacc-language";
  const programPageMap = { keaap: "keaap", zamdapp: "zamdapp", amtrip: "amtrip", trmtrip: "trmtrip" };
  const projectPageMap = Object.fromEntries(SITE_DATA.projects.map((project) => [`project-${project.id}`, project.id]));
  let lang = getStoredLanguage();
  let selectedCountry = "Zambia";
  const countryPageMap = Object.fromEntries(SITE_DATA.sites.map(site => ["country-" + slugCountry(site.country), site.country]));
  function slugCountry(value) { return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function countryHref(country) { return `country-${slugCountry(country)}.html`; }
  function countryName(country) { return lang === "sw" && country === "United States" ? "Marekani" : country; }
  function countrySummary(site) {
    const sw = {
      Zambia: "Shughuli nchini Zambia zinajumuisha utafiti wa kliniki, patholojia, uchunguzi, maabara, epidemiolojia na uchambuzi wa data kuhusu saratani zinazohusiana na VVU.",
      Tanzania: "Shughuli nchini Tanzania zinajumuisha utafiti wa Kaposi sarcoma, ushirikiano katika onkolojia, patholojia, uchunguzi, mafunzo na utafiti wa kutafsiri matokeo ya kisayansi katika huduma.",
      "United States": "Taasisi washirika nchini Marekani zinashirikiana katika usanifu wa utafiti, mafunzo, sayansi ya maabara, onkolojia ya virusi, patholojia, jenomiki ya saratani, biostatistiki, mifumo ya data, ushauri na usambazaji wa maarifa ya kisayansi."
    };
    return lang === "sw" ? sw[site.country] || site.summary : site.summary;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
  function safeHref(value) {
    const raw = String(value ?? "");
    if (!raw || /[\s\\\u0000-\u001f\u007f]/.test(raw) || raw.startsWith("//")) return "#";
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
      try {
        const url = new URL(raw);
        if (url.protocol !== "https:" || url.username || url.password) return "#";
      } catch { return "#"; }
    } else if (raw.startsWith("/")) return "#";
    return esc(raw);
  }
  const slug = (value) => String(value).toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-|-$/g, "");

  function getStoredLanguage() {
    try {
      // Clear the former persistent preference, retaining only this tab’s session preference.
      localStorage.removeItem(storageKey);
      const stored = sessionStorage.getItem(storageKey);
      return ["en", "sw"].includes(stored) ? stored : "en";
    } catch {
      return "en";
    }
  }

  function saveLanguage(next) {
    try { sessionStorage.setItem(storageKey, next); } catch {}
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
    if (!["en", "sw"].includes(nextLang)) return;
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
    if (Object.hasOwn(SITE_POLICIES, pageKey)) return `${SITE_POLICIES[pageKey][lang].title} | ${copy.siteTitle}`;
    if (pageKey === "pilot-detail") return `${pilotProjects().find(p=>p.id===pilotKey)?.title || "KEAAP Pilot Study"} | ${copy.siteTitle}`;
    if (["pilot-projects","amtrip-pilot-projects"].includes(pageKey)) return `${pilotDirectoryTitle(pilotDirectoryProgram())} | ${copy.siteTitle}`;
    if (pageKey === "profile") { const {investigator:p,fellow:f}=profileRecord(personKey); return `${p?.displayName || p?.name || f?.displayName || f?.name || "Researcher"} | ${copy.siteTitle}`; }
    if (Object.hasOwn(countryPageMap, pageKey)) return `${countryName(countryPageMap[pageKey])} | ${copy.siteTitle}`;
    const active = copy.nav.find((item) => item[2] === pageKey);
    if (active && pageKey !== "home") return `${active[0]} | ${copy.siteTitle}`;
    if (Object.hasOwn(programPageMap, pageKey)) {
      const program = SITE_DATA.programs.find((item) => item.id === programPageMap[pageKey]);
      return `${program.name} | ${copy.siteTitle}`;
    }
    if (Object.hasOwn(projectPageMap, pageKey)) {
      const project = SITE_DATA.projects.find((item) => item.id === projectPageMap[pageKey]);
      return `${project.title} | ${copy.siteTitle}`;
    }
    const page = copy.pages[pageKey];
    if (page && pageKey !== "home") return `${page.title} | ${copy.siteTitle}`;
    return pageKey === "home" && lang === "en" ? `HACRC | ${copy.siteTitle}` : copy.siteTitle;
  }

  function renderHeader() {
    const copy = i18n();
    const sw = lang === "sw";
    const links = Object.fromEntries(copy.nav.map(([text, href, key]) => [key, [text, href, key]]));
    const extra = (text, href, key) => [text, href, key];
    const groups = [
      [sw ? "Kuhusu" : "About", [links.about, links.organization, links.sites, ...SITE_DATA.sites.map(site => extra(countryName(site.country), countryHref(site.country), "country-" + slugCountry(site.country)))]],
      [sw ? "Utafiti" : "Research", [links.projects, extra(sw ? "Miradi ya Majaribio ya KEAAP" : "KEAAP Pilot Projects", "pilot-projects.html", "pilot-projects"), extra(sw ? "Miradi ya Majaribio ya AMTRIP" : "AMTRIP Pilot Projects", "amtrip-pilot-projects.html", "amtrip-pilot-projects"), links.facilities, extra(sw ? "Patholojia" : "Pathology", "pathology.html", "pathology"), extra(sw ? "Data na Biostatistiki" : "Data & Biostatistics", "data-core.html", "data-core")]],
      [sw ? "Programu" : "Programs", [links.programs, ...SITE_DATA.programs.map(p => extra(p.name, p.page, p.id))]],
      [sw ? "Watu" : "People", [extra(sw ? "Timu" : "Team", "team.html", "team"), links.training, extra(sw ? "Watafiti na wahitimu" : "Fellows and Alumni", "training.html#fellows-directory", "fellows")]],
      [sw ? "Rasilimali" : "Resources", [links.news, links.contact]]
    ];
    const link = ([text, href, key]) => `<a class="nav-link ${navItemActive(key) ? "is-active" : ""}" ${pageKey === key ? 'aria-current="page"' : ''} href="${safeHref(href)}">${esc(text)}</a>`;
    const group = ([name, items], i) => `<div class="nav-group"><button type="button" class="nav-group-toggle ${items.some(item => navItemActive(item[2])) ? 'is-active' : ''}" aria-expanded="false" aria-controls="nav-panel-${i}">${esc(name)}<span class="nav-chevron" aria-hidden="true"></span></button><div class="nav-panel" id="nav-panel-${i}" hidden>${items.map(link).join("")}</div></div>`;
    const header = $("#site-header");
    header.classList.add("swiss-header");
    header.innerHTML = `
      <div class="header-utility"><div class="header-utility-inner"><span class="header-region">${sw ? "Zambia · Tanzania · Marekani" : "Zambia · Tanzania · United States"}</span><div class="language-toggle" role="group" aria-label="${esc(label("language"))}"><button type="button" data-lang="en" aria-label="EN — English" aria-pressed="${lang === "en"}">EN</button><button type="button" data-lang="sw" aria-label="SW — Kiswahili" aria-pressed="${lang === "sw"}">SW</button></div></div></div>
      <div class="header-inner">
        <a class="brand" href="index.html" aria-label="${esc(copy.siteTitle)}"><span class="brand-mark" aria-hidden="true"></span><span class="sr-only">${esc(copy.siteTitle)}</span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">${esc(label("menu"))}</span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="${esc(label("primaryNav"))}">${link(links.home)}${groups.slice(0,4).map(group).join("")}${link(links.publications)}${link(links.contact)}</nav>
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
    if (pageKey === "pilot-detail" && key === (pilotParent(pilotProjects().find(p=>p.id===pilotKey))?.program==="AMTRIP"?"amtrip-pilot-projects":"pilot-projects")) return true;
    if (key === "projects" && Object.hasOwn(projectPageMap, pageKey)) return true;
    if (key === "programs" && Object.hasOwn(programPageMap, pageKey)) return true;
    return false;
  }

  function renderFooter() {
    const copy = i18n();
    const sw = lang === "sw";
    const footerNotes = [copy.footer.disclaimer, copy.footer.funding].filter(Boolean);
    const links = Object.fromEntries(copy.nav.map(([text, href, key]) => [key, [text, href]]));
    const item = ([text, href]) => `<li><a href="${safeHref(href)}">${esc(text)}</a></li>`;
    const funding = SITE_DATA.nihFunding;
    const footer = $("#site-footer");
    footer.classList.add("swiss-footer");
    footer.innerHTML = `
      <div class="footer-inner footer-wrap">
        <div class="footer-brand"><a href="index.html"><strong>${esc(copy.siteTitle)}</strong></a>${copy.reviewNote ? `<p class="review-note">${esc(copy.reviewNote)}</p>` : ""}</div>
        <nav aria-label="${esc(copy.footer.quickLinks)}"><h2>${esc(copy.footer.quickLinks)}</h2><ul>${copy.nav.slice(1).filter(([text,href,key]) => !["programs","contact"].includes(key)).map(([text,href]) => item([text,href])).join("")}${item([sw ? 'Orodha ya timu ya utafiti' : 'Research Team Directory','team.html'])}${item([sw ? 'Taasisi washirika' : 'Partner institutions','sites.html#partner-institutions'])}</ul></nav>
        <nav aria-label="${esc(copy.footer.programs)}"><h2>${esc(copy.footer.programs)}</h2><ul>${SITE_DATA.programs.map(p=>item([p.name,p.page])).join("")}${item([sw ? 'Watafiti na wahitimu' : 'Fellows and Alumni','training.html#fellows-directory'])}</ul></nav>
        <div><h2>${sw ? 'Mawasiliano' : 'Contact'}</h2><p>${sw ? 'Zambia · Tanzania · Marekani' : 'Zambia · Tanzania · United States'}</p><p><a href="contact.html">${sw ? 'Wasiliana na muungano' : 'Contact the consortium'} <span aria-hidden="true">↗</span></a></p></div>
      </div>
      <section class="footer-funding footer-wrap"><h2>${sw ? 'Ufadhili wa utafiti' : 'Research funding'}</h2><p>${sw ? 'Shughuli za utafiti na mafunzo zimeungwa mkono kupitia programu zinazofadhiliwa na NIH.' : 'Research and training activities have been supported through NIH-funded programs.'}</p><ul>${funding.programs.map(p=>`<li><strong>${esc(p.acronym)}</strong><span>${esc(p.award)} · ${esc(p.duration)}</span></li>`).join("")}</ul><p><a href="about.html#nih-funding">${sw ? 'Maelezo ya ufadhili' : 'Full funding and institutional context'} <span aria-hidden="true">↗</span></a></p>${footerNotes.map(note=>`<p>${esc(note)}</p>`).join("")}</section>
      <nav class="footer-policy-nav footer-wrap" aria-label="${sw ? 'Sera za tovuti' : 'Website policies'}"><ul>${Object.entries(SITE_POLICIES).map(([key, policy]) => `<li><a href="${key}.html" ${pageKey===key?'aria-current="page"':''}>${esc(policy[lang].title)}</a></li>`).join("")}</ul></nav>
      <div class="footer-bottom footer-wrap"><span>© ${new Date().getFullYear()} ${sw ? "Muungano" : "Research Consortium"}</span><a href="#site-header">${sw ? 'Rudi juu' : 'Back to top'} <span aria-hidden="true">↑</span></a></div>`;
  }

  function renderMain() {
    const main = $("#main");
    if (pageKey === "profile") { main.innerHTML = renderIndividualProfile(); $$("details", main).forEach(d=>d.open=true); }
    else if (Object.hasOwn(SITE_POLICIES, pageKey)) main.innerHTML = renderPolicy();
    else if (pageKey === "home") { main.innerHTML = renderHome(); bindResearchNetwork(); }
    else if (Object.hasOwn(countryPageMap, pageKey)) main.innerHTML = renderCountryPortfolio(countryPageMap[pageKey]);
    else if (pageKey === "about") {
      main.innerHTML = renderAbout();
      bindAboutSpotlight();
    }
    else if (["pilot-projects","amtrip-pilot-projects"].includes(pageKey)) { main.innerHTML = renderPilotProjects(pilotDirectoryProgram()); bindPilotProjects(); }
    else if (pageKey === "pilot-detail") main.innerHTML = renderPilotDetail(pilotKey);
    else if (pageKey === "programs") main.innerHTML = renderPrograms();
    else if (pageKey === "amtrip") main.innerHTML = renderAmtripPage();
    else if (pageKey === "trmtrip") main.innerHTML = renderTrmtripPage();
    else if (Object.hasOwn(programPageMap, pageKey)) main.innerHTML = renderProgramDetail(programPageMap[pageKey]);
    else if (Object.hasOwn(projectPageMap, pageKey)) main.innerHTML = renderProjectDetailPage(projectPageMap[pageKey]);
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
          <h1>${esc(copy.title)}</h1>
          ${copy.intro ? `<p class="lead">${esc(copy.intro)}</p>` : ""}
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
    const themeSw = {"Kaposi sarcoma":"Kaposi sarcoma","Ocular surface squamous neoplasia":"Neoplasia ya seli bapa kwenye uso wa jicho (OSSN)","HIV-associated malignancies":"Saratani zinazohusiana na VVU","Viral oncology":"Onkolojia ya virusi","Pathology and diagnostics":"Patholojia na uchunguzi","Cancer epidemiology":"Epidemiolojia ya saratani","Biostatistics and data management":"Biostatistiki na usimamizi wa data","Biobanking and tissue research":"Uhifadhi wa sampuli na utafiti wa tishu","Training and mentorship":"Mafunzo na ushauri"};
    return `<div class="home-theme-domains">${domains.map(domain => `<section class="home-theme-domain"><h3>${esc(lang === "sw" ? domain.sw : domain.en)}</h3><ul role="list">${domain.themes.filter(theme => SITE_DATA.themes.includes(theme)).map(theme => `<li>${esc(lang === "sw" ? themeSw[theme] || theme : theme)}</li>`).join("")}</ul></section>`).join("")}</div>`;
  }

  function portfolioLabels() {
    return lang === "sw" ? ["Programu", "Miradi", "Timu ya utafiti na wahitimu", "Taasisi na miundombinu"] : ["Programs", "Projects", "Research team & fellows", "Institutions & facilities"];
  }

  function renderResearchNetwork() {
    const sw = lang === "sw";
    const nodes = [["Zambia","bottom"],["Tanzania","bottom"],["United States","top"]];
    const labelList = portfolioLabels();
    const anchors = ["programs","projects","people","institutions"];
    return `<section id="research-network" class="cs-section cs-network" aria-labelledby="network-heading"><div class="cs-wrap">
      <h2 class="sr-only" id="network-heading">${sw ? "Nchi washirika" : "Partner countries"}</h2>
      <div class="cs-network-grid"><div class="cs-triangle" aria-label="${sw ? "Nchi washirika" : "Partner countries"}">
        ${nodes.map(([country,pos])=>`<a class="cs-node cs-node-${pos}" data-country-node="${esc(country)}" href="${countryHref(country)}" aria-controls="country-portfolio"><span class="cs-node-name">${esc(countryName(country))}</span><span aria-hidden="true">↗</span></a>`).join("")}
      </div><div class="cs-network-panel" id="country-portfolio" hidden aria-label="${sw ? "Shughuli za utafiti" : "Research portfolio"}">
        <p class="sr-only" id="network-selection" role="status" aria-live="polite">${esc(countryName(selectedCountry))}</p>
        ${SITE_DATA.sites.map(site=>`<div class="cs-portfolio-panel" data-country-panel="${esc(site.country)}" ${site.country!==selectedCountry?'hidden':''}><p class="cs-portfolio-summary"><a class="cs-text-link" href="${countryHref(site.country)}">${esc(countryName(site.country))} ↗</a></p><div class="cs-portfolio-links">${anchors.map((id,i)=>`<a href="${countryHref(site.country)}#${id}">${esc(labelList[i])}<span aria-hidden="true">→</span></a>`).join("")}</div></div>`).join("")}
      </div></div>
    </div></section>`;
  }

  function bindResearchNetwork() {
    const nodes = $$("[data-country-node]");
    nodes.forEach(node => node.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      selectedCountry = node.dataset.countryNode;
      $("#country-portfolio").hidden = false;
      nodes.forEach(n => n.dataset.countryNode === selectedCountry ? n.setAttribute("aria-current", "true") : n.removeAttribute("aria-current"));
      $$("[data-country-panel]").forEach(panel => { panel.hidden = panel.dataset.countryPanel !== selectedCountry; });
      $("#network-selection").textContent = countryName(selectedCountry);
    }));
  }

  function renderUsResearchTeam() {
    const sw = lang === "sw", team = SITE_DATA.usResearchTeam;
    const labels = sw ? {title:"Timu ya utafiti na maabara ya Marekani",institution:"LSU Health New Orleans",labs:"Maabara za utafiti",ops:"Usimamizi wa maabara",research:"Watafiti na vitengo vya utafiti",governance:"Bodi ya ushauri",source:"Utafiti wa LSU",profile:"Wasifu"} : {title:"U.S. Research & Laboratory Team",institution:"LSU Health New Orleans",labs:"Laboratory research",ops:"Laboratory operations",research:"Research and core collaborators",governance:"Advisory Board",source:"LSU research profile",profile:"View profile"};
    const person = (record, kind) => {
      const p = INVESTIGATOR_PROFILES[record.key];
      const name = p.displayName || p.name;
      return `<article class="us-team-card us-team-${kind}" data-us-person="${esc(record.key)}">
        <div class="us-team-card-head">${p.image ? `<img class="us-team-photo" src="${esc(p.image)}" alt="" loading="lazy">` : ""}
        <div><h4><a href="${profileHref(record.key)}">${esc(name)} <span aria-hidden="true">↗</span></a></h4><p class="us-team-role" lang="en">${esc(record.role)}</p>${kind==="advisor"?`<p class="us-team-affiliation" lang="en">${esc(p.affiliation)}</p>`:""}</div></div>
        ${record.focus.length ? `<ul class="us-team-focus" lang="en">${record.focus.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>` : ""}
        ${record.source ? `<p class="us-team-source"><a href="${safeHref(record.source)}" target="_blank" rel="noopener noreferrer">${labels.source} ↗</a></p>` : ""}
      </article>`;
    };
    return `<section id="us-research-team" class="cs-section us-research-team" aria-labelledby="us-team-title"><div class="cs-wrap">
      <div class="cs-heading"><h2 id="us-team-title">${labels.title}</h2></div>
      <div class="us-team-map">
        <div class="us-team-hub"><p>${labels.institution}</p><h3>${labels.labs}</h3></div>
        <div class="us-team-branches">${team.labs.map(r=>person(r,"lead")).join("")}</div>
        <div class="us-team-operations"><h3>${labels.ops}</h3>${person(team.operations,"manager")}</div>
      </div>
      <div class="us-team-related"><h3>${labels.research}</h3><div class="us-team-related-grid">${team.research.map(r=>person(r,"collaborator")).join("")}</div></div>
      <div class="us-team-related"><h3>${labels.governance}</h3><div class="us-team-related-grid">${team.governance.map(r=>person(r,"advisor")).join("")}</div></div>
    </div></section>`;
  }

  function renderCountryPortfolio(country) {
    const sw = lang === "sw", site = SITE_DATA.sites.find(s=>s.country===country);
    const labels = portfolioLabels();
    const programs = SITE_DATA.programs.filter(p=>p.countries.includes(country));
    const projects = SITE_DATA.projects.filter(p=>p.countries.includes(country));
    const people = teamDirectory().filter(p=>p.country===country);
    const fellowRecords = (SITE_DATA.fellowDirectory||[]).filter(f=>f.approved===true && f.country===country);
    const mergedPeople = new Map(people.map(p=>[p.key,{name:p.displayName||p.name,detail:p.professionalTitle||p.roles.join(" · "),affiliation:p.affiliation}]));
    fellowRecords.forEach(f=>{const key=fellowKey(f); if(!mergedPeople.has(key)) mergedPeople.set(key,{name:f.name,detail:f.program,affiliation:f.affiliation}); else {const p=mergedPeople.get(key); p.detail=[p.detail,[f.program,f.status==="Alumni"?"Alumni":f.status==="Current fellow"?"Current fellow":""].filter(Boolean).join(" ")].filter(Boolean).join(" · ");}});
    const facilities = SITE_DATA.labFacilities.filter(f=>f.location.includes(country)||f.location==="Cross-site");
    const rows=(items,render)=>`<ul class="cs-directory-list">${items.map(render).join("")}</ul>`;
    const linkRow=(href,title,detail="",extra="")=>`<li><a href="${safeHref(href)}">${esc(title)} <span aria-hidden="true">→</span></a>${detail?`<p lang="en">${esc(detail)}</p>`:""}${extra?`<p class="cs-caption" lang="en">${esc(extra)}</p>`:""}</li>`;
    const section=(id,title,html)=>`<section id="${id}" class="cs-section"><div class="cs-wrap"><div class="cs-heading"><h2>${esc(title)}</h2></div>${html}</div></section>`;
    return `<div class="cs-country-page"><section class="cs-country-hero"><div class="cs-wrap"><p class="cs-caption"><a href="index.html#research-network">${sw?"Mtandao wa utafiti":"Research network"}</a></p>${reviewBanner()}<h1>${esc(countryName(country))}</h1><p>${esc(countrySummary(site))}</p><nav class="cs-country-jump" aria-label="${sw?"Sehemu za ukurasa":"On this page"}">${["programs","projects","people","institutions"].map((id,i)=>`<a href="#${id}">${esc(labels[i])}</a>`).join("")}${country==="United States"?'<a href="#us-research-team">'+(sw?"Timu ya maabara":"Laboratory team")+'</a>':""}</nav></div></section>
      ${country==="United States"?renderUsResearchTeam():""}
      ${section("programs",labels[0],rows(programs,p=>linkRow(p.page,p.name,p.fullName,p.countries.map(countryName).join(" · "))))}
      ${section("projects",labels[1],rows(projects,p=>linkRow(projectPageHref(p),p.title,"",p.countries.map(countryName).join(" · ")))+ (["Zambia","Tanzania"].includes(country)?`<p class="pilot-country-link"><a class="cs-text-link" href="pilot-projects.html?scope=${slugCountry(country)}">${esc(lang==="sw"?"Miradi ya majaribio ya KEAAP nchini "+country:country+"-only KEAAP pilot projects")} →</a> · <a class="cs-text-link" href="pilot-projects.html?scope=joint">${sw?"Miradi ya pamoja":"Joint Zambia–Tanzania pilots"} →</a></p>`:""))}
      ${section("people",labels[2],mergedPeople.size?rows([...mergedPeople],([key,p])=>linkRow(profileHref(key),p.name,p.detail,p.affiliation)):`<p>${sw?"Hakuna wasifu uliorodheshwa kwa sasa.":"No profiles currently listed for this country."}</p>`)}
      ${section("institutions",labels[3],`<div class="cs-institution-grid"><div><h3>${sw?"Taasisi washirika":"Partner institutions"}</h3>${rows(site.institutions,name=>`<li lang="en">${esc(name)}</li>`)}<a class="cs-text-link" href="sites.html#site-${slugCountry(country)}">${sw?"Maelezo ya maeneo":"View site details"} →</a></div><div><h3>${sw?"Miundombinu ya utafiti":"Research facilities"}</h3>${rows(facilities,f=>`<li lang="en"><strong>${esc(f.name)}</strong><p>${esc(f.location)}</p></li>`)}<a class="cs-text-link" href="facilities.html">${sw?"Maelezo ya miundombinu":"View facility details"} →</a></div></div>`)}
    </div>`;
  }

  // Home dashboard: counts are derived from the public, structured site directories.
  // Do not count overlapping groups as disjoint people or interpret listed records as complete output.
  function publicationDateParts(pub) {
    const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const match=(pub.journal||"").match(/\b(\d{4})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+(\d{1,2}))?\b/i);
    const year=Number(pub.year)||0;
    const month=match&&Number(match[1])===year?months.findIndex(m=>m.toLowerCase()===match[2].toLowerCase())+1:0;
    const day=month&&match[3]&&Number(match[3])>=1&&Number(match[3])<=31?Number(match[3]):0;
    const iso=[String(year),month?String(month).padStart(2,"0"):"",day?String(day).padStart(2,"0"):""].filter(Boolean).join("-");
    const localized=month?(lang==="sw"?["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"]:months)[month-1].toUpperCase():"";
    return {year,month,day,iso,display:[day||"",localized].filter(Boolean).join(" "),key:year*10000+month*100+day};
  }

  function renderHomeEditorialPublication(pub) {
    const sw=lang==="sw", date=publicationDateParts(pub), url=publicationArticleUrl(pub,publicationIds(pub));
    const art={
      "10.1128/jvi.01043-26":{file:"publication-ebv-humoral.webp",alt:sw?"Taswira ya kisanaa ya kingamwili na peptidi za protini":"Conceptual blue glass illustration of antibody recognition of viral peptide motifs"},
      "10.1093/infdis/jiag560":{file:"publication-kshv-reservoirs.webp",alt:sw?"Taswira ya kisanaa ya DNA ya virusi ndani ya viini vya seli":"Conceptual blue glass illustration of viral DNA concealed within tissue cell nuclei"}
    }[String(pub.doi||"").trim().toLowerCase()];
    return `<article class="cs-publication${art?"":" cs-publication-no-art"}">
      <time class="cs-publication-date" datetime="${esc(date.iso)}">${date.display?`<span>${esc(date.display)}</span>`:""}<span>${esc(date.year)}</span></time>
      ${art?`<figure class="cs-publication-art"><img width="1000" height="563" src="assets/img/${art.file}" alt="${esc(art.alt)}" loading="lazy" decoding="async"><figcaption>${sw?"Taswira ya kisanaa":"Conceptual illustration"}</figcaption></figure>`:""}
      <div class="cs-publication-copy" lang="en"><h3>${esc(pub.title)}</h3><p class="cs-journal">${esc(pub.journal)}</p></div>
      ${url?`<a class="cs-text-link cs-article-link" href="${safeHref(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc((sw?"Soma makala: ":"View article: ")+pub.title)}">${sw?"Soma makala":"View article"} <span aria-hidden="true">↗</span></a>`:''}
    </article>`;
  }

  function homeStatistics() {
    const publications=SITE_DATA.publications;
    const people=teamDirectory();
    const fellows=(SITE_DATA.fellowDirectory||[]).filter(f=>f.approved===true&&f.name&&["AMTRIP","TRMTRIP/TAMTRP"].includes(f.program));
    const knownYears=publications.map(p=>Number(p.year)).filter(y=>Number.isInteger(y)&&y>=1900&&y<=2100);
    const programmeCounts=[...new Set(publications.map(p=>p.program||"Not specified"))].map(program=>({program,count:publications.filter(p=>(p.program||"Not specified")===program).length})).sort((a,b)=>b.count-a.count||a.program.localeCompare(b.program));
    const firstYear=knownYears.length?Math.min(...knownYears):0,lastYear=knownYears.length?Math.max(...knownYears):0;
    const years=firstYear?Array.from({length:lastYear-firstYear+1},(_,i)=>({year:firstYear+i,count:knownYears.filter(y=>y===firstYear+i).length})):[];
    const countries=SITE_DATA.sites.map(s=>({name:s.country,count:people.filter(p=>p.country===s.country).length}));
    const unassigned=people.length-countries.reduce((s,c)=>s+c.count,0);
    const statuses=[{key:"Current fellow",count:fellows.filter(f=>f.status==="Current fellow").length},{key:"Alumni",count:fellows.filter(f=>f.status==="Alumni").length},{key:"Not specified",count:fellows.filter(f=>!["Current fellow","Alumni"].includes(f.status)).length}];
    return {publications:publications.length,programmeCounts,people:people.length,fellows:fellows.length,partnerCountries:SITE_DATA.sites.length,years,lastYear,latestYearCount:years[years.length-1]?.count||0,unknownYears:publications.length-knownYears.length,countries,unassigned,statuses,
      platforms:SITE_DATA.programs.length,projectAreas:projectGroups().length,pilots:pilotProjects().filter(p=>p.approved===true).length,
      facilityGroups:SITE_DATA.labFacilities.length,advisors:SITE_DATA.teamGovernance.advisoryBoard.length,trainingAreas:SITE_DATA.trainingAreas.length};
  }

  function renderHomeStatistics() {
    const s=homeStatistics(),sw=lang==="sw",t=(en,swahili)=>sw?swahili:en;
    const headline=[
      [s.publications,t("Publication records","Rekodi za machapisho"),"publications.html"],
      [s.people,t("Researcher & advisor profiles","Wasifu wa watafiti na washauri"),"team.html"],
      [s.fellows,t("Fellows & alumni listed","Watafiti na wahitimu walioorodheshwa"),"training.html#fellows-directory"],
      [s.partnerCountries,t("Partner countries","Nchi washirika"),"sites.html"]
    ];
    const portfolio=[
      [s.platforms,t("Research & training programmes","Programu za utafiti na mafunzo"),"programs.html"],
      [s.projectAreas,t("Structured project areas","Maeneo ya miradi"),"projects.html"],
      [s.pilots,t("Publicly listed pilot studies","Miradi ya majaribio iliyoorodheshwa"),"projects.html"],
      [s.facilityGroups,t("Facility & core listings","Maabara na vitengo"),"facilities.html"],
      [s.advisors,t("Advisory Board members","Wajumbe wa Bodi ya Ushauri"),"team.html"],
      [s.trainingAreas,t("Listed training areas","Maeneo ya mafunzo yaliyoorodheshwa"),"training.html"]
    ];
    const metric=([value,text,href])=>`<a href="${safeHref(href)}" class="cs-metric"><strong>${value}</strong><span>${esc(text)} <span class="cs-stat-arrow" aria-hidden="true">↗</span></span></a>`;
    // Native meter elements give proportional, bounded bars without inline styles or inaccessible images.
    // Vertical bars use repeated flex units with the same maximum, so their heights reflect counts exactly.
    const max=Math.max(1,...s.years.map(y=>y.count));
    const yearBars=s.years.map(({year,count})=>`<li class="cs-year-bar" data-year="${year}" data-count="${count}"><div class="cs-bar-column" aria-hidden="true">${Array.from({length:max},(_,i)=>`<span class="${i<count?"cs-bar-filled":"cs-bar-empty"}">${i===count-1?`<b>${count}</b>`:""}</span>`).join("")}${count===0?'<b class="cs-zero">0</b>':''}</div><span class="cs-year-label">${year}</span><span class="cs-stat-sr">${count} ${t("publication records","rekodi za machapisho")}</span></li>`).join("");
    const countries=[...s.countries,...(s.unassigned?[{name:"Other / not specified",count:s.unassigned}]:[])];
    const countryRows=countries.map(c=>`<li class="cs-country-stat"><div>${s.countries.some(x=>x.name===c.name)?`<a href="${countryHref(c.name)}">${esc(countryName(c.name))}</a>`:`<span>${t("Other / not specified","Nyingine / haijabainishwa")}</span>`}<strong>${c.count}</strong></div><meter min="0" max="${Math.max(s.people,1)}" value="${c.count}" aria-label="${esc(countryName(c.name)+": "+c.count+" / "+s.people)}"></meter></li>`).join("");
    const statusLabels=[t("Current","Wa sasa"),t("Alumni","Wahitimu"),t("Status unspecified","Hali haijabainishwa")];
    return `<section class="cs-section cs-metrics cs-data-dashboard" id="consortium-statistics" aria-labelledby="consortium-statistics-title"><div class="cs-wrap">
      <header class="cs-stat-heading"><div><h2 id="consortium-statistics-title">${t("The consortium in numbers","Muungano kwa takwimu")}</h2><p>${t("Research, collaboration and capacity building","Utafiti, ushirikiano na kujenga uwezo")}</p></div><span class="cs-stat-scope">${t("Public website records","Rekodi za tovuti ya umma")}</span></header>
      <div class="cs-metric-grid cs-headline-metrics">${headline.map(metric).join("")}</div>
      <div class="cs-stat-panels">
        <section class="cs-stat-panel cs-publication-panel" aria-labelledby="cs-year-heading">
          <div class="cs-panel-heading"><h3 id="cs-year-heading">${t("Scientific output","Machapisho ya kisayansi")}</h3><a class="cs-text-link" href="publications.html">${t("Publications","Machapisho")} <span aria-hidden="true">↗</span></a></div>
          <p class="cs-panel-subtitle">${t("Publication records by year","Rekodi za machapisho kwa mwaka")}</p>
          <div class="cs-year-summary"><strong>${s.latestYearCount}</strong><span>${t("records in","rekodi mwaka")} ${s.lastYear||"–"}</span></div>
          <ol class="cs-year-bars" aria-label="${t("Publication records by year","Rekodi za machapisho kwa mwaka")}">${yearBars}</ol>
          ${s.unknownYears?`<p class="cs-chart-note">${s.unknownYears} ${t("records without a recorded year","rekodi zisizo na mwaka")}</p>`:""}
          <div class="cs-fellow-summary cs-programme-summary"><h4>${t("Records by assigned programme","Rekodi kwa programu iliyoainishwa")}</h4><div class="cs-programme-status">${s.programmeCounts.map(z=>`<div><strong>${z.count}</strong><span>${esc(sw&&z.program==="Consortium collaboration"?"Ushirikiano wa muungano":sw&&z.program==="Not specified"?"Haijabainishwa":z.program)}</span></div>`).join("")}</div></div>
          <p class="cs-chart-note">${t("Counts reflect records listed on the website, not total research output.","Idadi inahusu rekodi za tovuti, si machapisho yote ya utafiti.")}</p>
        </section>
        <section class="cs-stat-panel cs-people-panel" aria-labelledby="cs-people-heading">
          <div class="cs-panel-heading"><h3 id="cs-people-heading">${t("Research network","Mtandao wa utafiti")}</h3><a class="cs-text-link" href="team.html">${t("Team directory","Orodha ya timu")} <span aria-hidden="true">↗</span></a></div>
          <p class="cs-panel-subtitle">${s.people} ${t("profiles by listed country affiliation","wasifu kwa nchi iliyoainishwa")}</p>
          <ul class="cs-country-stats">${countryRows}</ul>
          <div class="cs-fellow-summary"><h4>${t("Fellows & alumni","Watafiti na wahitimu")}</h4><div class="cs-fellow-status">${s.statuses.map((z,i)=>`<div><strong>${z.count}</strong><span>${esc(statusLabels[i])}</span></div>`).join("")}</div></div>
        </section>
      </div>
      <div class="cs-portfolio-heading"><h3>${t("Research & training capacity","Uwezo wa utafiti na mafunzo")}</h3></div>
      <div class="cs-portfolio-metrics">${portfolio.map(metric).join("")}</div>
      <p class="cs-stat-footnote">${t("Counts update from the public directories. Categories may overlap; fellow and advisory listings are not added to the research team count. Training status reflects the information recorded in the directory.","Idadi husasishwa kutoka orodha za umma. Makundi yanaweza kuingiliana; watafiti na washauri hawajumlishwi tena na idadi ya timu. Hali ya mafunzo inategemea taarifa za orodha.")}</p>
    </div></section>`;
  }

  function renderResearchLegacy() {
    const sw=lang==="sw", legacy=SITE_DATA.researchLegacy;
    return `<section class="cs-section cs-research-legacy" aria-labelledby="cs-legacy-title"><div class="cs-wrap cs-legacy-layout">
      <div class="cs-legacy-copy"><div class="cs-legacy-figure"><strong>30<span>+</span></strong><span>${sw?"Miaka ya ushirikiano wa utafiti":"Years of research collaboration"}</span></div>
        <h2 id="cs-legacy-title">${sw?"Miongo ya uvumbuzi.<br>Vizazi vya wanasayansi.":"Decades of discovery.<br>Generations of scientists."}</h2><p>${sw?"Ushirikiano wetu una mizizi katika utafiti wa Kaposi sarcoma nchini Zambia tangu ":"From our Kaposi sarcoma research roots in Zambia in "}${legacy.startYear}${sw?", ukiendelea hadi Tanzania na Marekani.":" to a research and training network spanning Zambia, Tanzania and the United States."}</p><a class="cs-legacy-link" href="#research-history">${sw?"Fahamu historia yetu":"Explore our research history"} <span aria-hidden="true">↓</span></a></div>
      <figure class="cs-legacy-art"><img src="assets/img/research-legacy.webp" width="1200" height="800" alt="" loading="lazy" decoding="async"><figcaption>${sw?"Taswira ya kisanaa":"Conceptual artwork"}</figcaption></figure>
    </div></section>`;
  }

  function renderResearchHistory() {
    const sw=lang==="sw", legacy=SITE_DATA.researchLegacy;
    const milestones=[...legacy.milestones].sort((a,b)=>a.year-b.year);
    return `<section id="research-history" class="cs-section cs-research-history" aria-labelledby="cs-history-title"><div class="cs-wrap">
      <header class="cs-history-heading"><h2 id="cs-history-title">${sw?"Safari yetu ya kisayansi":"Our scientific journey"}</h2><p>${sw?"Chunguza hatua muhimu za mtandao wetu wa utafiti na mafunzo.":"Explore the milestones behind our research and training network."}</p></header>
      <ol class="cs-history-timeline">${milestones.map((m,i)=>{const copy=m[lang]||m.en,source=m.source||legacy.source;return `<li><details class="cs-history-event"${i===0?" open":""}><summary><time datetime="${m.year}">${m.year}</time><span class="cs-history-event-title">${esc(copy.title)}</span><span class="cs-history-toggle" aria-hidden="true"></span></summary><div class="cs-history-detail"><p>${esc(copy.description)}</p><a href="${safeHref(source.url)}"${source.url.startsWith("https://hacrc.org/")?'':' target="_blank" rel="noopener noreferrer"'}>${sw?"Chanzo":"Source"}: ${esc(source.label)} <span aria-hidden="true">↗</span></a></div></details></li>`;}).join("")}</ol>
      <p class="cs-history-note">${sw?"Tarehe hizi zinaeleza historia ya ushirikiano wa utafiti, si tarehe ya kuanzishwa rasmi kwa jina HACRC.":"These milestones trace the research collaboration’s history rather than a formal founding date for the HACRC name."}</p>
    </div></section>`;
  }

  function renderHome() {
    const copy = pageCopy("home"), sw = lang === "sw";
    return `<div class="cs-home">
      <section class="cs-hero"><div class="cs-wrap cs-hero-grid">
        <div class="cs-hero-copy"><h1 class="discovery-title">${sw ? "Muungano wa Utafiti wa Saratani Zinazohusiana na VVU" : "HIV-Associated<br>Cancer Research<br><em>Consortium</em>"}</h1><div class="cs-hero-actions"><a class="cs-primary" href="research.html">${sw?"Chunguza utafiti":"Explore research"} <span aria-hidden="true">→</span></a></div></div>
        <figure class="cs-hero-photo"><img width="1672" height="941" fetchpriority="high" src="assets/img/luminous-cell.webp" alt="${sw?"Taswira ya kisanii ya seli yenye mwanga wa buluu":"Artistic illustration of a luminous blue cell"}"></figure>
      </div></section>
      ${renderResearchNetwork()}
      ${renderResearchLegacy()}
      <section class="cs-section cs-publications cs-editorial-list"><div class="cs-wrap"><div class="cs-heading"><h2>${esc(copy.publicationsTitle)}</h2><a class="cs-text-link cs-all-publications" href="publications.html">${sw?"Machapisho yote":"View all"} <span aria-hidden="true">↗</span></a></div><div class="cs-publication-grid">${latestPublications(2).map(renderHomeEditorialPublication).join("")}</div></div></section>
      ${renderHomeStatistics()}
      ${renderResearchHistory()}
      <section class="cs-section cs-themes"><div class="cs-wrap"><div class="cs-heading"><h2>${esc(copy.themeTitle)}</h2></div>${renderHomeThemeDomains()}</div></section>
      <section class="cs-section cs-community" aria-label="${sw?"Ushirikiano na maendeleo ya watafiti":"People, training and collaboration"}"><div class="cs-community-ribbon">
        <img class="cs-ribbon-art" src="assets/img/community-ribbon.webp" width="2170" height="725" alt="" aria-hidden="true" loading="lazy" decoding="async">
        <a class="cs-ribbon-link cs-ribbon-people" href="team.html"><h2>${sw?"Watu wanaoendeleza sayansi":"The people behind the science"}</h2><span class="cs-ribbon-action">${sw?"Fahamu timu":"Meet the team"} <span aria-hidden="true">→</span></span></a>
        <a class="cs-ribbon-link cs-ribbon-training" href="training.html"><h2>${sw?"Kujenga kizazi kijacho":"Building the next generation"}</h2><span class="cs-ribbon-action">${sw?"Chunguza mafunzo":"Explore training"} <span aria-hidden="true">→</span></span></a>
        <a class="cs-ribbon-link cs-ribbon-contact" href="contact.html"><h2>${sw?"Shirikiana nasi":"Collaborate with us"}</h2><span class="cs-ribbon-action">${sw?"Wasiliana nasi":"Get in touch"} <span aria-hidden="true">→</span></span></a>
      </div></section>
    </div>`;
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
          ${sectionHeader(copy.valuesTitle)}
          <div class="about-values-grid">
            ${copy.valueDetails.map(renderAboutValue).join("")}
          </div>
        </div>
      </section>
      <section class="section section-muted about-work-section">
        <div class="section-inner">
          ${sectionHeader(copy.workTitle)}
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
            <h1>${esc(copy.title)}</h1>
            <p class="lead">${esc(copy.intro)}</p>
            ${spotlights.length ? `
              <div class="about-highlight-panel">
                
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
          ${index === 2 ? `<a class="cs-text-link" href="training.html">${lang === "sw" ? "Mafunzo na ushauri" : "Training and mentorship"} <span aria-hidden="true">↗</span></a>` : `<p>${esc(text)}</p>`}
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
      ${pageHero({...copy, intro:""})}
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
            ${renderInfoCard("Data Management and Biostatistics Core", "", "data-core.html")}
            ${renderInfoCard("Pathology / POT", "", "pathology.html")}
            ${renderInfoCard(pageCopy("facilities").title, "", "facilities.html")}
            ${renderInfoCard(pageCopy("pathology").biobankTitle, "", "pathology.html#biobank")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(lang === "sw" ? "Miradi ya utafiti" : "Research projects")}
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
      ${id === "keaap" ? renderPilotProjectTeaser() : ""}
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
      ${pageHero({ eyebrow: "ZAMDAPP sub-program", title: program.name, intro: "" })}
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
            <h2>${esc(program.fullName)}</h2>
            <p>${esc(page.background)}</p>
          </div>
          <div class="feature-band compact-feature">
            <div>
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
          ${sectionHeader("Training Plan")}
          <div class="grid four">${page.trainingPlan.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training Pathways")}
          <div class="grid three">${page.pathways.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      ${renderProgramPilots("amtrip")}
      <section class="section amtrip-presentations" aria-labelledby="amtrip-presentations-heading">
        <div class="section-inner">
          <div class="section-header"><h2 id="amtrip-presentations-heading">${esc(lang === "sw" ? "Mawasilisho ya wanafunzi na tafiti za majaribio — Lusaka, Zambia" : "Student and Pilot Study Presentations — Lusaka, Zambia")}</h2></div>
          <figure class="amtrip-presentation-photo">
            <img src="assets/img/amtrip-student-pilot-presentations.webp" alt="${esc(lang === "sw" ? "Washiriki wakifuatilia wasilisho la utafiti wa AMTRIP mjini Lusaka" : "AMTRIP participants attending a research presentation in Lusaka, Zambia")}" width="810" height="1080" loading="lazy" decoding="async">
          </figure>
        </div>
      </section>
      ${renderImageGallery(page.facilities, "Zambia Facilities and Training Sites", "", "section-muted amtrip-facilities-section")}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Recent Training Activities")}
          <div class="grid three">${page.recentTraining.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Partners and Collaborations")}
          ${renderThemeGrid(page.partners)}
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          <div class="feature-band">
            <div>
              <h2>Strengthening Zambia-led cancer research</h2>
              <p>${esc(page.impact)}</p>
            </div>
            <a class="button button-primary" href="training.html?program=AMTRIP#fellows-directory">${esc(lang === "sw" ? "Watafiti na wahitimu" : "Fellows and Alumni")}</a>
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Capacity and Sustainability")}
          <div class="grid three">${page.outcomes.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(lang === "sw" ? "Machapisho na matokeo" : "Publications and Outputs")}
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
      ${pageHero({ eyebrow: "ZAMDAPP sub-program", title: program.name, intro: "" })}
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
            <h2>${esc(program.fullName)}</h2>
            <p>${esc(page.background)}</p>
          </div>
          <div class="feature-band compact-feature">
            <div>
              <h2>Training and research capacity in Tanzania</h2>
              <p>${esc(page.goal)}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader("Short-Term Goals")}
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
          ${sectionHeader("Training Plan")}
          <div class="grid four">${page.trainingPlan.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Training Tracks")}
          <div class="grid four">${page.trainingTracks.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Progress Highlights")}
          <div class="grid four">${page.progress.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      ${renderTanzaniaImageGallery("ORCI Tanzania Campus", "", "section-muted tanzania-gallery-section")}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Partners and Collaborations")}
          ${renderThemeGrid(page.partners)}
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          <div class="feature-band">
            <div>
              <h2>Preparing for genomics-informed cancer research</h2>
              <p>${esc(page.impact)}</p>
            </div>
            <a class="button button-primary" href="training.html?program=TRMTRIP%2FTAMTRP#fellows-directory">${esc(lang === "sw" ? "Watafiti na wahitimu" : "Fellows and Alumni")}</a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-inner">
          ${sectionHeader("Capacity and Sustainability")}
          <div class="grid three">${page.sustainability.map((item) => renderInfoCard(item.title, item.text)).join("")}</div>
        </div>
      </section>
      <section class="section section-muted">
        <div class="section-inner">
          ${sectionHeader(lang === "sw" ? "Machapisho na matokeo" : "Publications and Outputs")}
          <div class="grid three">${projects.map(renderProjectCard).join("")}</div>
          <div class="section-action"><a class="button button-primary" href="publications.html">${esc(pageCopy("publications").title)}</a></div>
        </div>
      </section>
    `;
  }


  // A pilot is nested within either a documented KEAAP core project or the AMTRIP programme.
  function pilotParent(p) {
    if(!p)return null;
    if(p.parentProgramId==="amtrip"&&!p.parentProjectId){const program=SITE_DATA.programs.find(x=>x.id==="amtrip");return program?{id:program.id,title:"AMTRIP",program:"AMTRIP",href:program.page,kind:"program"}:null;}
    const core=SITE_DATA.projects.find(x=>x.id===p.parentProjectId&&x.program==="KEAAP");
    return core?{...core,href:projectPageHref(core),kind:"project"}:null;
  }
  function pilotDirectoryProgram() { return pageKey==="amtrip-pilot-projects"?"AMTRIP":"KEAAP"; }
  function pilotDirectoryHref(program) { return program==="AMTRIP"?"amtrip-pilot-projects.html":"pilot-projects.html"; }
  function pilotDirectoryTitle(program) { return pilotLocale(program+" Pilot Projects","Miradi ya Majaribio ya "+program); }
  function pilotProgramHref(program) { return program==="AMTRIP"?"zamdapp/amtrip/index.html":"keaap.html"; }
  function pilotPageHref(p) { return typeof p.page==="string"&&/^pilot-study-[a-z0-9]+(?:-[a-z0-9]+)*\.html$/.test(p.page)?p.page:pilotDirectoryHref(pilotParent(p)?.program)+"#pilot-"+p.id; }
  function pilotLocale(en,sw) { return lang==="sw"?sw:en; }
  function pilotScope(p) { return p.countries.length===2?"joint":p.countries[0].toLowerCase(); }
  function pilotScopeLabel(scope) { return {zambia:pilotLocale("Zambia only","Zambia pekee"),tanzania:pilotLocale("Tanzania only","Tanzania pekee"),joint:pilotLocale("Zambia and Tanzania","Zambia na Tanzania")}[scope]||""; }
  function knownPilotProfile(person) { return person&&typeof person.profileKey==="string"&&Object.hasOwn(INVESTIGATOR_PROFILES,person.profileKey)?INVESTIGATOR_PROFILES[person.profileKey]:null; }
  function pilotPersonName(person) { const p=knownPilotProfile(person);return p?.displayName||(typeof person?.name==="string"&&person.name.trim()?person.name:"")||p?.name||""; }
  function pilotPeople(v) { return Array.isArray(v)?v.filter(x=>pilotPersonName(x)):[]; }
  function pilotArms(p) { return Array.isArray(p.arms)?p.arms.filter(a=>a&&p.countries.includes(a.country)):[]; }
  function pilotAllPeople(p) { return [...pilotPeople(p.principalInvestigators),...pilotPeople(p.team),...pilotArms(p).flatMap(a=>[...pilotPeople(a.principalInvestigators),...pilotPeople(a.team)])]; }
  function pilotAllPIs(p) { return [...pilotPeople(p.principalInvestigators),...pilotArms(p).flatMap(a=>pilotPeople(a.principalInvestigators))]; }
  function pilotProjects() {
    const seen=new Set();
    return (SITE_DATA.pilotProjects||[]).filter(p=>{
      const review=p?.reviewOnly===true&&SITE_DATA.pilotPreview===true;
      const valid=p&&(p.approved===true||review)&&typeof p.id==="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)&&!seen.has(p.id)
        &&typeof p.title==="string"&&p.title.trim()&&pilotParent(p)
        &&Array.isArray(p.countries)&&p.countries.length>0&&p.countries.length<=2&&new Set(p.countries).size===p.countries.length&&p.countries.every(c=>["Zambia","Tanzania"].includes(c))
        &&(pilotAllPeople(p).length>0||review);
      if(valid)seen.add(p.id);
      return valid;
    });
  }
  function pilotMembershipsForProfile(key) {
    return pilotProjects().flatMap(p=>{
      const results=[];const add=(list,defaultRole,arm)=>pilotPeople(list).filter(x=>x.profileKey===key).forEach(x=>results.push({role:[x.role||defaultRole,arm].filter(Boolean).join(" · "),program:p.title,programGroup:pilotParent(p).program+" Pilot Projects",href:pilotPageHref(p)}));
      add(p.principalInvestigators,"Principal Investigator","");add(p.team,"Project team member","");
      for(const a of pilotArms(p)){add(a.principalInvestigators,"Principal Investigator",a.country);add(a.team,"Project team member",a.country);}
      return results.filter((r,i)=>results.findIndex(q=>q.role===r.role&&q.href===r.href)===i);
    });
  }
  function renderPilotPerson(person,lead=false) {
    const p=knownPilotProfile(person),name=pilotPersonName(person);
    const role=person.role||(lead?pilotLocale("Principal Investigator","Mtafiti Mkuu"):"");
    const initials=name.replace(/^(Dr\.?|Professor|Prof\.?)\s+/i,"").split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
    return `<li class="pilot-person pilot-person-card"><div class="pilot-person-portrait" aria-hidden="true">${p?.image&&!p.image.endsWith("profile-placeholder.svg")?`<img src="${safeHref(p.image)}" alt="" loading="lazy">`:esc(initials)}</div><div><strong>${p?`<a href="${profileHref(person.profileKey)}">${esc(name)}</a>`:esc(name)}</strong>${role?`<span class="pilot-person-role">${esc(role)}</span>`:""}${person.affiliation||p?.affiliation?`<span>${esc(person.affiliation||p.affiliation)}</span>`:""}${p?`<a class="pilot-profile-link" href="${profileHref(person.profileKey)}">${pilotLocale("View profile","Tazama wasifu")} <span aria-hidden="true">→</span></a>`:""}</div></li>`;
  }
  function renderPilotOutput(o) {
    const doi=typeof o.doi==="string"?o.doi.trim().replace(/^https:\/\/doi\.org\//i,""):"";
    const candidate=/^10\.\d{4,9}\/[-.\w;()/:]+$/i.test(doi)?"https://doi.org/"+doi:(typeof o.url==="string"&&/^https:\/\//i.test(o.url)?o.url:"");
    const href=candidate?safeHref(candidate):"#";
    return `<li class="pilot-output"><strong>${href!=="#"?`<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(o.title)} <span aria-hidden="true">↗</span></a>`:esc(o.title)}</strong>${o.authors?`<p>${esc(o.authors)}</p>`:""}${[o.type,o.venue,o.year,o.status,o.country].some(Boolean)?`<p class="pilot-meta">${esc([o.type,o.venue,o.year,o.status,o.country].filter(Boolean).join(" · "))}</p>`:""}</li>`;
  }
  function pilotReviewNotice(p) { return p?.reviewOnly===true?`<p class="pilot-review-notice" role="note">${pilotLocale("Private review draft · Project information awaits publication approval.","Rasimu ya ukaguzi wa ndani · Inasubiri idhini ya kuchapishwa.")}</p>`:""; }
  function renderPilotProjectTeaser() {
    return `<section class="section section-compact pilot-teaser" aria-labelledby="pilot-teaser-heading"><div class="section-inner"><div class="pilot-teaser-inner"><div><h2 id="pilot-teaser-heading">${pilotLocale("KEAAP Pilot Projects","Miradi ya Majaribio ya KEAAP")}</h2><p>${pilotLocale("Studies nested within KEAAP core projects, with their own country teams, investigator profiles and research outputs.","Tafiti ndani ya miradi mikuu ya KEAAP, zenye timu za nchi, wasifu wa watafiti na matokeo ya utafiti.")}</p></div><a class="button button-primary" href="pilot-projects.html">${pilotLocale("Explore pilot studies","Tazama tafiti za majaribio")} <span aria-hidden="true">→</span></a></div></div></section>`;
  }
  function renderAmtripPilotTeaser() {
    return `<section class="section section-compact pilot-teaser" aria-labelledby="amtrip-pilot-teaser-heading"><div class="section-inner"><div class="pilot-teaser-inner"><div><h2 id="amtrip-pilot-teaser-heading">${pilotDirectoryTitle("AMTRIP")}</h2><p>${pilotLocale("Pilot studies supported by AMTRIP, with investigator profiles and research outputs.","Tafiti za majaribio zinazoungwa mkono na AMTRIP, zenye wasifu wa watafiti na matokeo ya utafiti.")}</p></div><a class="button button-primary" href="amtrip-pilot-projects.html">${pilotLocale("Explore AMTRIP pilot studies","Tazama tafiti za majaribio za AMTRIP")} →</a></div></div></section>`;
  }
  function renderProgramPilots(programId) {
    const studies=pilotProjects().filter(p=>p.parentProgramId===programId);
    if(!studies.length)return "";
    return `<section class="section pilot-children" aria-labelledby="amtrip-pilots-heading"><div class="section-inner"><div class="pilot-children-top"><h2 id="amtrip-pilots-heading">${pilotDirectoryTitle("AMTRIP")}</h2><a href="amtrip-pilot-projects.html">${pilotLocale("View pilot directory","Tazama orodha ya tafiti")} →</a></div><div class="pilot-results">${studies.map(p=>renderPilotRecord(p,true)).join("")}</div></div></section>`;
  }
  function renderPilotRecord(p,compact=false) {
    const leads=pilotAllPIs(p), names=leads.length?leads:pilotAllPeople(p);
    const uniqueNames=[...new Set(names.map(pilotPersonName))];
    const parent=pilotParent(p),href=pilotPageHref(p);
    return `<article id="pilot-${esc(p.id)}" class="pilot-record" data-parent="${esc(parent.id)}" data-scope="${pilotScope(p)}" data-status="${esc(p.status||"")}">
      <div class="pilot-record-heading"><div><div class="pilot-record-meta"><span class="pilot-scope">${esc(pilotScopeLabel(pilotScope(p)))}</span>${p.status?`<span>${esc(p.status)}</span>`:""}${p.period?`<span>${esc(p.period)}</span>`:""}</div><h3><a href="${safeHref(href)}">${esc(p.title)}</a></h3></div><a class="pilot-record-link" href="${safeHref(href)}" aria-label="${esc(pilotLocale("View project: ","Tazama mradi: ")+p.title)}">${pilotLocale("View project","Tazama mradi")} <span aria-hidden="true">→</span></a></div>
      ${p.subtitle?`<p class="pilot-subtitle">${esc(p.subtitle)}</p>`:""}
      ${!compact&&p.summary?`<p class="pilot-summary">${esc(p.summary)}</p>`:""}
      ${uniqueNames.length?`<p class="pilot-summary-team"><strong>${pilotLocale(leads.length?"Principal investigators":"Research team",leads.length?"Watafiti wakuu":"Timu ya utafiti")}: </strong>${esc(uniqueNames.join(", "))}</p>`:""}
      <p class="pilot-meta">${parent.kind==="program"?pilotLocale("Programme","Programu"):pilotLocale("Parent project","Mradi mkuu")}: <a href="${safeHref(parent.href)}">${esc(parent.title)}</a></p>
      ${pilotReviewNotice(p)}
    </article>`;
  }
  function renderPilotChildren(id) {
    const projects=pilotProjects().filter(p=>p.parentProjectId===id);
    if(!projects.length)return "";
    return `<section class="section pilot-children" aria-labelledby="pilot-children-heading"><div class="section-inner"><div class="pilot-children-top"><h2 id="pilot-children-heading">${pilotLocale("Pilot studies within this project","Tafiti za majaribio ndani ya mradi huu")}</h2><a href="pilot-projects.html?parent=${esc(id)}">${pilotLocale("View pilot directory","Tazama orodha ya tafiti")} →</a></div><div class="pilot-results">${projects.map(p=>renderPilotRecord(p,true)).join("")}</div></div></section>`;
  }
  function renderPilotProjects(program="KEAAP") {
    const projects=pilotProjects().filter(p=>pilotParent(p).program===program),statuses=[...new Set(projects.map(p=>p.status).filter(s=>typeof s==="string"&&s.trim()))].sort();
    const core=program==="AMTRIP"?[{id:"amtrip",title:"AMTRIP",href:pilotProgramHref(program)}]:SITE_DATA.projects.filter(p=>p.program==="KEAAP").map(p=>({...p,href:projectPageHref(p)})),scopeOptions=["zambia","tanzania","joint"];
    const groups=core.filter(c=>projects.some(p=>pilotParent(p).id===c.id));
    return `${pageHero({title:pilotDirectoryTitle(program),intro:program==="AMTRIP"?pilotLocale("Pilot research studies under AMTRIP.","Tafiti za majaribio chini ya AMTRIP."):pilotLocale("Pilot studies within KEAAP core projects in Zambia, Tanzania and across both countries.","Tafiti za majaribio ndani ya miradi mikuu ya KEAAP nchini Zambia, Tanzania na katika nchi zote mbili.")})}
      <section class="section pilot-directory"><div class="section-inner">
      <nav class="pilot-back" aria-label="${pilotLocale("Related pages","Kurasa zinazohusiana")}"><a href="${pilotProgramHref(program)}">${esc(program)}</a><span aria-hidden="true"> / </span><span>${pilotLocale("Pilot studies","Tafiti za majaribio")}</span></nav>
      <form id="pilot-filter" class="pilot-filter" role="search">
        <label>${pilotLocale("Search pilot projects","Tafuta miradi ya majaribio")}<input name="query" type="search" placeholder="${pilotLocale("Title, investigator or topic","Jina, mtafiti au mada")}"></label>
        <label>${program==="AMTRIP"?pilotLocale("Programme","Programu"):pilotLocale("Core project","Mradi mkuu")}<select name="parent"><option value="">${pilotLocale("All "+program+" projects","Miradi yote ya "+program)}</option>${core.map(c=>`<option value="${esc(c.id)}">${esc(c.title)}</option>`).join("")}</select></label>
        <label>${pilotLocale("Study location","Eneo la utafiti")}<select name="scope"><option value="">${pilotLocale("All locations","Maeneo yote")}</option>${scopeOptions.map(x=>`<option value="${x}">${esc(pilotScopeLabel(x))}</option>`).join("")}</select></label>
        ${statuses.length?`<label>${pilotLocale("Status","Hali")}<select name="status"><option value="">${pilotLocale("All statuses","Hali zote")}</option>${statuses.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("")}</select></label>`:""}
        <button class="button button-secondary" type="reset">${pilotLocale("Clear filters","Futa vichujio")}</button>
      </form><p id="pilot-count" class="pilot-count" role="status" aria-live="polite">${projects.length} ${pilotLocale(projects.length===1?"pilot project":"pilot projects","miradi ya majaribio")}</p>
      <div id="pilot-results" class="pilot-results">${groups.map(c=>`<section class="pilot-parent-group" data-pilot-parent="${esc(c.id)}"><h2><a href="${safeHref(c.href)}">${esc(c.title)}</a></h2>${projects.filter(p=>pilotParent(p).id===c.id).map(p=>renderPilotRecord(p)).join("")}</section>`).join("")}</div>
      <div id="pilot-empty" class="pilot-empty"${projects.length?" hidden":""}><h2>${pilotLocale(projects.length?"No matching pilot projects":"No pilot projects are listed yet",projects.length?"Hakuna miradi inayolingana":"Hakuna miradi ya majaribio iliyoorodheshwa bado")}</h2><p>${pilotLocale(projects.length?"Try another search or clear the filters.":"Project records will appear here once their information is confirmed.",projects.length?"Jaribu utafutaji mwingine au futa vichujio.":"Taarifa za miradi zitaonekana hapa baada ya kuthibitishwa.")}</p></div></div></section>`;
  }
  function renderPilotArm(a) {
    const leads=pilotPeople(a.principalInvestigators),team=pilotPeople(a.team),aims=(a.aims||[]).filter(Boolean),institutions=(a.institutions||[]).filter(Boolean);
    return `<section class="pilot-arm" id="pilot-arm-${slug(a.country)}" aria-labelledby="arm-${slug(a.country)}"><div class="pilot-arm-header"><h2 id="arm-${slug(a.country)}">${esc(a.country)}</h2>${a.title?`<p class="pilot-arm-title">${esc(a.title)}</p>`:""}</div>${a.summary?`<p>${esc(a.summary)}</p>`:""}
      ${institutions.length?`<h3>${pilotLocale("Participating institutions","Taasisi zinazoshiriki")}</h3><ul class="pilot-aims">${institutions.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      ${aims.length?`<h3>${pilotLocale("Study objectives","Malengo ya utafiti")}</h3><ul class="pilot-aims">${aims.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      ${leads.length?`<h3>${pilotLocale("Principal investigators","Watafiti wakuu")}</h3><ul class="pilot-people">${leads.map(x=>renderPilotPerson(x,true)).join("")}</ul>`:""}
      ${team.length?`<h3>${pilotLocale("Research team","Timu ya utafiti")}</h3><ul class="pilot-people pilot-site-people">${team.map(x=>renderPilotPerson(x)).join("")}</ul>`:""}</section>`;
  }
  function renderPilotDetail(id) {
    const p=pilotProjects().find(x=>x.id===id);
    if(!p)return `${pageHero({title:pilotLocale("Pilot study","Utafiti wa majaribio")})}<section class="section"><div class="section-inner"><p>${pilotLocale("This study is not listed.","Utafiti huu haujaorodheshwa.")}</p><a href="pilot-projects.html">${pilotLocale("View KEAAP pilot studies","Tazama tafiti za majaribio")}</a></div></section>`;
    const parent=pilotParent(p),arms=pilotArms(p),leads=pilotPeople(p.principalInvestigators),team=pilotPeople(p.team),outputs=(p.outputs||[]).filter(o=>o?.title);
    return `${pageHero({title:p.title,intro:p.subtitle||""})}
      <section class="section pilot-detail-page"><div class="section-inner">
      <nav class="pilot-back" aria-label="Breadcrumb"><a href="${pilotProgramHref(parent.program)}">${esc(parent.program)}</a><span aria-hidden="true"> / </span>${parent.kind==="project"?`<a href="${safeHref(parent.href)}">${esc(parent.title)}</a><span aria-hidden="true"> / </span>`:""}<span>${esc(p.title)}</span></nav>
      ${pilotReviewNotice(p)}
      <div class="pilot-detail-overview"><aside class="pilot-detail-facts"><h2>${pilotLocale("Study at a glance","Muhtasari wa utafiti")}</h2><dl><dt>${parent.kind==="program"?pilotLocale("Programme","Programu"):pilotLocale("Parent project","Mradi mkuu")}</dt><dd><a href="${safeHref(parent.href)}">${esc(parent.title)}</a></dd><dt>${pilotLocale("Study locations","Maeneo ya utafiti")}</dt><dd>${esc(pilotScopeLabel(pilotScope(p)))}</dd>${p.status?`<dt>${pilotLocale("Status","Hali")}</dt><dd>${esc(p.status)}</dd>`:""}</dl></aside>
      <div><h2>${p.summary?pilotLocale("Research overview","Muhtasari wa utafiti"):pilotLocale("On this study page","Katika ukurasa huu")}</h2>${p.summary?`<p>${esc(p.summary)}</p>`:""}<nav class="pilot-study-jump" aria-label="${pilotLocale("Study sections","Sehemu za utafiti")}">${arms.map(a=>`<a href="#pilot-arm-${slug(a.country)}">${esc(a.country)} ↓</a>`).join("")}<a href="#pilot-study-outputs">${pilotLocale("Research outputs","Matokeo ya utafiti")} ↓</a></nav></div></div>
      ${leads.length?`<section class="pilot-shared-team"><h2>${pilotLocale("Study principal investigators","Watafiti wakuu wa utafiti")}</h2><ul class="pilot-people">${leads.map(x=>renderPilotPerson(x,true)).join("")}</ul></section>`:""}
      ${team.length?`<section class="pilot-shared-team"><h2>${pilotLocale("Joint research team","Timu ya pamoja")}</h2><ul class="pilot-people">${team.map(x=>renderPilotPerson(x)).join("")}</ul></section>`:""}
      <div class="pilot-arms">${arms.map(renderPilotArm).join("")}</div>
      <section class="pilot-study-outputs" id="pilot-study-outputs"><h2>${pilotLocale("Research outputs","Matokeo ya utafiti")}</h2>
      ${outputs.length?`<ul class="pilot-outputs">${outputs.map(renderPilotOutput).join("")}</ul>`:`<p>${pilotLocale("No confirmed research outputs have been provided yet.","Hakuna matokeo yaliyothibitishwa yaliyotolewa bado.")}</p>`}
      ${arms.filter(a=>a.plannedOutputs?.length).map(a=>`<div class="pilot-planned"><h3>${esc(a.country)} — ${pilotLocale("Planned research outputs and dissemination","Matokeo na usambazaji uliopangwa")}</h3><ul class="pilot-aims">${a.plannedOutputs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
      </section><a class="button button-secondary" href="${pilotDirectoryHref(parent.program)}?parent=${esc(parent.id)}">${pilotLocale("Back to "+parent.program+" pilot studies","Rudi kwenye tafiti za majaribio za "+parent.program)}</a></div></section>`;
  }
  function pilotMatches(p,filters) {
    const list=v=>Array.isArray(v)?v:[];
    const normalize=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    const q=normalize(filters.query).trim().split(/\s+/).filter(Boolean);
    const strings=[p.title,p.subtitle,p.summary,p.status,p.period,pilotParent(p)?.title,...p.countries,...list(p.aims),...list(p.institutions),...pilotAllPeople(p).flatMap(x=>[pilotPersonName(x),x.role,x.affiliation,knownPilotProfile(x)?.affiliation,x.country]),...pilotArms(p).flatMap(a=>[a.title,a.summary,...list(a.aims),...list(a.institutions),...list(a.plannedOutputs)]),...list(p.outputs).filter(Boolean).flatMap(x=>[x.title,x.authors,x.venue,x.type,x.year,x.status])];
    const hay=normalize(strings.filter(Boolean).join(" "));
    return q.every(x=>hay.includes(x))&&(!filters.scope||pilotScope(p)===filters.scope)&&(!filters.status||p.status===filters.status)&&(!filters.parent||pilotParent(p).id===filters.parent);
  }
  function bindPilotProjects() {
    const projects=pilotProjects().filter(p=>pilotParent(p).program===pilotDirectoryProgram()),form=$("#pilot-filter"),count=$("#pilot-count"),empty=$("#pilot-empty"),cards=new Map($$(".pilot-record").map(c=>[c.id,c]));
    const params=new URLSearchParams(location.search),scope=params.get("scope"),parent=params.get("parent");
    if(["zambia","tanzania","joint"].includes(scope))form.elements.scope.value=scope;
    if([...form.elements.parent.options].some(o=>o.value===parent))form.elements.parent.value=parent;
    const update=()=>{
      const filters={query:form.elements.query.value,scope:form.elements.scope.value,status:form.elements.status?.value||"",parent:form.elements.parent.value};let shown=0;
      for(const p of projects){const card=cards.get("pilot-"+p.id),match=pilotMatches(p,filters);card.hidden=!match;if(match)shown++;}
      $$(".pilot-parent-group").forEach(g=>{g.hidden=$$(".pilot-record",g).every(c=>c.hidden);});
      count.textContent=pilotLocale(`${shown} of ${projects.length} pilot projects`,`${shown} kati ya ${projects.length} miradi ya majaribio`);
      empty.hidden=shown>0;
    };
    const openAnchor=()=>{const card=cards.get(location.hash.slice(1));if(!card)return;if(card.hidden){form.reset();update();}requestAnimationFrame(()=>card.scrollIntoView({block:"start"}));};
    form.addEventListener("submit",e=>e.preventDefault());form.addEventListener("input",update);form.addEventListener("change",update);form.addEventListener("reset",()=>setTimeout(update,0));window.onhashchange=openAnchor;update();openAnchor();
  }

  function renderProjects() {
    const copy = pageCopy("projects");
    return `
      ${pageHero({...copy, intro:""})}
      ${renderPilotProjectTeaser()}
      ${renderAmtripPilotTeaser()}
      <section class="section project-portfolio-section">
        <div class="section-inner">
          ${renderFilterBar("projects")}
          <div class="project-directory-layout"><div class="project-groups result-grid" id="project-results">${renderProjectGroups()}</div>
            <figure class="project-directory-art" aria-hidden="true"><img src="assets/img/project-directory-cells.webp" width="900" height="1200" alt="" loading="lazy" decoding="async"></figure>
          </div>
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
      ${pageHero({ eyebrow: project.program, title: project.title, intro: "" })}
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
            ${sectionHeader(lang === "sw" ? "Muhtasari wa utafiti" : "Research overview")}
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
      ${renderProjectLaboratoryTeam(project.id)}
      ${renderPilotChildren(project.id)}
      ${related.length ? `
        <section class="section section-muted">
          <div class="section-inner">
            ${sectionHeader(lang === "sw" ? "Miradi inayohusiana" : "Related projects")}
            <div class="grid three">${related.map(renderProjectCard).join("")}</div>
          </div>
        </section>
      ` : ""}
    `;
  }

  // Project membership is separate from reporting relationships. No inferred reporting lines.
  function renderProjectLaboratoryTeam(id) {
    const people=pilotPeople(SITE_DATA.projectLabRoles?.[id]);
    if(!people.length)return "";
    return `<section class="section pilot-children" aria-labelledby="project-lab-team"><div class="section-inner"><div class="pilot-children-top"><h2 id="project-lab-team">${pilotLocale("Laboratory team","Timu ya maabara")}</h2><a href="project-keaap-kshv-reservoirs.html#zambia-ks-clinic">${pilotLocale("Kaposi Sarcoma Clinic","Kliniki ya Kaposi Sarcoma")} →</a></div><ul class="pilot-people">${people.map(p=>renderPilotPerson(p)).join("")}</ul></div></section>`;
  }
  function renderProjectOrganization(project) {
    const sw = lang === "sw";
    const sourceTitles = {
      "keaap-kshv-immune": "Project 2: KS immune response",
      "keaap-kshv-reservoirs": "Project 3: KS reservoirs",
      "data-core": "Data Management and Integration Core"
    };
    const source = SITE_DATA.organizationChart.sections.find(section => section.title === sourceTitles[project.id]);
    const namedLeadership = SITE_DATA.projectLeadership?.[project.id] || [];
    const people = source ? source.people : namedLeadership;
    const groupLabels = {
      "Consortium investigators": sw ? "Watafiti wa muungano" : "Consortium investigators",
      "Program mentors": sw ? "Washauri wa programu" : "Program mentors",
      "Pathology collaborators": sw ? "Washirika wa patholojia" : "Pathology collaborators",
      "Pathology and tissue research collaborators": sw ? "Washirika wa patholojia na utafiti wa tishu" : "Pathology and tissue research collaborators"
    };
    const documentedGroup = groupLabels[project.leads] || project.leads;
    const directoryHref = project.program === "AMTRIP" || project.program === "TRMTRIP/TAMTRP"
      ? "training.html?program=" + encodeURIComponent(project.program) + "#fellows-directory" : "team.html";
    return `<section class="section section-muted project-organization" aria-labelledby="project-org-title">
      <div class="section-inner">
        <div class="section-header"><h2 id="project-org-title">${sw ? "Muundo wa mradi" : "Project Organization"}</h2></div>
        <div class="project-org-chart">
          <div class="project-org-root"><h3>${esc(project.title)}</h3></div>
          <div class="project-org-connector" aria-hidden="true"></div>
          <div class="project-org-members">
            <h3>${people.length ? (sw ? "Timu ya mradi" : "Project team") : (sw ? "Washiriki wa mradi" : "Contributors")}</h3>
            <ul class="project-org-people">${people.map(renderOrganizationPerson).join("")}${!source || !people.length ? `<li class="project-org-group"><strong>${esc(documentedGroup)}</strong><a href="${safeHref(directoryHref)}">${directoryHref === "team.html" ? (sw ? "Orodha ya timu ya utafiti" : "Research Team Directory") : (sw ? "Watafiti na wahitimu" : "Fellows and alumni")} <span aria-hidden="true">↗</span></a></li>` : ""}</ul>
          </div>
        </div>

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
      ${pageHero({...copy, intro:""})}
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
        ${facility.image ? `<img src="${esc(facility.image)}" alt="${esc(facility.alt || facility.name)}">` : ""}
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
      ${pageHero({...pageCopy("sites"), intro:""})}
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
      ${renderZambiaImageGallery("Zambia Research and Training Sites")}
      ${renderTanzaniaImageGallery("ORCI Tanzania Campus", "", "tanzania-gallery-section")}
    `;
  }

  function renderFellowDirectory() {
    const t = (en, sw) => lang === "sw" ? sw : en;
    const records = (SITE_DATA.fellowDirectory || []).filter(f => f.approved === true && f.name && ["AMTRIP", "TRMTRIP/TAMTRP"].includes(f.program));
    const opts = (values, all) => `<option value="">${esc(all)}</option>${values.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join("")}`;
    return `<div id="fellows-directory" class="fellows-directory">
      <h2>${t("Fellows and Alumni", "Watafiti na wahitimu")}</h2>
      <form id="fellows-filter" class="fellows-filter"><label>${t("Search", "Tafuta")}<input id="fellows-search" type="search" placeholder="${t("Name, institution or research interest", "Jina, taasisi au eneo la utafiti")}"></label>
      <label>${t("Programme", "Programu")}<select data-filter="program">${opts(["AMTRIP", "TRMTRIP/TAMTRP"],t("All programmes","Programu zote"))}</select></label>
      <label>${t("Status", "Hali")}<select data-filter="status"><option value="">${t("All statuses","Hali zote")}</option><option value="Current fellow">${t("Current fellow","Mtafiti wa sasa")}</option><option value="Alumni">${t("Alumni","Wahitimu")}</option></select></label>
      <label>${t("Cohort", "Kundi")}<select data-filter="cohort">${opts([...new Set(records.map(f=>String(f.cohort||"")).filter(Boolean))].sort().reverse(),t("All cohorts","Makundi yote"))}</select></label><button type="reset" class="button button-secondary">${t("Clear filters","Futa vichujio")}</button></form>
      <p id="fellows-count" role="status" aria-live="polite"></p><div id="fellows-results" class="fellows-grid">${records.sort((a,b)=>a.name.localeCompare(b.name)).map(renderFellowProfile).join("")}</div>
      <p id="fellows-empty">${t("No matching fellows.","Hakuna watafiti wanaolingana.")}</p>
    </div>`;
  }
  function fellowMembership(f) {
    const sw = lang === "sw";
    const status = f.status === "Current fellow" ? (sw ? "Mtafiti wa sasa" : "Current fellow") : f.status === "Alumni" ? (sw ? "Wahitimu" : "Alumni") : "";
    return [status, f.cohort ? (sw ? "Kundi: " : "Cohort: ") + f.cohort : ""].filter(Boolean).join(" · ");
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
    return `<article class="fellow-record" data-program="${esc(f.program)}" data-status="${esc(f.status)}" data-cohort="${esc(f.cohort)}"><div class="fellow-portrait"><img src="${esc(image)}" alt="" loading="lazy"></div><div><h3>${esc(INVESTIGATOR_PROFILES[fellowKey(f)]?.displayName || f.displayName || f.name)}</h3><p>${esc([f.program,f.affiliation,f.country].filter(Boolean).join(" · "))}</p>${fellowMembership(f) ? `<p>${esc(fellowMembership(f))}</p>` : ""}${valid ? `<p><a href="https://orcid.org/${esc(id)}" target="_blank" rel="noopener noreferrer">ORCID: ${esc(id)} ↗</a></p>` : ""}${fields.some(([_,v])=>v)||publicationList ? `<details><summary>${t("View fellow profile","Tazama wasifu")}</summary>${fields.some(([_,v])=>v)?`<dl>${fields.filter(([_,v])=>v).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`:""}${publicationList}</details>` : ""}${pageKey!=="profile"?`<p><a href="${profileHref(fellowKey(f))}">${t("Individual profile page","Ukurasa wa wasifu")} ↗</a></p>`:""}</div></article>`;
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
    const t = (en, sw) => lang === "sw" ? sw : en;
    const pathways = [
      {href:"#fellows-directory",title:t("Fellows and alumni","Watafiti na wahitimu"),description:t("Discover the people behind our research.","Fahamu watu wanaofanya utafiti wetu.")},
      {href:"#training-areas",title:t("Mentorship and training","Ushauri na mafunzo"),description:t("Explore research methods, clinical science and laboratory skills.","Gundua mbinu za utafiti, sayansi ya kliniki na ujuzi wa maabara.")},
      {href:"publications.html",title:t("Research publications","Machapisho ya utafiti"),description:t("Explore the consortium’s published research and abstracts.","Gundua tafiti na muhtasari uliochapishwa na muungano.")}
    ];
    return `
      <section class="training-feature" aria-labelledby="training-heading">
        <div class="section-inner training-feature-inner">
          <div class="training-feature-story">
            <div class="training-feature-copy">
              <h1 id="training-heading">${esc(copy.title)}</h1>
              <p class="training-feature-lead">${esc(t("Supporting emerging investigators and technical teams through mentorship, degree training, workshops and hands-on research.","Kusaidia watafiti chipukizi na timu za kiufundi kupitia ushauri, mafunzo ya shahada, warsha na utafiti kwa vitendo."))}</p>
              <div class="training-feature-programmes">
                <a href="zamdapp/amtrip/index.html">${esc(t("AMTRIP Zambia","AMTRIP Zambia"))} <span aria-hidden="true">↗</span></a>
                <a href="trmtrip.html">${esc(t("TRMTRIP/TAMTRP Tanzania","TRMTRIP/TAMTRP Tanzania"))} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <figure class="training-feature-photo">
              <img src="assets/img/amtrip-fellowship-meeting.webp" alt="${esc(t("Group photograph of AMTRIP Zambia fellowship meeting participants","Picha ya pamoja ya washiriki wa mkutano wa AMTRIP Zambia"))}" width="2048" height="1536" decoding="async" fetchpriority="high">
            </figure>
          </div>
          <nav class="training-pathways" aria-label="${esc(t("Explore training and research","Gundua mafunzo na utafiti"))}">
            ${pathways.map(p=>`<a class="training-pathway" href="${safeHref(p.href)}"><span class="training-pathway-title">${esc(p.title)} <span class="training-pathway-arrow" aria-hidden="true">↗</span></span><span class="training-pathway-description">${esc(p.description)}</span></a>`).join("")}
          </nav>
        </div>
      </section>
      <section class="section section-muted" id="training-areas">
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
      ${pageHero({...pageCopy("publications"), intro:""})}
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
      </div>
    </article>`;
  }

  function renderZamdappInformationSection() {
    return `
      <section class="section section-muted" id="zamdapp-information">
        <div class="section-inner">
          ${sectionHeader(label("zamdappInformation"))}
          <div class="grid three">
            ${SITE_DATA.zamdappCategories.map((category) => renderInfoCard(category.title, category.shortDescription, "publications.html")).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderZambiaImageGallery(title = "Zambia Research Site", intro = "", className = "section-muted zambia-gallery-section") {
    return renderImageGallery(SITE_DATA.zambiaImages, title, intro, className);
  }

  function renderTanzaniaImageGallery(title = "Tanzania Research Site", intro = "", className = "section-muted tanzania-gallery-section") {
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

  function renderDataCore() {
    const copy = pageCopy("data-core");
    return `
      ${pageHero(copy)}
      <section class="section">
        <div class="section-inner">
          ${sectionHeader(label("coreFunctions"))}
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
      ${pageHero({...copy, intro:""})}
      <section class="section">
        <div class="section-inner">
          <div class="grid three">${SITE_DATA.news.map(renderNewsCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderPolicy() {
    const sw = lang === "sw";
    const policy = SITE_POLICIES[pageKey][lang];
    const link = (href, text) => `<a href="${safeHref(href)}">${esc(text)}</a>`;
    return `${pageHero({eyebrow:sw?"Sera za tovuti":"Website policies",title:policy.title,intro:""})}
      <section class="section policy-section"><article class="section-inner narrow policy-copy">${policy.sections.map(([heading,text],index) => `<section><h2>${esc(heading)}</h2><p>${esc(text)}</p>
      ${pageKey==="privacy" && index===2 ? `<p>${link("https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",sw?"Sera ya faragha ya GitHub":"GitHub privacy statement")}</p>` : ""}
      ${pageKey==="accessibility" && index===1 ? `<p>${link("https://www.w3.org/TR/WCAG22/","WCAG 2.2")}</p>` : ""}
      ${pageKey==="terms" && index===4 ? `<p>${link("copyright.html",SITE_POLICIES.copyright[lang].title)}</p>` : ""}
      </section>`).join("")}<p><a class="button button-primary" href="contact.html">${sw?"Hali ya mawasiliano":"Contact information"}</a></p></article></section>`;
  }

  function renderContact() {
    const sw = lang === "sw";
    const t = (en, kis) => sw ? kis : en;
    const copy = pageCopy("contact");
    return `${pageHero({...copy, intro:""})}
      <section class="section"><div class="section-inner narrow">
        <h2>${t("Online enquiries are temporarily unavailable","Huduma ya mawasiliano mtandaoni haipatikani kwa sasa")}</h2>

        <p><a class="button button-primary" href="privacy.html">${t("Privacy Policy","Sera ya faragha")}</a></p>
      </div></section>`;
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
      ${pageHero({...copy, intro:""})}
      <section class="section organization-directory-section" aria-labelledby="org-directory-heading">
        <div class="section-inner">
          <div class="section-header"><h2 id="org-directory-heading">${esc(copy.directoryTitle)}</h2></div>
          <p><a class="button button-outline" href="country-united-states.html#us-research-team">${sw?"Timu ya maabara ya Marekani":"Explore the U.S. laboratory team"} ↗</a></p>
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
        <h4>${esc(teamGroupLabel(section.title))}</h4>
        <ul>
          ${section.people.map(renderOrganizationPerson).join("")}
        </ul>
      </article>
    `;
  }

  function profileLookupKey(name) { const key=slug(name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.\s*/i, "")); return key==="nicholas-mwale"?"nicolas-mwale":key; }

  function investigatorProfile(person) {
    const key = profileLookupKey(person.name);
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
    return `<div class="investigator-meta">${affiliation ? `<span>${esc(affiliation)}</span>` : ""}${country ? `<span>${esc(sw && country === "United States" ? "Marekani" : country)}</span>` : ""}${valid ? `<span class="investigator-orcid"><span class="orcid-symbol" aria-hidden="true">iD</span><a href="https://orcid.org/${esc(id)}" target="_blank" rel="noopener noreferrer">${esc(id)} <span aria-hidden="true">↗</span></a></span>` : ""}</div>`;
  }

  function renderOrganizationPerson(person) {
    const details = [person.role, person.affiliation].filter(Boolean).join(", ");
    const collective = ["Principal Investigators", "Associate Directors", "Project Leads", "Core Leads", "External Advisory Panel", "Directors"].includes(person.name);
    const image = investigatorProfile(person).image || person.image;
    const initials = person.name.trim().split(/\s+/).map(part => part.charAt(0)).filter(Boolean).slice(0, 3).join("").toUpperCase();
    const placeholder = collective ? `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="24" cy="14" r="5"/><circle cx="10" cy="19" r="3.5"/><circle cx="38" cy="19" r="3.5"/><path d="M14 37v-5a10 10 0 0 1 20 0v5M3 34v-4a7 7 0 0 1 9-7M45 34v-4a7 7 0 0 0-9-7"/></svg>` : esc(initials);
    return `
      <li class="org-person">
        <div class="org-portrait" aria-hidden="true">${image && !image.endsWith("profile-placeholder.svg") ? `<img src="${esc(image)}" alt="" loading="lazy" data-portrait-fallback><div class="org-portrait-fallback" hidden>${placeholder}</div>` : placeholder}</div>
        <div class="org-person-details"><strong>${esc(investigatorProfile(person).displayName || person.name)}</strong>${Object.hasOwn(INVESTIGATOR_PROFILES,profileLookupKey(person.name)) ? `<a href="${profileHref(profileLookupKey(person.name))}">${lang==="sw"?"Wasifu":"Profile"} ↗</a>` : ""}
        ${collective ? (details ? `<span>${esc(details)}</span>` : "") : `${person.role ? `<span>${esc(person.role)}</span>` : ""}${investigatorMetadata(person)}`}</div>
      </li>
    `;
  }

  function teamDirectory() {
    const records = Object.entries(INVESTIGATOR_PROFILES).map(([key, profile]) => ({...profile, key, assignments: [...(profile.additionalGroups || [])], roles: []}));
    const byKey = new Map(records.map(p => [p.key, p]));
    const add = (person, group) => {
      const key = profileLookupKey(person.name);
      const p = byKey.get(key);
      if (!p) return;
      if (!p.assignments.includes(group)) p.assignments.push(group);
      if (person.role && !p.roles.includes(person.role)) p.roles.push(person.role);
    };
    const g = SITE_DATA.teamGovernance;
    for (const [key, title] of [["administration", "Administration"], ["zambiaAdministrativeCore", "Zambia Administrative Core"], ["advisoryBoard", "Advisory Board"]]) g[key].forEach(p => add(p,title));
    SITE_DATA.organizationChart.sections.forEach(section => section.people.forEach(p => add(p, section.title)));
    for (const person of records) {
      const memberships=pilotMembershipsForProfile(person.key);
      if (memberships.length) {
        for(const group of new Set(memberships.map(m=>m.programGroup))) if(!person.assignments.includes(group)) person.assignments.push(group);
        person.pilotRoles=memberships;
      }
    }
    return records.sort((a,b) => a.name.localeCompare(b.name));
  }

  function teamGroupLabel(value) {
    return lang === "sw" ? ({"Laboratory and Research Operations":"Shughuli za maabara na utafiti","AMTRIP Current Fellows":"Watafiti wa sasa wa AMTRIP","Advisory Board":"Bodi ya Ushauri"}[value] || value) : value;
  }

  function renderTeam() {
    const sw = lang === "sw";
    const people = teamDirectory();
    const options = (values) => [...new Set(values.filter(Boolean))].sort().map(v => `<option value="${esc(v)}">${esc(sw && v === "United States" ? "Marekani" : teamGroupLabel(v))}</option>`).join("");
    return `
      ${pageHero({eyebrow: sw ? "Watu" : "People", title: sw ? "Timu na Washirika" : "Team and Collaborators", intro: ""})}
      <section class="section team-directory"><div class="section-inner">
        <h2>${sw ? "Orodha ya timu ya utafiti" : "Research Team Directory"}</h2>
        <p><a class="button button-outline" href="country-united-states.html#us-research-team">${sw?"Timu ya maabara ya Marekani":"U.S. laboratory team and research areas"} ↗</a></p>
        <form id="team-filter" class="team-filters" role="search">
          <label>${sw ? "Tafuta" : "Search"}<input name="query" type="search" placeholder="${sw ? "Jina, taasisi au jukumu" : "Name, institution or role"}"></label>
          <label>${sw ? "Nchi" : "Country"}<select name="country"><option value="">${sw ? "Zote" : "All countries"}</option>${options(people.map(p=>p.country))}</select></label>
          <label>${sw ? "Kundi" : "Consortium group"}<select name="group"><option value="">${sw ? "Zote" : "All groups"}</option>${options(people.flatMap(p=>p.assignments))}</select></label>
          <button type="reset">${sw ? "Futa" : "Clear filters"}</button>
        </form>
        <p id="team-count" role="status" aria-live="polite">${people.length} ${sw ? "watu" : "people"}</p>
        <div class="team-results">${people.map(renderDirectoryProfile).join("")}</div>
        <p id="team-empty" hidden>${sw ? "Hakuna matokeo." : "No matching profiles. Try another search or clear the filters."}</p>
      </div></section>
      <section class="section section-compact team-institutions"><div class="section-inner"><a class="button button-outline" href="sites.html#partner-institutions">${sw ? "Tazama taasisi washirika" : "Explore partner institutions"}</a></div></section>`;
  }

  function renderDirectoryProfile(p) {
    const initials = p.name.split(/\s+/).map(v=>v[0]).slice(0,3).join("").toUpperCase();
    return `<article class="team-profile" data-key="${esc(p.key)}">
      <div class="team-portrait" aria-hidden="true">${p.image && !p.image.endsWith("profile-placeholder.svg") ? `<img src="${esc(p.image)}" alt="" loading="lazy" data-portrait-fallback><span hidden>${esc(initials)}</span>` : esc(initials)}</div>
      <div class="team-profile-info"><h3>${esc(p.displayName || p.name)}</h3>${p.professionalTitle || p.roles.length ? `<p class="team-role">${esc(p.professionalTitle || p.roles.join(" · "))}</p>` : ""}${investigatorMetadata(p)}
        ${p.assignments.length ? `<ul class="team-memberships" aria-label="${lang === "sw" ? "Vikundi" : "Consortium groups"}">${p.assignments.map(g=>`<li>${esc(teamGroupLabel(g))}</li>`).join("")}</ul>` : ""}${renderExtendedInvestigator(p)}${pageKey!=="profile"?`<p><a href="${profileHref(p.key)}">${lang === "sw" ? "Ukurasa wa wasifu" : "Individual profile page"} ↗</a></p>`:""}</div></article>`;
  }

  function renderIndividualProfile() {
    const {investigator:p,fellow:f}=profileRecord(personKey);
    const sw=lang==="sw", name=p?.displayName || p?.name || f?.displayName || f?.name || "Researcher";
    const title=p?.professionalTitle || p?.roles?.join(" · ") || "";
    const affiliation=p?.affiliation || f?.affiliation || "";
    return `${pageHero({eyebrow:sw?"Wasifu wa mwanatimu":"Team member profile",title:name,intro:[title,affiliation,p?.country||f?.country].filter(Boolean).join(" · ")})}
    <section class="section team-directory"><div class="section-inner"><p><a href="team.html">${sw?"Orodha ya timu ya utafiti":"Research Team Directory"}</a>${f?` · <a href="training.html?program=${encodeURIComponent(f.program)}#fellows-directory">${esc(f.program)} ${sw?"Watafiti na wahitimu":"Fellows and Alumni"}</a>`:""}</p>
    ${p?renderDirectoryProfile(p):renderFellowProfile(f)}
    ${p&&f?`<p>${esc([f.program,fellowMembership(f)].filter(Boolean).join(" · "))}</p>`:""}
    </div></section>`;
  }

  function renderExtendedInvestigator(p) {
    if (!p.biography && !p.interests?.length && !p.publications?.length && !p.pilotRoles?.length && !p.projectRoles?.length) return "";
    const sw = lang === "sw";
    const items = (p.publications || []).filter(x => x.journal);
    const other = (p.publications || []).filter(x => !x.journal);
    const citation = x => `<li><strong>${esc(x.title)}</strong><span>${esc(x.authors)}</span><span><i>${esc(x.journal)}</i>${esc([x.year, x.volume ? x.volume + (x.issue ? `(${x.issue})` : "") : "", x.pages].filter(Boolean).join(" · ") ? " · " + [x.year, x.volume ? x.volume + (x.issue ? `(${x.issue})` : "") : "", x.pages].filter(Boolean).join(" · ") : "")}</span>${x.type !== "Journal article" ? `<span>${esc(x.type)}</span>` : ""}${typeof x.url === "string" && /^https:\/\//i.test(x.url) ? `<span><a href="${safeHref(x.url)}" target="_blank" rel="noopener noreferrer">${sw ? "Kiungo cha chapisho" : "Research output link"} ↗</a></span>` : ""}</li>`;
    return `<details class="team-extended"${pageKey==="profile"?" open":""}><summary>${sw ? "Wasifu kamili" : "View full profile"}</summary><div class="team-extended-body" lang="en">
      ${p.qualifications ? `<p class="team-qualifications">${esc(p.qualifications)}</p>` : ""}
      ${p.projectRoles?.length ? `<h4>Project roles and programme affiliations</h4><ul class="team-interests">${p.projectRoles.map(r=>`<li><strong>${esc(r.role)}</strong> · <a href="${safeHref(r.href)}">${esc(r.program)}</a></li>`).join("")}</ul>` : ""}
      ${p.pilotRoles?.length ? `<h4>Pilot projects</h4><ul class="team-interests">${p.pilotRoles.map(r=>`<li><strong>${esc(r.role)}</strong> · <a href="${safeHref(r.href)}">${esc(r.program)}</a></li>`).join("")}</ul>` : ""}
      ${p.biography ? `<h4>Biography</h4><p>${esc(p.biography)}</p>` : ""}
      ${p.interests?.length ? `<h4>Research interests</h4><ul class="team-interests">${p.interests.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${items.length ? `<h4>${p.publicationSource ? "Selected publications" : "Publications and conference abstracts"} (${items.length})</h4><p class="team-citation-note">${esc(p.publicationSource || "Bibliographic details supplied by the investigator; author lists may be incomplete.")}</p><ol class="team-citations">${items.map(citation).join("")}</ol>` : ""}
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
        const hay = normalize([p.name,p.displayName,p.professionalTitle,p.affiliation,p.country,p.orcid,...p.roles,...p.assignments,...(p.pilotRoles || []).flatMap(r=>[r.role,r.program]),...(p.interests || [])].join(" "));
        const match = query.every(q=>hay.includes(q)) && (!country || p.country === country) && (!group || p.assignments.includes(group));
        cards.get(p.key).hidden = !match;
        if (match) count++;
      });
      $("#team-count").textContent = lang === "sw" ? `${count} kati ya ${records.length} watu` : `${count} of ${records.length} people`;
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
          <img src="${esc(image)}" alt="${esc(investigatorProfile(person).displayName || person.name)} profile image">
        </figure>
        <div class="profile-card-body">
          <p class="tag">${esc(person.role)}</p>
          <h3>${esc(investigatorProfile(person).displayName || person.name)}</h3>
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
        <a href="${safeHref(program.page)}">${esc(label("learnMore"))}</a>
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
        <a href="${safeHref(program.page)}">${esc(label("learnMore"))}</a>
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
            ${subPrograms.map((item) => `<a href="${safeHref(item.page)}"><span>${esc(item.name)}</span><small>${esc(item.fullName)}</small><em>${esc(label("moreInformation"))}</em></a>`).join("")}
          </div>
        </div>
        <a href="${safeHref(program.page)}">${esc(label("learnMore"))}</a>
      </article>
    `;
  }

  function renderProgramPanel(program) {
    const projects = SITE_DATA.projects.filter((project) => program.projectIds.includes(project.id));
    const subPrograms = program.id === "zamdapp" ? zamdappSubPrograms() : [];
    return `
      <article class="program-panel" id="${esc(program.id)}">
        <div>
          <h2>${esc(program.name)}</h2>
          <p class="lead">${esc(program.fullName)}</p>
          
          <div class="tag-list">${program.themes.map((theme) => `<span>${esc(theme)}</span>`).join("")}</div>
          ${subPrograms.length ? renderSubProgramLinks(subPrograms) : ""}
          <a class="button button-primary" href="${safeHref(program.page)}">${esc(label("learnMore"))}</a>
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
          ${subPrograms.map((item) => `<a href="${safeHref(item.page)}"><span>${esc(item.name)}</span><small>${esc(item.fullName)}</small><em>${esc(label("moreInformation"))}</em></a>`).join("")}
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
        <div class="project-card-footer">
          <p><strong>${esc(label("projectStatus"))}:</strong> ${esc(project.status)}</p>
          <a href="${safeHref(detailHref)}">${esc(label("viewDetails"))}</a>
        </div>
      </article>
    `;
  }

  function renderProjectDirectoryRow(project) {
    const detailHref = projectPageHref(project);
    return `
      <article class="card project-card project-directory-row" id="${esc(project.id)}" data-program="${esc(project.program)}" data-country="${esc(project.countries.join("|"))}" data-theme="${esc(project.theme)}" data-status="${esc(project.status)}">
        <div class="project-directory-copy">
          <h3>${esc(project.title)}</h3>
          <div class="project-directory-meta">
            <strong>${esc(project.theme)}</strong><span>${esc(project.countries.join(" · "))}</span><span><span class="sr-only">${esc(label("projectStatus"))}: </span>${esc(project.status)}</span>
          </div>
        </div>
        <a class="project-directory-link" href="${safeHref(detailHref)}" aria-label="${esc(label("viewDetails")+": "+project.title)}">${esc(label("viewDetails"))} <span aria-hidden="true">→</span></a>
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
            <h2 id="${esc(group.id)}-heading">${esc(groupCopy.title)}</h2>
            
          </div>
          <div class="grid project-directory-rows">${projects.map(renderProjectDirectoryRow).join("")}</div>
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
        ${site.image ? `<img src="${esc(site.image)}" alt="${esc(site.imageAlt || label("siteAlt"))}">` : ""}
        <div class="card-body">
          <h3>${esc(site.country)}</h3>
          <a class="cs-text-link" href="${countryHref(site.country)}">${lang === "sw" ? "Maelezo ya nchi" : "View country"} ↗</a>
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

  function latestPublications(limit) {
    return [...SITE_DATA.publications].sort((a,b)=>publicationDateParts(b).key-publicationDateParts(a).key).slice(0,limit);
  }

  function renderHomePublication(pub) {
    const url = publicationArticleUrl(pub, publicationIds(pub));
    return `<article class="home-latest-citation">
      <p class="home-citation-meta">${esc(pub.year)} · ${esc(pub.program)}</p>
      <div><h3>${esc(pub.title)}</h3><p>${esc(pub.authors)}</p><p class="home-citation-journal">${esc(pub.journal)}</p>
      ${url ? `<a href="${safeHref(url)}" target="_blank" rel="noopener noreferrer">${esc(lang === "sw" ? "Soma makala" : "View article")} ↗</a>` : ""}</div></article>`;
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
          ${articleUrl ? `<a href="${safeHref(articleUrl)}" target="_blank" rel="noopener noreferrer">View Article</a>` : ""}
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
      ${text ? `<p>${esc(text)}</p>` : ""}
      ${href ? `<a href="${safeHref(href)}">${esc(label("learnMore"))}</a>` : ""}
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
      const project = SITE_DATA.projects.find(item => item.id === card.id);
      const text = [card.textContent, card.dataset.program, card.dataset.country, card.dataset.theme, card.dataset.status, project?.description || "", project?.detail || ""].join(" ").toLowerCase();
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
      const layout = $(".project-directory-layout");
      if (layout) layout.hidden = cards.every(card => card.hidden);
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

  function showPortraitFallback(image) {
    if (!image.matches?.("img[data-portrait-fallback]") || !image.nextElementSibling) return;
    image.hidden = true;
    image.nextElementSibling.hidden = false;
  }
  if (typeof document.addEventListener === "function") {
    document.addEventListener("error", event => showPortraitFallback(event.target), true);
  }
  render();
})();
