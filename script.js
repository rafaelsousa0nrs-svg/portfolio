/* ==========================================================
   RAFAEL NASCIMENTO — PORTFÓLIO · script.js (v2)
   JavaScript puro. Conteúdo em assets/js/config.js e projects.js
   ========================================================== */
(() => {
  "use strict";
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const CATS = SITE.categories || [];
  const page = document.body.dataset.page;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catLabel = (id) => (CATS.find((c) => c.id === id) || {}).label || id;

  /* ---------- Dropbox ---------- */
  // Converte o link de compartilhamento (…&dl=0) em link que toca no <video> (…&raw=1)
  function dropboxRaw(url) {
    if (!url) return "";
    try {
      const u = new URL(url.trim());
      if (/(^|\.)dropbox\.com$/.test(u.hostname)) { u.searchParams.delete("dl"); u.searchParams.set("raw", "1"); }
      return u.toString();
    } catch (e) { return url; }
  }
  const firstLinked = () => { for (const p of PROJECTS) for (const v of p.videos || []) if (v.dropbox) return v.dropbox; return ""; };

  // HTML de um vídeo. lazy = só carrega quando chegar perto da tela.
  function videoHTML(v, { controls = true, cover = false, title = "" } = {}) {
    if (!v || !v.dropbox) {
      return `<div class="ph nolink"><span class="ph__tag">Sem link</span>
        <span class="ph__label">${esc(title || (v && v.title) || "Vídeo")}<br><small>Cole o link do Dropbox em projects.js → "dropbox"</small></span></div>`;
    }
    return `<video data-lazy-src="${esc(dropboxRaw(v.dropbox))}" ${controls ? "controls" : "muted loop"} playsinline preload="none"
      ${cover ? 'style="object-fit:cover"' : ""} aria-label="${esc(title || v.title || "Vídeo")}"></video>`;
  }

  let lazyIO;
  function lazyVideos(root = document) {
    const vids = $$("video[data-lazy-src]", root);
    const load = (v) => { v.src = v.dataset.lazySrc + "#t=0.5"; v.preload = "metadata"; v.removeAttribute("data-lazy-src"); };
    if (!("IntersectionObserver" in window)) return vids.forEach(load);
    lazyIO = lazyIO || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target); lazyIO.unobserve(e.target); } }), { rootMargin: "300px 0px" });
    vids.forEach((v) => lazyIO.observe(v));
  }
  // Só um vídeo tocando por vez
  document.addEventListener("play", (e) => { $$("video").forEach((v) => { if (v !== e.target && !v.muted) v.pause(); }); }, true);

  /* ---------- Textos do config ---------- */
  function fillConfig() {
    const set = (sel, val) => $$(sel).forEach((el) => (el.textContent = val));
    set("[data-short-name]", SITE.shortName || "RAFAEL");
    set("[data-roles]", SITE.roles || "");
    set("[data-tagline]", SITE.tagline || "");
    set("[data-email]", SITE.email || "");
    set("[data-phone]", SITE.phoneLabel || "");
    set("[data-instagram]", SITE.instagram || "");
    $$("[data-email-link]").forEach((a) => (a.href = "mailto:" + (SITE.email || "")));
    $$("[data-whatsapp-link]").forEach((a) => (a.href = "https://wa.me/" + String(SITE.whatsapp || "").replace(/\D/g, "")));
    $$("[data-instagram-link]").forEach((a) => (a.href = "https://instagram.com/" + (SITE.instagram || "")));
  }

  function renderFooter() {
    const f = $("[data-footer]");
    if (!f) return;
    const icon = {
      ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
      yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor"/></svg>',
      mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>',
      wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 1-.5 1.6c-3.5.5-8-4-7.5-7.5L10.1 7l1 2z" stroke-width="1.2"/></svg>'
    };
    const links = [
      SITE.instagram && [`https://instagram.com/${SITE.instagram}`, "Instagram", icon.ig],
      SITE.youtube && [SITE.youtube, "YouTube", icon.yt],
      SITE.whatsapp && [`https://wa.me/${String(SITE.whatsapp).replace(/\D/g, "")}`, "WhatsApp", icon.wa],
      SITE.email && [`mailto:${SITE.email}`, "E-mail", icon.mail]
    ].filter(Boolean);
    f.innerHTML = `<div class="footer__top">
        <div><p class="footer__name">${esc((SITE.name || "").toUpperCase())}</p><p class="footer__tag">${esc(SITE.tagline || "")}</p></div>
        <div><div class="footer__social">${links.map(([h, l, i]) => `<a href="${esc(h)}" target="_blank" rel="noopener" aria-label="${l}">${i}</a>`).join("")}</div>
        <a class="footer__phone" href="https://wa.me/${esc(String(SITE.whatsapp || "").replace(/\D/g, ""))}" target="_blank" rel="noopener">${esc(SITE.phoneLabel || "")}</a></div>
      </div>
      <div class="footer__bottom"><span>© ${new Date().getFullYear()} ${esc(SITE.name || "")} · Todos os direitos reservados</span>
        <span>${esc(SITE.roles || "")} · ${esc(SITE.location || "")}</span></div>`;
  }

  /* ---------- Cabeçalho e menu ---------- */
  function initHeader() {
    const h = $("[data-header]");
    if (!h) return;
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      h.classList.toggle("is-scrolled", y > (page === "home" ? innerHeight * 0.8 : 10));
      if (!document.body.classList.contains("menu-open")) h.classList.toggle("is-hidden", y > 400 && y > last + 4);
      if (y < last - 4) h.classList.remove("is-hidden");
      last = y;
    };
    addEventListener("scroll", on, { passive: true }); on();
  }
  function initMenu() {
    const btn = $("[data-menu-toggle]"), menu = $("[data-mobile-menu]");
    if (!btn || !menu) return;
    const set = (open) => {
      btn.setAttribute("aria-expanded", open);
      btn.firstElementChild.textContent = open ? "Fechar menu" : "Abrir menu";
      document.body.classList.toggle("is-locked", open);
      document.body.classList.toggle("menu-open", open);
      if (open) { menu.hidden = false; void menu.offsetWidth; menu.classList.add("is-open"); }
      else { menu.classList.remove("is-open"); setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduce ? 0 : 800); }
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); } });
  }

  /* ---------- Animações de entrada ---------- */
  let io;
  function observe(els) {
    if (reduce || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach((e) => io.observe(e));
  }
  function splitWords() {
    $$("[data-split]").forEach((el) => {
      let i = 0;
      const walk = (node) => [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return frag.appendChild(document.createTextNode(" "));
            const o = document.createElement("span"); o.className = "w";
            const s = document.createElement("span"); s.style.setProperty("--i", i++); s.textContent = w;
            o.appendChild(s); frag.appendChild(o);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) walk(ch);
      });
      walk(el);
    });
  }

  /* ==========================================================
     HOME
     ========================================================== */
  function initHome() {
    // Vídeo de fundo
    const host = $("[data-hero-video]");
    const src = SITE.heroVideo || firstLinked();
    if (host) {
      host.innerHTML = src && !reduce
        ? `<video src="${esc(dropboxRaw(src))}" muted loop playsinline autoplay preload="auto"></video>`
        : `<div class="ph"><span class="ph__tag">Placeholder</span><span class="ph__label">Vídeo de abertura<br><small>config.js → heroVideo</small></span></div>`;
    }
    // Destaques
    const feat = $("[data-featured]");
    if (feat) {
      const items = PROJECTS.filter((p) => p.featured);
      const wide = items.filter((p) => p.format !== "vertical");
      const tall = items.filter((p) => p.format === "vertical");
      const order = [[wide.shift(), "wide"], [tall.shift(), "tall"], [wide.shift(), ""], [wide.shift(), ""]].filter(([p]) => p);
      feat.innerHTML = order.map(([p, k]) => {
        const v = (p.videos || []).find((x) => x.dropbox) || (p.videos || [])[0];
        return `<a class="feat ${k ? "feat--" + k : ""}" href="trabalhos.html#${esc(p.category)}" data-reveal>
          <div class="feat__media">${videoHTML(v, { controls: false, cover: true, title: p.title })}</div>
          <div class="feat__info"><span class="feat__title">${esc(p.title)}</span><span class="feat__cat">${esc(catLabel(p.category))}</span></div></a>`;
      }).join("");
      lazyVideos(feat);
      // vídeos de destaque tocam sem som ao passar o mouse
      $$(".feat", feat).forEach((a) => {
        a.addEventListener("mouseenter", () => { const v = $("video", a); if (v && v.src) v.play().catch(() => {}); });
        a.addEventListener("mouseleave", () => { const v = $("video", a); if (v) v.pause(); });
      });
    }
    // Formulário → WhatsApp ou e-mail
    const form = $("[data-contact-form]");
    if (form) {
      let via = "whatsapp";
      $$("[data-send]", form).forEach((b) => b.addEventListener("click", () => (via = b.dataset.send)));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(form));
        const err = $("[data-form-error]", form);
        if (!d.nome.trim() || !d.projeto.trim()) { err.textContent = "Preencha seu nome e conte um pouco sobre o projeto."; return; }
        if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) { err.textContent = "Confira o e-mail digitado."; return; }
        err.textContent = "";
        const msg = `Olá, Rafael! Meu nome é ${d.nome.trim()}${d.email ? ` (${d.email.trim()})` : ""}.\n\n${d.projeto.trim()}`;
        if (via === "email") location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Orçamento — " + d.nome.trim())}&body=${encodeURIComponent(msg)}`;
        else window.open(`https://wa.me/${String(SITE.whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      });
    }
  }

  /* ==========================================================
     TRABALHOS
     ========================================================== */
  function renderBrands() {
    const host = $("[data-brands]");
    if (!host) return;
    const b = SITE.brands || [];
    if (!b.length) { host.closest(".brands").hidden = true; return; }
    const item = (x) => x.logo
      ? `<span class="brand-item"><img src="${esc(x.logo)}" alt="${esc(x.name)}" loading="lazy"></span>`
      : `<span class="brand-item ${/^Marca \d+$/.test(x.name) ? "brand-item--ph" : ""}">${esc(x.name)}</span>`;
    const row = b.map(item).join("");
    host.innerHTML = `<div class="brands__track">${row}${row.replace(/<span class="brand-item/g, '<span aria-hidden="true" class="brand-item')}</div>`;
  }

  function projectHTML(p) {
    const vids = p.videos || [];
    const first = vids.find((v) => v.dropbox) || vids[0];
    const vertical = p.format === "vertical";
    const meta = [catLabel(p.category), p.client, p.year].filter(Boolean).join(" · ");
    const credits = (p.credits || []).length
      ? `<div class="credits"><h4 class="label">Ficha técnica</h4><dl>${p.credits.map((c) =>
          `<div><dt>${esc(c.role)}</dt><dd class="${c.names ? "" : "is-ph"}">${esc(c.names || "Placeholder — preencher")}</dd></div>`).join("")}</dl></div>` : "";
    const list = vids.length > 1
      ? `<ul class="proj__list" aria-label="Vídeos deste projeto">${vids.map((v, i) =>
          `<li><button type="button" data-swap="${i}" aria-current="${v === first}" class="${v.dropbox ? "" : "no-link"}">${esc(v.title)}</button></li>`).join("")}</ul>` : "";
    return `<article class="proj ${vertical ? "proj--vertical" : ""}" id="p-${esc(p.id)}" data-reveal data-project="${esc(p.id)}">
      <div class="proj__media"><div class="proj__player" data-player>${videoHTML(first, { title: p.title })}</div>${list}</div>
      <div class="proj__body">
        <p class="proj__meta">${esc(meta)}</p>
        <h3 class="proj__title">${esc(p.title)}</h3>
        <p class="proj__desc ${p.description ? "" : "is-ph"}">${esc(p.description || "Placeholder — conte a história deste projeto: contexto, ideia, o que você fez e o resultado.")}</p>
        ${p.note ? `<p class="proj__note">${esc(p.note)}</p>` : ""}
        ${credits}
      </div></article>`;
  }

  function reelsHTML(items) {
    return `<div class="reels">${items.map((p) => {
      const v = (p.videos || [])[0];
      return `<figure class="reel-card" data-reveal style="margin:0"><div class="reel-card__player">${videoHTML(v, { title: p.title })}</div>
        <figcaption class="reel-card__title">${esc(p.title)}</figcaption></figure>`;
    }).join("")}</div>`;
  }

  function initWorks() {
    renderBrands();
    const tabs = $("[data-tabs]"), panel = $("[data-panel]");
    const count = (id) => PROJECTS.filter((p) => p.category === id).length;
    tabs.innerHTML = CATS.map((c) => `<button type="button" class="tab" role="tab" id="tab-${c.id}" data-tab="${c.id}" aria-selected="false" aria-controls="panel">${esc(c.label)}<sup>${count(c.id)}</sup></button>`).join("");
    panel.id = "panel";
    const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); return CATS.some((c) => c.id === h) ? h : (CATS.find((c) => count(c.id)) || CATS[0]).id; };

    const show = (id, animate = true) => {
      $$("[data-tab]", tabs).forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === id));
      panel.setAttribute("aria-labelledby", "tab-" + id);
      const render = () => {
        $$("video", panel).forEach((v) => v.pause());
        const items = PROJECTS.filter((p) => p.category === id);
        panel.innerHTML = !items.length
          ? `<p class="empty">Em breve novos trabalhos nesta categoria…</p>`
          : id === "social" ? reelsHTML(items) : items.map(projectHTML).join("");
        lazyVideos(panel);
        observe($$("[data-reveal]", panel));
        panel.classList.remove("is-swapping");
      };
      if (!animate || reduce) return render();
      panel.classList.add("is-swapping"); setTimeout(render, 350);
    };

    tabs.addEventListener("click", (e) => {
      const t = e.target.closest("[data-tab]"); if (!t) return;
      history.replaceState(null, "", "#" + t.dataset.tab);
      show(t.dataset.tab);
    });
    tabs.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const all = $$("[data-tab]", tabs), i = all.indexOf(document.activeElement);
      const n = all[(i + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
      n.focus(); n.click();
    });
    // Trocar vídeo dentro de um projeto
    panel.addEventListener("click", (e) => {
      const b = e.target.closest("[data-swap]"); if (!b) return;
      const art = b.closest("[data-project]");
      const p = PROJECTS.find((x) => x.id === art.dataset.project);
      const v = p.videos[+b.dataset.swap];
      $$("[data-swap]", art).forEach((x) => x.setAttribute("aria-current", x === b));
      const player = $("[data-player]", art);
      player.innerHTML = videoHTML(v, { title: p.title + " — " + v.title });
      const vid = $("video", player);
      if (vid) { vid.src = vid.dataset.lazySrc; vid.removeAttribute("data-lazy-src"); vid.play().catch(() => {}); }
    });
    addEventListener("hashchange", () => show(fromHash()));
    show(fromHash(), false);
  }

  /* ---------- Início ---------- */
  fillConfig();
  renderFooter();
  splitWords();
  initHeader();
  initMenu();
  if (page === "home") initHome();
  if (page === "works") initWorks();
  observe($$("[data-reveal], [data-split]"));
})();
