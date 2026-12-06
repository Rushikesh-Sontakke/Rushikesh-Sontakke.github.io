(() => {
  "use strict";

  const C = window.CARD;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };

  const params = new URLSearchParams(location.search);
  if (params.has("og")) document.documentElement.classList.add("og-mode");

  // Language: ?lang= wins, then the last choice, then the browser's language.
  let lang = (() => {
    const q = params.get("lang");
    if (q === "zh" || q === "en") return q;
    const saved = store.get("card-lang");
    if (saved === "zh" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  })();
  const t = (v) => (v && typeof v === "object" && "zh" in v ? v[lang] : v);
  const ui = (key) => esc(t(C.ui[key]));
  const pageURL = () => location.href.split(/[?#]/)[0];
  const repoURL = (repo) => `https://github.com/${C.person.githubHandle}/${repo}`;
  const ext = `target="_blank" rel="noopener"`;

  // ---------- Icons ----------
  const S = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const F = (d) => `<path d="${d}" fill="currentColor"/>`;
  const ICONS = {
    mail: S("M3.5 6h17v12h-17z") + S("M4 7l8 6 8-6"),
    github: F("M12 .7C5.7.7.6 5.8.6 12.1c0 5 3.3 9.3 7.8 10.8.6.1.8-.2.8-.6v-2c-3.2.7-3.8-1.5-3.8-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.3 1 .1-.8.4-1.3.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.1v3.2c0 .3.2.7.8.6a11.4 11.4 0 0 0 7.8-10.8C23.4 5.8 18.3.7 12 .7z"),
    linkedin: F("M5 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3.1 9.3h3.8V21H3.1zM9.3 9.3h3.6v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21h-3.8v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9.3z"),
    pin: S("M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z") + S("M12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z"),
    share: S("M12 3.5v11") + S("M7.5 8 12 3.5 16.5 8") + S("M5 12.5V20h14v-7.5"),
    save: S("M9.5 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z") + S("M3.5 20c0-3.3 2.7-5.8 6-5.8s6 2.5 6 5.8") + S("M19 8v6M16 11h6"),
    qr: S("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z") + S("M14 14h2.5v2.5H14zM18 18h2v2h-2zM18 14h2M14 18.5V20h2"),
  };
  const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

  // ---------- QR ----------
  function qrSVG(url, alt) {
    if (typeof window.qrcode !== "function") return "";
    const q = window.qrcode(0, "M");
    q.addData(url);
    q.make();
    return q.createSvgTag({ cellSize: 6, margin: 0, scalable: true, alt });
  }

  // ---------- Radar chart ----------
  function radarSVG() {
    const data = C.chart.radar;
    const n = data.length, W = 380, H = 330, cx = 190, cy = 168, R = 108;
    const at = (i, r) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const rings = [0.25, 0.5, 0.75, 1]
      .map((f) => `<polygon class="r-ring" points="${pts(data.map((_, i) => at(i, R * f)))}"/>`).join("");
    const spokes = data
      .map((_, i) => { const [x, y] = at(i, R); return `<line class="r-spoke" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; })
      .join("");
    const shapePts = data.map((d, i) => at(i, (R * d.v) / 100));
    const dots = shapePts.map(([x, y]) => `<circle class="r-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/>`).join("");
    const labels = data.map((d, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const cos = Math.cos(a), sin = Math.sin(a);
      const [x, y] = at(i, R + 14);
      const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
      const top = sin < -0.9 ? -22 : sin > 0.9 ? 14 : -4;
      const xs = x.toFixed(1);
      return `<text class="r-label" x="${xs}" y="${(y + top).toFixed(1)}" text-anchor="${anchor}">${esc(t(d))}<tspan class="r-val" x="${xs}" dy="18">${d.v}</tspan></text>`;
    }).join("");
    const summary = `${t(C.chart.source)}: ` + data.map((d) => `${t(d)} ${d.v}`).join(", ");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(summary)}">
      <defs><linearGradient id="temper-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f0d58a" stop-opacity=".9"/>
        <stop offset=".38" stop-color="#b8743a" stop-opacity=".85"/>
        <stop offset=".72" stop-color="#7a4a8e" stop-opacity=".8"/>
        <stop offset="1" stop-color="#3c5f9a" stop-opacity=".8"/>
      </linearGradient></defs>
      ${rings}${spokes}
      <polygon class="r-shape" fill="url(#temper-fill)" points="${pts(shapePts)}"/>
      ${dots}${labels}
    </svg>`;
  }

  // ---------- Rendering ----------
  function renderChrome() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant-TW" : "en";
    document.title = t(C.ui.title);
    $$("[data-ui]").forEach((el) => { el.textContent = t(C.ui[el.dataset.ui]); });
    $$("[data-nav]").forEach((el) => { el.textContent = t(C.ui.nav[el.dataset.nav]); });
    $("#site-nav").setAttribute("aria-label", lang === "zh" ? "主要導覽" : "Main");
    const langBtn = $("#lang");
    langBtn.textContent = t(C.ui.langBtn);
    langBtn.setAttribute("aria-label", t(C.ui.langLabel));
    $("#btn-share-top").innerHTML = ui("share");
    $("#qr-title").textContent = t(C.ui.qrTitle);
    $("#qr-close").textContent = t(C.ui.close);
    $("#card-hint").textContent = t(C.ui.cardHint);
    $("#card").setAttribute("aria-label", `${C.person.name}: ${t(C.ui.cardHint)}`);
  }

  function renderHero() {
    const h = C.hero;
    $("#hero-text").innerHTML = `
      <h1>${esc(t(h.headline))}</h1>
      <p class="hero-intro">${esc(t(h.intro))}</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#projects">${ui("ctaProjects")}</a>
        <a class="btn" href="#contact">${ui("ctaContact")}</a>
      </div>
      <dl class="hero-facts">${h.facts.map((f) => `<div><dt>${esc(t(f.k))}</dt><dd>${esc(t(f.v))}</dd></div>`).join("")}</dl>`;
  }

  function renderCard() {
    const p = C.person, ch = C.chart;
    const front = $("#card-front"), back = $("#card-back");
    front.setAttribute("aria-label", t(C.ui.front));
    back.setAttribute("aria-label", t(C.ui.back));

    front.innerHTML = `
      <div class="f-id">
        <p class="f-name">${esc(p.name)}</p>
        <p class="f-role">${esc(t(p.role))}</p>
        <p class="f-school">${esc(t(p.school))}</p>
      </div>
      <p class="seal" lang="zh-Hant" title="${esc(t(ch.sealTitle))}" aria-label="${esc(t(ch.sealTitle))}">${esc(ch.archetype.zh)}</p>
      <ul class="f-contact">
        <li><a href="mailto:${esc(p.email)}">${icon("mail")}<span>${esc(p.email)}</span></a></li>
        <li><a href="${esc(p.github)}" ${ext}>${icon("github")}<span>${esc(p.githubHandle)}</span></a></li>
        <li><a href="${esc(p.linkedin)}" ${ext}>${icon("linkedin")}<span>LinkedIn</span></a></li>
        <li><span>${icon("pin")}<span>${esc(t(p.location))}</span></span></li>
      </ul>`;

    const qr = qrSVG(pageURL(), t(C.ui.scanSite));
    back.innerHTML = `
      <div class="b-text">
        <p class="b-source">${esc(t(ch.source))}</p>
        <p class="b-arch" lang="zh-Hant">${esc(ch.archetype.zh)}</p>
        <p class="b-arch-en">${esc(ch.archetype.en)}</p>
        <p class="b-name">${esc(p.name)}</p>
      </div>
      ${qr ? `<div class="b-qr"><div class="b-qr-box">${qr}</div><p>${ui("scanSite")}</p></div>` : ""}`;
  }

  function renderProjects() {
    const feature = (f) => `
      <article class="feature">
        <div>
          <p class="f-kind">${esc(t(f.kind))}</p>
          <h3>${esc(t(f.title))}</h3>
          <p class="f-desc">${esc(t(f.desc))}</p>
          <p class="f-result">${esc(t(f.result))}</p>
          <p class="f-stack">${esc(f.stack.join(", "))}</p>
          <div class="f-links">${f.links.map((l, i) => {
            const href = l.url || repoURL(l.repo);
            return `<a class="btn${i === 0 ? " btn-primary" : ""}" href="${esc(href)}" ${ext} aria-label="${esc(t(l.label))}: ${esc(t(f.title))}">${l.repo ? icon("github") : ""}${esc(t(l.label))}</a>`;
          }).join("")}</div>
        </div>
        <div class="pipe">
          <p class="pipe-title">${ui("pipeline")}</p>
          <ol>${f.pipeline.map((s) => `<li>${esc(t(s))}</li>`).join("")}</ol>
        </div>
      </article>`;

    const other = (o) => {
      const title = t(o.title);
      return `
      <article class="other">
        <h4>${esc(title)}</h4>
        <p class="o-repo">${esc(o.repo)}</p>
        <p class="o-desc">${esc(t(o.desc))}</p>
        <p class="o-stack">${esc(o.stack.join(", "))}</p>
        <p class="o-links">
          <a href="${esc(repoURL(o.repo))}" ${ext} aria-label="${ui("code")}: ${esc(title)}">${ui("code")}</a>
          ${o.live ? `<a href="${esc(o.live)}" ${ext} aria-label="${ui("live")}: ${esc(title)}">${ui("live")}</a>` : ""}
        </p>
      </article>`;
    };

    $("#projects").innerHTML = `
      <div class="section-head">
        <h2>${ui("projects")}</h2>
        <p class="section-note">${ui("projectsNote")}</p>
      </div>
      ${C.featured.map(feature).join("")}
      <h3 class="others-head">${ui("others")}</h3>
      <div class="others">${C.others.map(other).join("")}</div>
      <p class="all-repos"><a href="${esc(C.person.github)}?tab=repositories" ${ext}>${ui("allRepos")}</a></p>`;
  }

  function renderExperience() {
    $("#experience").innerHTML = `
      <div class="section-head"><h2>${ui("experience")}</h2></div>
      <ol class="timeline">${C.experience.map((e) => `
        <li>
          <p class="when">${esc(t(e.when))}</p>
          <div class="what">
            <h3>${esc(t(e.title))}</h3>
            <p class="org">${esc(t(e.org))}</p>
            <p>${esc(t(e.text))}</p>
          </div>
        </li>`).join("")}
      </ol>`;
  }

  function renderSkills() {
    $("#skills").innerHTML = `
      <div class="section-head"><h2>${ui("skills")}</h2></div>
      <dl class="skills">${C.skills.map((s) => `<div class="skill"><dt>${esc(t(s.k))}</dt><dd>${esc(s.v)}</dd></div>`).join("")}</dl>`;
  }

  function renderChart() {
    const ch = C.chart;
    $("#chart").innerHTML = `
      <div class="chart-inner">
        <div class="chart-radar">${radarSVG()}</div>
        <div class="chart-text">
          <h2>${ui("chart")}</h2>
          <p class="chart-arch" lang="zh-Hant">${esc(ch.archetype.zh)}</p>
          ${lang === "en" ? `<p class="chart-arch-en">${esc(ch.archetype.en)}</p>` : ""}
          <p class="chart-fit">${esc(t(ch.fit))}</p>
          <p class="chart-weak">${esc(t(ch.weak))}</p>
          <p class="chart-fortune">${esc(t(ch.fortune))}</p>
          <p class="chart-links">
            <a href="assets/innora-card.png" ${ext}>${ui("chartCard")}</a>
            <a href="${esc(ch.quizUrl)}" ${ext}>${ui("chartQuiz")}</a>
          </p>
        </div>
      </div>`;
  }

  function renderContact() {
    const p = C.person;
    $("#contact").innerHTML = `
      <div class="section-head">
        <h2>${ui("contact")}</h2>
        ${C.ui.contactNote ? `<p class="section-note">${ui("contactNote")}</p>` : ""}
      </div>
      <p class="contact-big"><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></p>
      <div class="contact-links">
        <a class="btn" href="${esc(p.github)}" ${ext}>${icon("github")}GitHub</a>
        <a class="btn" href="${esc(p.linkedin)}" ${ext}>${icon("linkedin")}LinkedIn</a>
        <button class="btn" type="button" data-action="save">${icon("save")}${ui("save")}</button>
        <button class="btn" type="button" data-action="share">${icon("share")}${ui("shareSite")}</button>
        <button class="btn" type="button" data-action="qr">${icon("qr")}${ui("qr")}</button>
      </div>`;
    $("#footer").innerHTML = `<p>© 2026 ${esc(p.name)}. ${ui("footer")}</p>`;
  }

  function render() {
    renderChrome();
    renderHero();
    renderCard();
    renderProjects();
    renderExperience();
    renderSkills();
    renderChart();
    renderContact();
    setFlipped(flipped);
    markCurrent();
  }

  // ---------- Card flip ----------
  let flipped = false;
  function setFlipped(f) {
    flipped = f;
    const card = $("#card"), front = $("#card-front"), back = $("#card-back");
    card.classList.toggle("is-flipped", f);
    front.inert = f;
    back.inert = !f;
    front.setAttribute("aria-hidden", String(f));
    back.setAttribute("aria-hidden", String(!f));
  }
  const card = $("#card");
  card.setAttribute("role", "group");
  card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    setFlipped(!flipped);
  });
  // Keyboard users flip with a real button-like control on the card itself.
  card.tabIndex = 0;
  card.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target === card) { e.preventDefault(); setFlipped(!flipped); }
  });

  // ---------- Header: scrolled state, mobile menu, current section ----------
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#menu-btn"), nav = $("#site-nav");
  const setMenu = (open) => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open)); };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  let currentId = "";
  function markCurrent() {
    $$("[data-nav]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.nav === currentId)));
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { currentId = en.target.id; markCurrent(); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["projects", "experience", "skills", "chart", "contact"].forEach((id) => io.observe(document.getElementById(id)));
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- Share ----------
  async function share() {
    const data = { title: t(C.ui.title), text: t(C.ui.shareText), url: pageURL() };
    if (navigator.share) {
      try { await navigator.share(data); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(data.url);
      toast(t(C.ui.copied));
    } catch {
      toast(t(C.ui.copyFailed));
    }
  }

  // ---------- vCard ----------
  const vEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
  function saveContact() {
    const p = C.person;
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Sontakke;Rushikesh;;;",
      `FN:${vEsc(p.name)}`,
      `TITLE:${vEsc(t(p.role))}`,
      `ORG:${vEsc(p.org)}`,
      `EMAIL;TYPE=INTERNET:${p.email}`,
      `URL:${pageURL()}`,
      `URL;TYPE=GitHub:${p.github}`,
      `URL;TYPE=LinkedIn:${p.linkedin}`,
      `ADR;TYPE=WORK:;;;${vEsc(p.city)};;;${vEsc(p.country)}`,
      `NOTE:${vEsc(`${t(C.chart.source)}: ${t(C.chart.archetype)}`)}`,
      "END:VCARD",
    ];
    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/vcard;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Rushikesh_Sontakke.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t(C.ui.saved));
  }

  // ---------- QR dialog ----------
  function openQR() {
    const url = pageURL();
    const svg = qrSVG(url, t(C.ui.qrTitle));
    $("#qr-box").innerHTML = svg || `<p>${ui("qrMissing")}</p>`;
    $("#qr-url").textContent = url;
    $("#qr-dialog").showModal();
  }

  // ---------- Wiring ----------
  $("#lang").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    store.set("card-lang", lang);
    render();
  });
  $("#btn-share-top").addEventListener("click", share);
  document.addEventListener("click", (e) => {
    const act = e.target.closest("[data-action]");
    if (!act) return;
    ({ save: saveContact, share, qr: openQR })[act.dataset.action]?.();
  });
  const dlg = $("#qr-dialog");
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  render();
})();
