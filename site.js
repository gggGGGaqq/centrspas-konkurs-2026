(() => {
  "use strict";
  const ui = globalThis.interfaceCopy;
  const {branches, services, contactSource} = globalThis.branchContent;
  const facts = globalThis.companyFacts;
  const $ = (selector) => document.querySelector(selector);
  const animationPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const params = new URL(location.href).searchParams;
  const locales = ["ru", "kk", "en"];
  let language = locales.includes(params.get("lang")) ? params.get("lang") : "ru";
  const branchSectors = ["all", "oil", "mining"];
  const serviceSectors = ["all", "mining", "oil", "other"];
  const state = {
    service: serviceSectors.includes(params.get("service")) ? params.get("service") : "all",
    branch: branchSectors.includes(params.get("sector")) ? params.get("sector") : "all",
    search: params.get("city") || "",
    client: 0
  };
  const t = (id) => ui[id][language];
  const local = (object) => object[language];
  const dom = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  };
  const link = (title, href, className) => {
    const element = dom("a", className, title);
    element.href = href;
    return element;
  };
  const setParameters = (url, sector, city) => {
    url.searchParams.set("lang", language);
    if (state.service === "all") url.searchParams.delete("service");
    else url.searchParams.set("service", state.service);
    if (sector === "all") url.searchParams.delete("sector");
    else url.searchParams.set("sector", sector);
    if (city) url.searchParams.set("city", city);
    else url.searchParams.delete("city");
    return url;
  };
  function remember() {
    try { history.replaceState(null, "", setParameters(new URL(location.href), state.branch, state.search)); }
    catch { /* The offline file also works in browsers that restrict local history. */ }
  }
  function animateUpdate(element) {
    if (!animationPreference.matches || !element.animate) return;
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate([
      {opacity: .52, transform: "translateY(5px)"},
      {opacity: 1, transform: "translateY(0)"}
    ], {duration: 215, easing: "ease-out"});
  }
  function chips(parent, list, selected, choose) {
    const buttons = list.map((key) => {
      const button = dom("button", "", t(key));
      button.type = "button";
      button.dataset.filter = key;
      button.setAttribute("aria-pressed", String(key === selected));
      button.addEventListener("click", () => {
        choose(key);
        parent.querySelector('[data-filter="' + key + '"]').focus({preventScroll:true});
      });
      return button;
    });
    parent.replaceChildren(...buttons);
  }
  function directoryAction(sector, city, label) {
    const destination = setParameters(new URL(location.href), sector, city);
    destination.hash = "branches";
    const anchor = link(label, destination.href, "text-link");
    anchor.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      state.branch = sector;
      state.search = city;
      $("#query").value = state.search;
      renderDirectory();
      remember();
      location.hash = "branches";
      $("#branches").scrollIntoView();
      $(".directory").focus({preventScroll:true});
    });
    return anchor;
  }
  function renderServices() {
    chips($("#service-filters"), serviceSectors, state.service, (key) => {
      state.service = key;
      renderServices();
      remember();
      animateUpdate($("#services-list"));
    });
    document.querySelectorAll("[data-sector]").forEach(card => {
      const destination = setParameters(new URL(location.href), state.branch, state.search);
      destination.searchParams.set("service", card.dataset.sector);
      destination.hash = "catalog";
      card.href = destination.href;
    });
    const rows = services.filter(item => state.service === "all" || item.industry === state.service).map(item => {
      const row = dom("details", "service-row");
      const summary = dom("summary");
      const title = dom("span");
      title.append(dom("span", "service-industry", t(item.industry)), dom("span", "service-name", local(item.title)));
      const toggle = dom("span", "service-toggle");
      toggle.setAttribute("aria-hidden", "true");
      summary.append(title, toggle);
      const body = dom("div", "service-info");
      const controls = dom("div", "service-links");
      const featuredBranch = branches.find(branch => branch.contact === item.branchContact);
      if (featuredBranch) {
        controls.append(directoryAction(featuredBranch.industry, local(featuredBranch.city), t("training")));
      } else {
        controls.append(directoryAction(item.industry === "other" ? "all" : item.industry, "", t("contactService")));
      }
      controls.append(link(t("official"), item.url, "source-link"));
      body.append(dom("p", "", local(item.body)));
      if (item.caseBody) {
        const example = dom("div", "service-example");
        example.append(dom("p", "", local(item.caseBody)), link(t("official"), item.caseUrl, "source-link"));
        body.append(example);
      }
      body.append(controls);
      row.append(summary, body);
      return row;
    });
    $("#services-list").replaceChildren(...rows);
  }
  function searchText(value) {
    return value.toLocaleLowerCase().normalize("NFKC").replace(/ё/g,"е").replace(/[’'«»]/g,"").trim();
  }
  function renderResults() {
    const query = searchText(state.search);
    const hits = branches.filter(branch => {
      const names = [...Object.values(branch.city), ...Object.values(branch.name)].join(" ");
      return (state.branch === "all" || state.branch === branch.industry) && searchText(names).includes(query);
    });
    $("#result-count").textContent = t("count") + " · " + hits.length;
    const items = hits.map(branch => {
      const card = dom("article", "branch-item");
      const title = dom("h4", "", local(branch.name));
      const info = dom("div", "branch-info");
      info.append(dom("div", "city", local(branch.city)), title);
      const contact = dom("div", "branch-contact");
      contact.append(link(branch.contact, "mailto:" + branch.contact, "email"), link(t("branchProfile"), branch.url, "source-link profile-link"));
      card.append(info, contact);
      return card;
    });
    if (items.length === 0) {
      const empty = dom("div", "empty", t("empty"));
      const reset = dom("button", "", t("reset"));
      reset.type = "button";
      reset.addEventListener("click", () => {
        state.branch = "all";
        state.search = "";
        $("#query").value = "";
        renderDirectory(); remember(); $("#query").focus();
      });
      empty.append(reset); items.push(empty);
    }
    $("#branch-list").replaceChildren(...items);
    $("#branch-list").scrollTop = 0;
  }
  function renderDirectory() {
    chips($("#branch-filters"), branchSectors, state.branch, (key) => {
      state.branch = key;
      renderDirectory();
      remember();
      animateUpdate($("#branch-list"));
    });
    renderResults();
  }
  function renderClients() {
    const buttons = facts.clients.map((client, index) => {
      const button = dom("button", "client" + (client.logo ? "" : " no-logo"));
      button.type = "button";
      button.setAttribute("aria-pressed", String(index === state.client));
      button.setAttribute("aria-controls", "client-detail");
      if (client.logo) {
        const image = dom("img"); image.alt = ""; image.src = client.logo; image.loading = "lazy"; button.append(image);
      }
      button.append(dom("span", "", client.name));
      button.addEventListener("click", () => {
        state.client = index;
        renderClients();
        $("#client-list").children[index].focus({preventScroll:true});
        animateUpdate($("#client-detail"));
      });
      return button;
    });
    $("#client-list").replaceChildren(...buttons);
    let detail = $("#client-detail");
    if (!detail) {
      detail = dom("div", "client-detail"); detail.id = "client-detail"; detail.setAttribute("aria-live","polite");
      $("#client-list").after(detail);
    }
    const current = facts.clients[state.client];
    detail.replaceChildren(dom("strong","",current.name),dom("p","",local(current.body)),link(t("official"),current.url,"source-link"));
  }
  function renderFacts() {
    $("#metrics").replaceChildren(...facts.metrics.map(metric => {
      const block = dom("div","stat"); block.append(dom("strong","",metric.value),dom("span","",local(metric.label))); return block;
    }));
    const note = $("#metric-note"); note.textContent = t("brochure") + " · " + facts.metrics[0].date; note.href = facts.metrics[0].url;
    $("#partner-title").textContent = local(facts.partner.title);
    $("#partner-body").textContent = local(facts.partner.body);
    $("#partner-source").href = facts.partner.url;
    $("#timeline").replaceChildren(...facts.history.map(event => {
      const row = dom("div","timeline-row"); const entry = dom("div");
      entry.append(dom("p","",local(event.text)),link(t("official"),event.url,"source-link"));
      row.append(dom("div","year",event.year),entry); return row;
    }));
    const sources = facts.sources.map(source => link(local(source.title),source.url));
    sources.push(link(t("branchNav"),"https://centrspas.kz/filiali/"),link(t("brochure"),contactSource),link(t("sourceContacts"),"https://centrspas.kz/contacts/"),link(t("assetSources"),"assets/asset-sources.txt"));
    $("#source-list").replaceChildren(...sources.filter((item,index,array) => array.findIndex(other=>other.href===item.href) === index));
    renderClients();
  }
  function closeNav() {
    $("#nav").classList.remove("open"); $("#menu-toggle").setAttribute("aria-expanded","false");
  }
  function render() {
    document.documentElement.lang = language; document.title = t("code") + " — " + t("topic");
    document.querySelector('meta[name="description"]').content = t("intro");
    document.querySelectorAll("[data-t]").forEach(node => {node.textContent = t(node.dataset.t);});
    document.querySelectorAll("[data-alt]").forEach(node => {node.alt = t(node.dataset.alt);});
    document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed",String(button.dataset.lang === language)));
    $("#query").placeholder = t("placeholder"); $("#query").value = state.search;
    $(".brand").setAttribute("aria-label", t("code") + " · " + t("home"));
    $(".languages").setAttribute("aria-label", t("lang"));
    $("#menu-toggle").setAttribute("aria-label",t("menu"));
    $("#service-filters").setAttribute("aria-label",t("services")); $("#branch-filters").setAttribute("aria-label",t("branches"));
    renderFacts(); renderServices(); renderDirectory();
  }
  $("#query").addEventListener("input", event => {state.search = event.target.value; renderResults(); remember();});
  document.querySelectorAll("[data-sector]").forEach(card => card.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    state.service = card.dataset.sector;
    renderServices();
    remember();
    location.hash = "catalog";
    $("#catalog").scrollIntoView();
    $("#catalog").focus({preventScroll:true});
    animateUpdate($("#services-list"));
  }));
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
    const expandedServices = [...document.querySelectorAll(".service-row")].map(row => row.open);
    language = button.dataset.lang; render(); remember();
    document.querySelectorAll(".service-row").forEach((row,i) => {row.open = Boolean(expandedServices[i]);});
  }));
  $("#menu-toggle").addEventListener("click", () => {const open = $("#nav").classList.toggle("open");$("#menu-toggle").setAttribute("aria-expanded",String(open));});
  $("#nav").addEventListener("click", closeNav);
  document.addEventListener("keydown", event => {if(event.key==="Escape" && $("#nav").classList.contains("open")) {closeNav();$("#menu-toggle").focus();}});
  render();
})();
