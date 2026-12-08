(() => {
  "use strict";

  const T = {
    ru: {
      greeting: "С Новым 2027 годом!",
      tagline: "Соберите заказ и покажите его официанту",
      cart: "Корзина",
      yourOrder: "Ваш заказ",
      add: "Добавить",
      subtotal: "Сумма",
      service: "Обслуживание",
      total: "Итого",
      clear: "Очистить",
      showWaiter: "Показать официанту",
      back: "Назад к меню",
      empty: "Корзина пуста",
      hint: "Это ещё не заказ: покажите экран официанту, он оформит его.",
      hours: "Часы работы:",
      karaoke: "Музыка и караоке до",
      allergy: "Если у вас аллергия на продукты, пожалуйста, предупредите персонал.",
      tenge: "Все цены указаны в тенге.",
      photos: "Фотографии блюд носят ознакомительный характер и могут отличаться от оригинала.",
      clearConfirm: "Очистить корзину?",
      loadError: "Не удалось загрузить меню. Обновите страницу."
    },
    kz: {
      greeting: "Жаңа 2027 жылыңызбен!",
      tagline: "Тапсырысыңызды жинап, даяшыға көрсетіңіз",
      cart: "Себет",
      yourOrder: "Сіздің тапсырысыңыз",
      add: "Қосу",
      subtotal: "Сома",
      service: "Қызмет көрсету",
      total: "Барлығы",
      clear: "Тазалау",
      showWaiter: "Даяшыға көрсету",
      back: "Мәзірге оралу",
      empty: "Себет бос",
      hint: "Бұл әлі тапсырыс емес: экранды даяшыға көрсетіңіз, ол тапсырысты рәсімдейді.",
      hours: "Жұмыс уақыты:",
      karaoke: "Әуен (караоке) өшетін уақыт:",
      allergy: "Азық-түлікке аллергияңыз болса, қызметкерлерге хабарлаңыз.",
      tenge: "Бағалардың барлығы теңгеде көрсетілген.",
      photos: "Тағамдардың суреттері таныстыру мақсатында көрсетілген және түпнұсқадан өзгеше болуы мүмкін.",
      clearConfirm: "Себетті тазалау керек пе?",
      loadError: "Мәзір жүктелмеді. Бетті жаңартыңыз."
    }
  };

  const LS_LANG = "kamila-lang";
  const LS_CART = "kamila-cart-v1";
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = store.get(LS_LANG) === "kz" ? "kz" : "ru";
  let menu = null;
  let settings = {};
  let activeSection = null;
  const index = new Map(); // "itemId|v" -> {item, variant, cat}
  let cart = new Map();    // key -> qty

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const t = (k) => (T[lang] && T[lang][k]) || T.ru[k] || "";
  const L = (o) => (o ? (o[lang] || o.ru || "") : "");
  const fmt = (n) => n.toLocaleString("ru-RU").replace(/ /g, " ") + " " + (settings.currency || "₸");

  /* ---------- data ---------- */
  fetch("menu.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(init)
    .catch(() => { $("#menu").innerHTML = ""; $("#menu").append(el("p", "error", t("loadError"))); });

  function init(data) {
    menu = data;
    settings = data.settings || {};
    document.body.classList.toggle("ny", !!settings.newYear);
    if (settings.newYear) startSnow();

    for (const s of menu.sections) for (const c of s.categories) for (const it of c.items) {
      if (it.variants) it.variants.forEach((v, i) => index.set(it.id + "|" + i, { item: it, variant: v, cat: c }));
      else index.set(it.id + "|0", { item: it, variant: null, cat: c });
    }
    loadCart();
    activeSection = menu.sections[0].id;
    renderAll();
    bindGlobal();
  }

  /* ---------- cart ---------- */
  function loadCart() {
    try {
      const raw = JSON.parse(store.get(LS_CART) || "[]");
      for (const [k, q] of raw) if (index.has(k) && q > 0) cart.set(k, Math.min(99, q | 0));
    } catch (e) {}
  }
  function saveCart() { store.set(LS_CART, JSON.stringify([...cart])); }
  const priceOf = (k) => { const e = index.get(k); return e.variant ? e.variant.price : e.item.price; };
  function setQty(k, q) {
    q = Math.max(0, Math.min(99, q));
    if (q) cart.set(k, q); else cart.delete(k);
    saveCart();
    refreshSteppers(k);
    renderCartBar(true);
    if (!$("#sheet").hidden) renderSheet();
  }
  function totals() {
    let sum = 0, count = 0;
    for (const [k, q] of cart) { sum += priceOf(k) * q; count += q; }
    const fee = Math.round(sum * (settings.serviceFee || 0) / 100);
    return { sum, fee, total: sum + fee, count };
  }

  /* ---------- render ---------- */
  function renderAll() {
    document.documentElement.lang = lang === "kz" ? "kk" : "ru";
    document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll("[data-k]").forEach((n) => { n.textContent = settings[n.dataset.k] || ""; });
    document.querySelectorAll("[data-i18n='service']").forEach((n) => { n.textContent = t("service") + " " + (settings.serviceFee || 0) + "%"; });
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    renderTabs();
    renderMenu();
    renderCartBar(false);
    if (!$("#sheet").hidden) renderSheet();
    if (!$("#waiter").hidden) renderWaiter();
  }

  function renderTabs() {
    const tabs = $(".tabs");
    tabs.innerHTML = "";
    for (const s of menu.sections) {
      const b = el("button", null, L(s.title));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(s.id === activeSection));
      b.addEventListener("click", () => {
        if (activeSection === s.id) return;
        activeSection = s.id;
        renderTabs(); showSection();
        window.scrollTo({ top: $("#bar").offsetTop, behavior: "auto" });
      });
      tabs.append(b);
    }
  }

  function renderMenu() {
    const root = $("#menu");
    root.innerHTML = "";
    for (const s of menu.sections) {
      const sec = el("div", "section");
      sec.dataset.section = s.id;
      for (const c of s.categories) sec.append(renderCat(c));
      root.append(sec);
    }
    showSection();
  }

  function renderCat(c) {
    const box = el("section", "cat");
    box.id = "cat-" + c.id;
    const title = el("h2", "cat__title", L(c.title));
    if (c.img) {
      const ban = el("div", "cat__banner");
      const img = el("img");
      img.src = c.img; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
      ban.append(img, title);
      box.append(ban);
    } else {
      const p = el("div", "cat__plain"); p.append(title); box.append(p);
    }
    const ul = el("ul", "items");
    for (const it of c.items) ul.append(renderItem(it));
    box.append(ul);
    return box;
  }

  function stepper(k) {
    const wrap = el("div", "step-slot");
    wrap.dataset.key = k;
    fillStepper(wrap, k);
    return wrap;
  }
  function fillStepper(wrap, k) {
    const q = cart.get(k) || 0;
    wrap.innerHTML = "";
    if (!q) {
      const b = el("button", "add", "+");
      b.type = "button"; b.setAttribute("aria-label", t("add"));
      b.addEventListener("click", () => setQty(k, 1));
      wrap.append(b);
    } else {
      const s = el("div", "step");
      const minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "−1");
      const out = el("output", null, String(q));
      const plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "+1");
      minus.addEventListener("click", () => setQty(k, (cart.get(k) || 0) - 1));
      plus.addEventListener("click", () => setQty(k, (cart.get(k) || 0) + 1));
      s.append(minus, out, plus);
      wrap.append(s);
    }
  }
  function refreshSteppers(k) {
    document.querySelectorAll('.step-slot[data-key="' + CSS.escape(k) + '"]').forEach((w) => fillStepper(w, k));
  }

  function renderItem(it) {
    const li = el("li", "item");
    li.append(el("div", "item__name", L(it.name)));
    if (it.desc) li.append(el("div", "item__desc", L(it.desc)));
    if (it.variants) {
      const vs = el("div", "variants");
      it.variants.forEach((v, i) => {
        const row = el("div", "variant");
        row.append(el("span", "variant__label", L(v.label)));
        const right = el("div", "variant__right");
        right.append(el("span", "price", fmt(v.price)), stepper(it.id + "|" + i));
        row.append(right);
        vs.append(row);
      });
      li.append(vs);
    } else {
      const side = el("div", "item__side");
      side.append(el("span", "price", fmt(it.price)), stepper(it.id + "|0"));
      li.append(side);
    }
    return li;
  }

  function showSection() {
    document.querySelectorAll(".section").forEach((s) => { s.hidden = s.dataset.section !== activeSection; });
    renderChips();
  }

  /* ---------- chips + scrollspy ---------- */
  let observer = null;
  function renderChips() {
    const chips = $("#chips");
    chips.innerHTML = "";
    const sec = menu.sections.find((s) => s.id === activeSection);
    for (const c of sec.categories) {
      const b = el("button", "chip", L(c.title));
      b.type = "button"; b.dataset.cat = c.id;
      b.addEventListener("click", () => {
        const target = document.getElementById("cat-" + c.id);
        const y = target.getBoundingClientRect().top + window.scrollY - $("#bar").offsetHeight - 8;
        window.scrollTo({ top: y, behavior: "smooth" });
      });
      chips.append(b);
    }
    if (observer) observer.disconnect();
    const visible = new Map();
    observer = new IntersectionObserver((entries) => {
      for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null);
      let best = null, bestTop = Infinity;
      for (const [id, top] of visible) if (top != null && Math.abs(top) < bestTop) { best = id; bestTop = Math.abs(top); }
      if (best) setActiveChip(best.slice(4));
    }, { rootMargin: "-130px 0px -55% 0px" });
    document.querySelectorAll('.section[data-section="' + activeSection + '"] .cat').forEach((c) => observer.observe(c));
    setActiveChip(sec.categories[0].id);
  }
  function setActiveChip(id) {
    const chips = $("#chips");
    chips.querySelectorAll(".chip").forEach((c) => {
      const on = c.dataset.cat === id;
      if (on && !c.classList.contains("is-active")) {
        chips.scrollTo({ left: c.offsetLeft - chips.clientWidth / 2 + c.clientWidth / 2, behavior: "smooth" });
      }
      c.classList.toggle("is-active", on);
    });
  }

  /* ---------- cart UI ---------- */
  function renderCartBar(bump) {
    const bar = $("#cartbar");
    const tt = totals();
    bar.hidden = tt.count === 0;
    $("#cartCount").textContent = tt.count;
    $("#cartSum").textContent = fmt(tt.sum);
    if (bump && tt.count) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
  }

  function lineName(k) {
    const e = index.get(k);
    return L(e.item.name) + (e.variant ? "\u00a0· " + L(e.variant.label).replace(/ /g, "\u00a0") : "");
  }

  function renderSheet() {
    const list = $("#cartList");
    list.innerHTML = "";
    if (!cart.size) {
      list.append(el("li", "empty", t("empty")));
    }
    for (const [k, q] of cart) {
      const li = el("li");
      li.append(el("div", null, lineName(k)));
      li.append(el("div", "meta", fmt(priceOf(k)) + " × " + q + " = " + fmt(priceOf(k) * q)));
      const s = stepper(k); s.classList.add("step");
      li.append(s);
      list.append(li);
    }
    const tt = totals();
    const tot = $("#totals");
    tot.innerHTML = "";
    if (cart.size) {
      tot.append(row(t("subtotal"), fmt(tt.sum)), row(t("service") + " " + settings.serviceFee + "%", fmt(tt.fee)), row(t("total"), fmt(tt.total), "grand"));
    }
    $("#waiterBtn").disabled = !cart.size;
    $("#clearBtn").disabled = !cart.size;
  }
  function row(a, b, cls) { const d = el("div", cls); d.append(el("span", null, a), el("span", null, b)); return d; }

  function renderWaiter() {
    const list = $("#waiterList");
    list.innerHTML = "";
    const other = lang === "ru" ? "kz" : "ru";
    for (const [k, q] of cart) {
      const e = index.get(k);
      const li = el("li");
      li.append(el("span", "q", q + " ×"));
      const n = el("span", "n", lineName(k));
      const alt = e.item.name[other];
      if (alt && alt !== e.item.name[lang]) n.append(el("span", "sub", alt));
      li.append(n, el("span", "p", fmt(priceOf(k) * q)));
      list.append(li);
    }
    const tt = totals();
    const tot = $("#waiterTotals");
    tot.innerHTML = "";
    tot.append(row(t("subtotal"), fmt(tt.sum)), row(t("service") + " " + settings.serviceFee + "%", fmt(tt.fee)), row(t("total"), fmt(tt.total), "grand"));
    const now = new Date();
    $("#waiterTime").textContent = now.toLocaleDateString("ru-RU") + " · " + now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  }

  function openSheet() { renderSheet(); $("#sheet").hidden = false; document.body.style.overflow = "hidden"; }
  function closeSheet() { $("#sheet").hidden = true; document.body.style.overflow = ""; }

  function bindGlobal() {
    document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
      if (lang === b.dataset.lang) return;
      lang = b.dataset.lang; store.set(LS_LANG, lang);
      const y = window.scrollY; renderAll(); window.scrollTo(0, y);
    }));
    $("#cartbar").addEventListener("click", openSheet);
    $("#sheet").addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(); });
    $("#clearBtn").addEventListener("click", () => {
      if (!confirm(t("clearConfirm"))) return;
      const keys = [...cart.keys()]; cart.clear(); saveCart();
      keys.forEach(refreshSteppers); renderCartBar(false); renderSheet(); closeSheet();
    });
    $("#waiterBtn").addEventListener("click", () => {
      if (!cart.size) return;
      renderWaiter(); closeSheet();
      $("#waiter").hidden = false; $("#waiter").scrollTop = 0; document.body.style.overflow = "hidden";
    });
    $("#waiterBack").addEventListener("click", () => { $("#waiter").hidden = true; document.body.style.overflow = ""; });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!$("#waiter").hidden) $("#waiterBack").click(); else if (!$("#sheet").hidden) closeSheet();
    });
  }

  /* ---------- snow ---------- */
  function startSnow() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = $("#snow"), ctx = cv.getContext("2d");
    let w, h, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 2), running = true;
    function size() {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, w * h / 11000));
      flakes = Array.from({ length: n }, () => mk(true));
    }
    function mk(any) {
      const r = Math.random() * 2.2 + 0.6;
      return { x: Math.random() * w, y: any ? Math.random() * h : -5, r, s: r * 0.35 + 0.25, a: Math.random() * Math.PI * 2, o: Math.random() * 0.5 + 0.3 };
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.s; f.a += 0.01; f.x += Math.sin(f.a) * 0.3;
        if (f.y > h + 5) Object.assign(f, mk(false));
        ctx.globalAlpha = f.o;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    size(); window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }
})();
