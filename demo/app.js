{
const M = window.MENU;
const LANGS = ["ru", "kz", "en"];
const HTML_LANG = { ru: "ru", kz: "kk", en: "en" };

const UI = {
  ru: { title:"Меню", kitchen:"Кухня", bar:"Бар", search:"Поиск по меню", close:"Закрыть", cart:"Заказ",
    heroLine:"Соберите заказ в корзину и покажите его официанту.",
    add:"Добавить", less:"Убрать одну", more:"Добавить ещё", subtotal:"Сумма", service:"Обслуживание 10%", total:"Итого",
    table:"Номер стола", comment:"Комментарий для кухни", commentPh:"Например: без лука", show:"Показать официанту",
    clear:"Очистить", clearSure:"Точно очистить?", empty:"Пока пусто", emptyHint:"Добавьте блюда и напитки из меню — заказ сохранится, даже если закрыть вкладку.",
    nothing:"Ничего не нашлось", serviceNote:"Цены в тенге. Обслуживание 10% добавляется к счёту.",
    demo:"Демо-версия электронного меню. Казахский и английский — демо-перевод.", added:"Добавлено", pos:["позиция","позиции","позиций"] },
  kz: { title:"Мәзір", kitchen:"Ас үй", bar:"Бар", search:"Мәзірден іздеу", close:"Жабу", cart:"Тапсырыс",
    heroLine:"Тапсырысты себетке жинап, даяшыға көрсетіңіз.",
    add:"Қосу", less:"Біреуін алып тастау", more:"Тағы қосу", subtotal:"Сомасы", service:"Қызмет көрсету 10%", total:"Барлығы",
    table:"Үстел нөмірі", comment:"Асханаға ескертпе", commentPh:"Мысалы: пиязсыз", show:"Даяшыға көрсету",
    clear:"Тазалау", clearSure:"Шынымен тазалау?", empty:"Әзірге бос", emptyHint:"Мәзірден тағам мен сусын қосыңыз — бетті жапсаңыз да тапсырыс сақталады.",
    nothing:"Ештеңе табылмады", serviceNote:"Бағалар теңгемен. Шотқа 10% қызмет көрсету қосылады.",
    demo:"Электронды мәзірдің демо-нұсқасы. Қазақша және ағылшынша — демо-аударма.", added:"Қосылды", pos:["позиция","позиция","позиция"] },
  en: { title:"Menu", kitchen:"Kitchen", bar:"Bar", search:"Search the menu", close:"Close", cart:"Order",
    heroLine:"Add dishes to your order and show it to your waiter.",
    add:"Add", less:"Remove one", more:"Add one more", subtotal:"Subtotal", service:"Service 10%", total:"Total",
    table:"Table number", comment:"Note for the kitchen", commentPh:"e.g. no onion", show:"Show to waiter",
    clear:"Clear", clearSure:"Clear order?", empty:"Nothing here yet", emptyHint:"Add dishes and drinks from the menu — your order is kept even if you close the tab.",
    nothing:"Nothing found", serviceNote:"Prices in tenge. A 10% service charge is added to the bill.",
    demo:"Demo of a digital menu. Kazakh and English are demo translations.", added:"Added", pos:["item","items","items"] }
};

/* ---------- storage (safe) ---------- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

let lang = LANGS.includes(store.get("hh-lang")) ? store.get("hh-lang") : "ru";
let tab = "kitchen";
let cart = store.get("hh-cart-v1", {});   // { "itemId" | "itemId|v": qty }
let query = "";

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tr = (x, l = lang) => x == null ? "" : (typeof x === "string" ? x : x[LANGS.indexOf(l)] || x[0]);
const t = k => UI[lang][k];
const money = n => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " " + M.currency;
const img = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=72`;
const plural = (n, f) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? f[1] : f[2]; };

// index of all items
const INDEX = {};
for (const side of ["kitchen", "bar"]) for (const c of M[side]) for (const it of c.items) if (!it.sub) INDEX[it.id] = { it, cat: c, side };

function parseKey(key){
  const [id, vi] = key.split("|");
  const rec = INDEX[id]; if (!rec) return null;
  const it = rec.it;
  if (vi != null && it.v && it.v[+vi]) return { it, cat: rec.cat, price: it.v[+vi][1], vlabel: it.v[+vi][0] };
  if (vi == null && typeof it.p === "number") return { it, cat: rec.cat, price: it.p, vlabel: null };
  return null;
}
// drop keys that no longer exist in the menu
for (const k of Object.keys(cart)) if (!parseKey(k) || !(cart[k] > 0)) delete cart[k];

/* ---------- icons ---------- */
const I_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const I_MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function control(key, name){
  const q = cart[key] || 0;
  const nm = esc(name);
  if (!q) return `<button type="button" class="add" data-act="add" data-key="${key}" aria-label="${esc(t("add"))}: ${nm}">${I_PLUS}</button>`;
  return `<div class="step" data-key="${key}">
    <button type="button" data-act="dec" data-key="${key}" aria-label="${esc(t("less"))}: ${nm}">${I_MINUS}</button>
    <b aria-live="polite">${q}</b>
    <button type="button" data-act="add" data-key="${key}" aria-label="${esc(t("more"))}: ${nm}">${I_PLUS}</button></div>`;
}

function photo(id, alt){
  return `<div class="ph"><img src="${img(id, 760, 475)}" srcset="${img(id, 760, 475)} 1x, ${img(id, 1400, 875)} 2x" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
}

function itemHTML(it, catLabel){
  const name = tr(it.n);
  const desc = it.d ? `<p class="item__d">${esc(tr(it.d))}</p>` : "";
  const top = it.img ? photo(it.img, name) : "";
  const pre = catLabel ? `<span class="res-cat">${esc(catLabel)}</span>` : "";
  if (it.v){
    const vars = it.v.map((v, i) => {
      const key = `${it.id}|${i}`;
      return `<div class="var"><span class="var__l">${esc(tr(v[0]))}</span><span class="price">${money(v[1])}</span><span class="ctl" data-slot="${key}">${control(key, name + " — " + tr(v[0]))}</span></div>`;
    }).join("");
    return `<article class="item${it.img ? " item--photo" : ""}">${top}<div class="item__txt">${pre}<h3 class="item__n">${esc(name)}</h3>${desc}</div><div class="vars">${vars}</div></article>`;
  }
  return `<article class="item${it.img ? " item--photo" : ""}">${top}<div class="item__row"><div class="item__txt">${pre}<h3 class="item__n">${esc(name)}</h3>${desc}</div>
    <div class="item__side"><span class="price">${money(it.p)}</span><span class="ctl" data-slot="${it.id}">${control(it.id, name)}</span></div></div></article>`;
}

/* ---------- render menu ---------- */
const main = $("#menu"), chips = $("#chips"), nav = $("#nav");

function renderMenu(){
  if (query) return renderSearch();
  nav.classList.remove("is-search");
  const cats = M[tab];
  chips.innerHTML = cats.map(c => `<a href="#c-${c.id}" data-cat="${c.id}">${esc(tr(c.t))}</a>`).join("");
  main.innerHTML = cats.map(c => {
    const n = c.items.filter(i => !i.sub).length;
    const cover = c.cover ? `<div class="cat__cover ph"><img src="${img(c.cover, 900, 390)}" srcset="${img(c.cover, 900, 390)} 1x, ${img(c.cover, 1600, 700)} 2x" alt="" loading="lazy" decoding="async"></div>` : "";
    const body = c.items.map(it => it.sub ? `<h3 class="sub">${esc(tr(it.sub))}</h3>` : itemHTML(it)).join("");
    return `<section class="cat" id="c-${c.id}" aria-labelledby="h-${c.id}"><div class="cat__h"><h2 id="h-${c.id}">${esc(tr(c.t))}</h2><span>${n}</span></div>${cover}${body}</section>`;
  }).join("");
  document.querySelectorAll(".tabs [data-tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === tab));
  wireImages(); spy();
}

function renderSearch(){
  nav.classList.add("is-search");
  const q = query.toLowerCase();
  const hits = Object.values(INDEX).filter(({ it }) => {
    const hay = [it.n, it.d].map(x => x == null ? "" : (typeof x === "string" ? x : x.join(" "))).join(" ").toLowerCase();
    return hay.includes(q);
  });
  main.innerHTML = hits.length
    ? `<section class="cat">${hits.map(({ it, cat }) => itemHTML(it, tr(cat.t))).join("")}</section>`
    : `<p class="noresult">${esc(t("nothing"))}</p>`;
  wireImages();
}

function wireImages(){
  main.querySelectorAll(".ph img").forEach(im => {
    const ok = () => im.classList.add("ok");
    const bad = () => im.closest(".ph").classList.add("fail");
    if (im.complete && im.naturalWidth) ok(); else if (im.complete) bad();
    im.addEventListener("load", ok, { once: true });
    im.addEventListener("error", bad, { once: true });
  });
}

/* ---------- scroll spy for chips ---------- */
let io;
function spy(){
  if (io) io.disconnect();
  if (!("IntersectionObserver" in window)) return;
  io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting){
      const id = e.target.id.slice(2);
      chips.querySelectorAll("a").forEach(a => {
        const on = a.dataset.cat === id;
        a.classList.toggle("on", on);
        if (on){
          const r = a.getBoundingClientRect(), cr = chips.getBoundingClientRect();
          if (r.left < cr.left || r.right > cr.right) chips.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
        }
      });
    }
  }, { rootMargin: "-190px 0px -60% 0px" });
  main.querySelectorAll(".cat[id]").forEach(s => io.observe(s));
}

/* ---------- cart ---------- */
const bar = $("#cartBar"), sheet = $("#sheet");

function totals(){
  let count = 0, sum = 0;
  for (const [k, q] of Object.entries(cart)){ const r = parseKey(k); if (r){ count += q; sum += r.price * q; } }
  const service = Math.round(sum * M.service);
  return { count, sum, service, total: sum + service };
}

function save(){ store.set("hh-cart-v1", cart); }

function change(key, d){
  const q = Math.max(0, (cart[key] || 0) + d);
  if (q) cart[key] = q; else delete cart[key];
  save();
  // refresh every control for this key on the page
  const r = parseKey(key);
  const name = r ? tr(r.it.n) + (r.vlabel ? " — " + tr(r.vlabel) : "") : "";
  document.querySelectorAll(`[data-slot="${CSS.escape(key)}"]`).forEach(s => {
    s.innerHTML = control(key, name);
    const el = s.firstElementChild; el.classList.add("pop");
  });
  updateBar(d > 0);
  if (sheet.open) renderCart();
}

function updateBar(bump){
  const { count, total } = totals();
  bar.hidden = count === 0;
  $("#cartCount").textContent = count;
  $("#cartSum").textContent = money(total);
  bar.setAttribute("aria-label", `${t("cart")}: ${count} ${plural(count, t("pos"))}, ${money(total)}`);
  if (bump){ bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
}

function renderCart(){
  const keys = Object.keys(cart);
  const list = $("#cartList");
  $("#cartEmpty").hidden = keys.length > 0;
  $("#cartForm").hidden = keys.length === 0;
  $("#sheetFoot").hidden = keys.length === 0;
  list.innerHTML = keys.map(k => {
    const r = parseKey(k); if (!r) return "";
    const name = tr(r.it.n);
    return `<div class="line"><div class="line__t"><p class="line__n">${esc(name)}</p>${r.vlabel ? `<p class="line__v">${esc(tr(r.vlabel))}</p>` : ""}</div>
      <span class="ctl" data-slot="${k}">${control(k, name + (r.vlabel ? " — " + tr(r.vlabel) : ""))}</span><span class="price">${money(r.price * cart[k])}</span></div>`;
  }).join("");
  const s = totals();
  $("#sums").innerHTML = `<div><span>${esc(t("subtotal"))}</span><span>${money(s.sum)}</span></div>
    <div><span>${esc(t("service"))}</span><span>${money(s.service)}</span></div>
    <div class="tot"><span>${esc(t("total"))}</span><span>${money(s.total)}</span></div>`;
}

function openCart(){ resetClear(); renderCart(); if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", ""); }
function closeCart(){ if (sheet.close) sheet.close(); else sheet.removeAttribute("open"); }

let clearArmed = false;
const clearBtn = $("#clearBtn");
function resetClear(){ clearArmed = false; clearBtn.textContent = t("clear"); clearBtn.classList.remove("warn"); }
function clearCart(){
  cart = {}; save(); store.set("hh-note", ""); $("#note").value = "";
  renderMenu(); updateBar(false); renderCart();
}

/* ---------- waiter screen (always in Russian for staff) ---------- */
const waiter = $("#waiter");
function openWaiter(){
  const keys = Object.keys(cart); if (!keys.length) return;
  const s = totals();
  const tbl = $("#table").value.trim();
  $("#wTable").textContent = tbl ? "Стол № " + tbl : "Стол не указан";
  $("#wList").innerHTML = keys.map(k => {
    const r = parseKey(k);
    return `<li><span class="q">${cart[k]}×</span><span class="nm">${esc(tr(r.it.n, "ru"))}${r.vlabel ? `<small>${esc(tr(r.vlabel, "ru"))}</small>` : ""}</span><span class="pr">${money(r.price * cart[k])}</span></li>`;
  }).join("");
  const note = $("#note").value.trim();
  $("#wNote").hidden = !note; $("#wNote").textContent = note ? "Комментарий: " + note : "";
  $("#wSums").innerHTML = `<div><span>Сумма</span><span>${money(s.sum)}</span></div><div><span>Обслуживание 10%</span><span>${money(s.service)}</span></div><div class="tot"><span>Итого</span><span>${money(s.total)}</span></div>`;
  const d = new Date();
  $("#wTime").textContent = `${s.count} ${plural(s.count, UI.ru.pos)} · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  closeCart();
  waiter.hidden = false; document.body.style.overflow = "hidden";
  try{ document.documentElement.requestFullscreen?.().catch(() => {}); }catch(e){}
  $("#wBack").focus();
}
function closeWaiter(){
  waiter.hidden = true; document.body.style.overflow = "";
  try{ if (document.fullscreenElement) document.exitFullscreen(); }catch(e){}
}

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = HTML_LANG[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll(".langs [data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#q").placeholder = t("search");
  $("#note").placeholder = t("commentPh");
  document.title = `НН Lounge & Kitchen — ${t("title")}`;
  renderMenu(); updateBar(false);
  if (sheet.open) renderCart();
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (b){ change(b.dataset.key, b.dataset.act === "add" ? 1 : -1); return; }
});
document.querySelectorAll(".langs [data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("hh-lang", lang); applyLang(); }));
document.querySelectorAll(".tabs [data-tab]").forEach(b => b.addEventListener("click", () => {
  if (tab === b.dataset.tab) return;
  tab = b.dataset.tab; renderMenu();
  const y = nav.getBoundingClientRect().top + scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue("--top"));
  if (scrollY > y) scrollTo({ top: y, behavior: "smooth" });
}));
chips.addEventListener("click", e => {
  const a = e.target.closest("a[data-cat]"); if (!a) return;
  e.preventDefault();
  $("#c-" + a.dataset.cat)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

const searchBtn = $("#searchBtn"), box = $("#searchBox"), q = $("#q");
searchBtn.addEventListener("click", () => {
  const open = box.hidden;
  box.hidden = !open; searchBtn.setAttribute("aria-expanded", open);
  if (open) q.focus(); else { q.value = ""; query = ""; renderMenu(); }
});
q.addEventListener("input", () => {
  query = q.value.trim(); renderMenu();
  if (query) scrollTo({ top: nav.offsetTop - 70 });
});
$("#qClear").addEventListener("click", () => { q.value = ""; query = ""; box.hidden = true; searchBtn.setAttribute("aria-expanded", false); renderMenu(); });

bar.addEventListener("click", openCart);
$("#sheetClose").addEventListener("click", closeCart);
sheet.addEventListener("click", e => { if (e.target === sheet) closeCart(); });
clearBtn.addEventListener("click", () => {
  if (!clearArmed){ clearArmed = true; clearBtn.textContent = t("clearSure"); clearBtn.classList.add("warn"); return; }
  resetClear(); clearCart();
});
$("#showBtn").addEventListener("click", openWaiter);
$("#wBack").addEventListener("click", () => { closeWaiter(); openCart(); });
$("#wDone").addEventListener("click", () => { closeWaiter(); clearCart(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !waiter.hidden) closeWaiter(); });

const tableEl = $("#table"), noteEl = $("#note");
tableEl.value = store.get("hh-table", ""); noteEl.value = store.get("hh-note", "");
tableEl.addEventListener("input", () => store.set("hh-table", tableEl.value));
noteEl.addEventListener("input", () => store.set("hh-note", noteEl.value));

// sticky header line
const top = $("#top");
addEventListener("scroll", () => top.classList.toggle("is-stuck", scrollY > 8), { passive: true });

/* ---------- boot ---------- */
$("#heroImg").innerHTML = `<img src="${img(M.hero, 1100, 900)}" srcset="${img(M.hero, 800, 900)} 800w, ${img(M.hero, 1600, 1100)} 1600w" sizes="(min-width:1100px) 1100px, 100vw" alt="" fetchpriority="high" onerror="this.remove()">`;
$("#credits").textContent = M.credits;
applyLang();
}
