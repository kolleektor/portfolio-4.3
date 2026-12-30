/**
 * ГЛАВНАЯ СТРАНИЦА «АТМОСФЕРА КОФЕ»
 * ------------------------------------------------------------
 * • меню встроено в этот файл: категории, поиск, карточки
 * • корзина с сохранением в localStorage
 * • модальное окно оформления заказа + маска телефона
 * • отправка в Firestore (или локальное сохранение без ключей)
 * • Honeypot + Cloudflare Turnstile (подключается только при реальном ключе)
 */

/* ───────────────────────── Меню ──────────────────────────── */
// Массив товаров скопирован из menu-data.js напрямую в главный скрипт,
// чтобы меню не ждало загрузки внешнего файла и рисовалось сразу.

const MENU_ITEMS = [
  // ── КОФЕ ────────────────────────────────────────────────────
  {
    id: "cappuccino",
    name: "Капучино",
    volume: "0,3 л",
    price: 150,
    category: "coffee",
    description:
      "Двойной эспрессо и мягкая молочная пенка. Классика, с которой приятно начинать утро.",
    image: "./images/cappuccino.jpg",
    badge: "Хит",
    fallback: "linear-gradient(135deg, #e7c7a7 0%, #b4764d 55%, #5d3522 100%)",
    keywords: ["кофе", "эспрессо", "молоко", "горячий", "классический"],
  },
  {
    id: "latte",
    name: "Латте",
    volume: "0,3 л",
    price: 160,
    category: "coffee",
    description:
      "Нежный кофе с молоком и тонким слоем пены. Мягкий сливочный вкус без горечи.",
    image: "./images/latte.jpg",
    fallback: "linear-gradient(135deg, #f0d9bd 0%, #c58c5d 55%, #6d442b 100%)",
    keywords: ["кофе", "латте", "молоко", "сливочный", "горячий"],
  },
  {
    id: "raf",
    name: "Раф ванильный",
    volume: "0,3 л",
    price: 180,
    category: "coffee",
    description:
      "Бархатистый авторский раф со сливками и натуральной ванилью. Тот самый уютный вкус.",
    image: "./images/raf.jpg",
    badge: "Авторский",
    fallback: "linear-gradient(135deg, #f3dcb8 0%, #bf7a47 55%, #4b2b1b 100%)",
    keywords: ["кофе", "раф", "ванильный", "ваниль", "авторский", "сливки"],
  },
  {
    id: "americano",
    name: "Американо",
    volume: "0,2 л",
    price: 130,
    category: "coffee",
    description:
      "Чистый вкус свежесваренного эспрессо с горячей водой. Бодрит и не перебивает вкус завтрака.",
    image: "./images/americano.jpg",
    fallback: "linear-gradient(135deg, #bf8d66 0%, #5f3a26 55%, #2c1e16 100%)",
    keywords: ["кофе", "американо", "эспрессо", "черный", "горячий"],
  },

  // ── ЧАИ ─────────────────────────────────────────────────────
  {
    id: "tea-berry",
    name: "Облепиховый чай",
    volume: "0,3 л",
    price: 170,
    category: "tea",
    description:
      "Яркий чай с облепихой, апельсином и мёдом. Витаминный заряд для прохладного утра.",
    image: "./images/tea-berry.jpg",
    badge: "Согревает",
    fallback: "linear-gradient(135deg, #f7cf8b 0%, #e08a3d 55%, #9a4a22 100%)",
    keywords: ["чай", "облепиха", "облепиховый", "апельсин", "мед", "ягодный"],
  },
  {
    id: "tea-thyme",
    name: "Чай с чабрецом и мёдом",
    volume: "0,4 л",
    price: 160,
    category: "tea",
    description:
      "Ароматный чёрный чай с душистым чабрецом и ложкой алтайского мёда.",
    image: "./images/tea-thyme.jpg",
    fallback: "linear-gradient(135deg, #e8d2ae 0%, #b98a57 55%, #5d432d 100%)",
    keywords: ["чай", "чабрец", "тимьян", "мед", "черный", "травяной"],
  },

  // ── ЗАВТРАКИ ────────────────────────────────────────────────
  {
    id: "sandwich",
    name: "Сэндвич с лососем",
    volume: "180 г",
    price: 250,
    category: "breakfast",
    description:
      "Поджаренный тост, сливочный творожный сыр, слабосолёный лосось и свежая зелень.",
    image: "./images/sandwich.jpg",
    badge: "Сытный",
    fallback: "linear-gradient(135deg, #f1d6bc 0%, #d68a63 55%, #8c442d 100%)",
    keywords: ["завтрак", "сэндвич", "лосось", "рыба", "тост", "сыр"],
  },
  {
    id: "pancakes",
    name: "Блинчики с беконом",
    volume: "200 г",
    price: 210,
    category: "breakfast",
    description:
      "Тонкие золотистые блинчики с хрустящим беконом. Подаём со сметаной.",
    image: "./images/pancakes.jpg",
    fallback: "linear-gradient(135deg, #f4d79d 0%, #cb8748 55%, #6e3f24 100%)",
    keywords: ["завтрак", "блинчики", "блины", "бекон", "сметана"],
  },
  {
    id: "omelet",
    name: "Омлет с беконом и круассаном",
    volume: "260 г",
    price: 290,
    category: "breakfast",
    description:
      "Пышный омлет с беконом, свежими овощами и хрустящим круассаном. Полноценный завтрак.",
    image: "./images/omelet.jpg",
    fallback: "linear-gradient(135deg, #f6dfa8 0%, #dd9c55 55%, #8a502b 100%)",
    keywords: ["завтрак", "омлет", "бекон", "круассан", "овощи", "яйцо"],
  },
  {
    id: "waffles",
    name: "Вафли с беконом и салатом",
    volume: "240 г",
    price: 270,
    category: "breakfast",
    description:
      "Тёплые вафли, поджаренный бекон и свежий овощной салат с бальзамиком.",
    image: "./images/waffles.jpg",
    fallback: "linear-gradient(135deg, #ecd18f 0%, #bf7e48 55%, #5c3d28 100%)",
    keywords: ["завтрак", "вафли", "бекон", "салат", "овощи"],
  },

  // ── КАШИ ────────────────────────────────────────────────────
  {
    id: "porridge-berries",
    name: "Овсяная каша с ягодами",
    volume: "250 г",
    price: 180,
    category: "porridge",
    description:
      "Нежная овсянка на молоке с ярким ягодным соусом. Согревает и даёт силы до обеда.",
    image: "./images/porridge.jpg",
    badge: "Полезно",
    fallback: "linear-gradient(135deg, #f3d5c0 0%, #c06d63 55%, #6d2f35 100%)",
    keywords: ["каша", "овсяная", "овсянка", "ягоды", "завтрак", "полезно"],
  },
  {
    id: "granola",
    name: "Ленивая овсянка с карамелью",
    volume: "220 г",
    price: 180,
    category: "porridge",
    description:
      "Овсянка в банке со сливочной карамелью и хрустящими орехами. Можно взять с собой.",
    image: "./images/granola.jpg",
    fallback: "linear-gradient(135deg, #e9c99f 0%, #b77a4b 55%, #5d3a23 100%)",
    keywords: ["каша", "овсянка", "ленивая", "карамель", "орехи", "завтрак"],
  },

  // ── ДЕСЕРТЫ ─────────────────────────────────────────────────
  {
    id: "syrniki",
    name: "Сырники со сметаной",
    volume: "180 г",
    price: 190,
    category: "dessert",
    description:
      "Нежные творожные сырники со сметаной и ягодным соусом. Как в детстве, только вкуснее.",
    image: "./images/syrniki.jpg",
    badge: "Хит",
    fallback: "linear-gradient(135deg, #f6e1b8 0%, #d49658 55%, #7b4c2c 100%)",
    keywords: ["десерт", "сырники", "творог", "сметана", "завтрак", "сладкое"],
  },
  {
    id: "croissant",
    name: "Круассан миндальный",
    volume: "90 г",
    price: 160,
    category: "dessert",
    description:
      "Слоёный круассан с миндальной начинкой и хрустящими лепестками миндаля.",
    image: "./images/croissant.jpg",
    fallback: "linear-gradient(135deg, #f5daa6 0%, #cd8e4e 55%, #7a4728 100%)",
    keywords: ["десерт", "круассан", "миндаль", "выпечка", "сладкое"],
  },
];

const MENU_CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "coffee", label: "Кофе" },
  { id: "tea", label: "Чаи" },
  { id: "breakfast", label: "Завтраки" },
  { id: "porridge", label: "Каши" },
  { id: "dessert", label: "Десерты" },
];

import {
  TURNSTILE_SITE_KEY,
  isTurnstileConfigured,
} from "../firebase-config.js";
import { createOrder } from "./order-service.js";

const CART_STORAGE_KEY = "atmosphere_coffee_cart_v1";
const MAX_QTY = 20;
const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const PAYMENT_LABELS = {
  card: "Картой на кассе",
  cash: "Наличными",
};
const TURNSTILE_DEFAULT_HINT = "Подтвердите, что вы не робот";
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const itemsById = new Map(MENU_ITEMS.map((item) => [item.id, item]));
const turnstileEnabled = isTurnstileConfigured(TURNSTILE_SITE_KEY);

/* ───────────────────────── DOM-элементы ──────────────────── */

const header = document.getElementById("siteHeader");
const tabsEl = document.getElementById("menuTabs");
const gridEl = document.getElementById("menuGrid");
const emptyEl = document.getElementById("menuEmpty");
const countEl = document.getElementById("menuCount");
const searchInput = document.getElementById("menuSearch");
const searchClear = document.getElementById("searchClear");
const resetFiltersBtn = document.getElementById("resetFilters");

const cartBar = document.getElementById("cartBar");
const cartBadge = document.getElementById("cartBadge");
const cartBarTitle = document.getElementById("cartBarTitle");
const cartBarHint = document.getElementById("cartBarHint");
const cartBarAction = document.getElementById("cartBarAction");
const cartBarActionLabel = cartBarAction.querySelector("span");

const modal = document.getElementById("cartModal");
const modalPanel = modal.querySelector(".modal__panel");
const modalClose = document.getElementById("modalClose");
const modalScroll = document.getElementById("modalScroll");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalTitle = document.getElementById("cartModalTitle");
const modalEmpty = document.getElementById("modalEmpty");
const modalMain = document.getElementById("modalMain");
const modalItems = document.getElementById("modalItems");
const modalTotal = document.getElementById("modalTotal");
const modalTotalCount = document.getElementById("modalTotalCount");
const emptyGoMenu = document.getElementById("emptyGoMenu");

const orderForm = document.getElementById("orderForm");
const nameInput = document.getElementById("customerName");
const nameError = document.getElementById("nameError");
const phoneInput = document.getElementById("customerPhone");
const phoneError = document.getElementById("phoneError");
const commentInput = document.getElementById("orderComment");
const readyHint = document.getElementById("readyHint");
const formAlert = document.getElementById("formAlert");
const submitBtn = document.getElementById("submitOrder");
const submitLabel = submitBtn.querySelector(".btn__label");
const orderSuccess = document.getElementById("orderSuccess");
const successClose = document.getElementById("successClose");

// Блок Turnstile создаётся в форме только при реальном site key.
let turnstileField = null;
let turnstileWidget = null;
let turnstileHint = null;

const toastRegion = document.getElementById("toastRegion");

/* ───────────────────────── Состояние ─────────────────────── */

const state = {
  category: "all",
  query: "",
  cart: loadCart(),
  modalOpen: false,
  view: "cart", // cart | empty | success
  submitting: false,
  lastFocused: null,
  turnstileWidgetId: null,
  turnstileToken: "",
  turnstileError: false,
};

let turnstileScriptPromise = null;
let turnstilePromise = null;
let bumpTimer = null;
let appStarted = false;

/* ───────────────────────── Утилиты ───────────────────────── */

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

function formatPrice(value) {
  return `${new Intl.NumberFormat("ru-RU").format(Number(value) || 0)} ₽`;
}

function plural(count, forms) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

function normalizeText(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();
}

function formatTime(date) {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatOrderNumber(id) {
  const clean = String(id || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return `#${clean.slice(-4) || "0000"}`;
}

function formatPhone(value) {
  let digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return "";
  // Если в поле уже стоял префикс «+7», а вставили номер с «8» или «+7»,
  // убираем задвоенную первую цифру, чтобы не потерять последние цифры.
  if (digits.length > 11 && digits.startsWith("78")) {
    digits = `7${digits.slice(2)}`;
  } else if (digits.length > 11 && digits.startsWith("77")) {
    digits = digits.slice(1);
  }
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  let result = "+7";
  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 5) result += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 8) result += `-${digits.slice(7, 9)}`;
  if (digits.length >= 10) result += `-${digits.slice(9, 11)}`;
  return result;
}

function phoneDigits(value) {
  return String(value ?? "").replace(/\D/g, "");
}

function isValidPhone(value) {
  const digits = phoneDigits(value);
  return digits.length === 11 && digits.startsWith("7");
}

function prefersReducedMotion() {
  return REDUCED_MOTION;
}

function scrollToMenu() {
  document.getElementById("menu")?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

/* ───────────────────────── Корзина ───────────────────────── */

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const clean = {};
    Object.entries(parsed).forEach(([id, qty]) => {
      const item = itemsById.get(id);
      const count = Math.floor(Number(qty));
      if (item && Number.isFinite(count) && count > 0) {
        clean[id] = Math.min(count, MAX_QTY);
      }
    });
    return clean;
  } catch (error) {
    console.warn("Не удалось прочитать корзину из localStorage:", error);
    return {};
  }
}

function saveCart() {
  try {
    if (Object.keys(state.cart).length === 0) {
      localStorage.removeItem(CART_STORAGE_KEY);
    } else {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    }
  } catch (error) {
    console.warn("Не удалось сохранить корзину:", error);
  }
}

/** Позиции корзины в порядке меню: [{ item, qty }] */
function getCartEntries() {
  return MENU_ITEMS.filter((item) => (state.cart[item.id] || 0) > 0).map((item) => ({
    item,
    qty: state.cart[item.id],
  }));
}

function getCartStats(entries = getCartEntries()) {
  return entries.reduce(
    (acc, { item, qty }) => {
      acc.total += item.price * qty;
      acc.totalItems += qty;
      return acc;
    },
    { total: 0, totalItems: 0 }
  );
}

function updateQty(id, delta, { bump = false } = {}) {
  const item = itemsById.get(id);
  if (!item) return;

  const current = state.cart[id] || 0;
  const next = Math.max(0, Math.min(MAX_QTY, current + delta));
  if (next === current) {
    if (delta > 0) {
      showToast(`Можно добавить не более ${MAX_QTY} порций одной позиции.`);
    }
    return;
  }

  if (next === 0) delete state.cart[id];
  else state.cart[id] = next;

  saveCart();
  syncCartUI({ bump: bump || delta > 0 });
}

function syncCartUI({ bump = false } = {}) {
  const entries = getCartEntries();
  const { total, totalItems } = getCartStats(entries);
  const isEmpty = totalItems === 0;
  const positionsWord = plural(totalItems, ["позиция", "позиции", "позиций"]);
  const title = `Корзина: ${totalItems} ${positionsWord} • ${formatPrice(total)}`;

  cartBarTitle.textContent = title;
  cartBadge.hidden = isEmpty;
  cartBadge.textContent = totalItems > 99 ? "99+" : String(totalItems);
  cartBar.classList.toggle("is-empty", isEmpty);
  cartBarHint.textContent = isEmpty
    ? "Выберите напиток в меню"
    : "Нажмите, чтобы оформить заказ";
  cartBarActionLabel.textContent = isEmpty ? "В меню" : "Оформить";
  cartBar.setAttribute(
    "aria-label",
    isEmpty ? `${title}. Перейти к меню` : `${title}. Открыть оформление заказа`
  );

  syncMenuQuantities();

  if (state.modalOpen && state.view !== "success") {
    renderModalCart();
  }

  if (bump) bumpCartBar();
}

function bumpCartBar() {
  cartBar.classList.remove("is-bump");
  // Перезапуск CSS-анимации
  void cartBar.offsetWidth;
  cartBar.classList.add("is-bump");
  window.clearTimeout(bumpTimer);
  bumpTimer = window.setTimeout(() => cartBar.classList.remove("is-bump"), 500);
}

/* ───────────────────────── Шаблоны ───────────────────────── */

function qtyControlHTML(item, qty, context = "menu") {
  const id = escapeHtml(item.id);
  const name = escapeHtml(item.name);
  const small = context === "modal" ? " qty--sm" : "";
  return `
    <div class="qty${small}" role="group" aria-label="Количество: ${name}">
      <button type="button" class="qty__btn" data-action="dec" data-id="${id}" aria-label="Уменьшить количество: ${name}">−</button>
      <span class="qty__value" aria-live="polite">${qty}</span>
      <button type="button" class="qty__btn" data-action="inc" data-id="${id}" aria-label="Увеличить количество: ${name}">+</button>
    </div>
  `;
}

function addButtonHTML(item) {
  const id = escapeHtml(item.id);
  const name = escapeHtml(item.name);
  return `<button type="button" class="add-btn" data-action="add" data-id="${id}" aria-label="Добавить в корзину: ${name}">+ В корзину</button>`;
}

function createMenuCardHTML(item) {
  const qty = state.cart[item.id] || 0;
  const name = escapeHtml(item.name);
  const badge = item.badge
    ? `<span class="menu-card__badge">${escapeHtml(item.badge)}</span>`
    : "";

  return `
    <article class="menu-card${qty > 0 ? " is-in-cart" : ""}" data-menu-item="${escapeHtml(item.id)}">
      <div class="menu-card__media img-wrap" data-img-wrap style="--fallback: ${escapeHtml(item.fallback)};">
        <img src="${escapeHtml(item.image)}" alt="${name} — фото из меню кофейни «Атмосфера кофе»" width="800" height="600" loading="lazy" decoding="async">
        ${badge}
      </div>
      <div class="menu-card__body">
        <div class="menu-card__head">
          <h3 class="menu-card__title">${name}</h3>
          <span class="menu-card__price">${formatPrice(item.price)}</span>
        </div>
        <p class="menu-card__desc">${escapeHtml(item.description)}</p>
        <div class="menu-card__footer">
          <span class="menu-card__volume">${escapeHtml(item.volume)}</span>
          <div class="menu-card__actions" data-menu-actions>
            ${qty > 0 ? qtyControlHTML(item, qty) : addButtonHTML(item)}
          </div>
        </div>
      </div>
    </article>
  `;
}

function orderItemHTML({ item, qty }) {
  return `
    <div class="order-item" data-cart-id="${escapeHtml(item.id)}">
      <div class="order-item__thumb img-wrap" data-img-wrap style="--fallback: ${escapeHtml(item.fallback)};">
        <img src="${escapeHtml(item.image)}" alt="" width="52" height="52" loading="lazy">
      </div>
      <div class="order-item__info">
        <span class="order-item__name">${escapeHtml(item.name)}</span>
        <span class="order-item__meta">${escapeHtml(item.volume)} · ${formatPrice(item.price)} / шт.</span>
      </div>
      <div class="order-item__side">
        <span class="order-item__price">${formatPrice(item.price * qty)}</span>
        ${qtyControlHTML(item, qty, "modal")}
      </div>
    </div>
  `;
}

/* ───────────────────────── Меню и фильтры ────────────────── */

function getCategoryCount(categoryId) {
  if (categoryId === "all") return MENU_ITEMS.length;
  return MENU_ITEMS.filter((item) => item.category === categoryId).length;
}

function renderTabs() {
  tabsEl.innerHTML = MENU_CATEGORIES.map((category) => {
    const active = category.id === state.category;
    return `
      <button type="button" class="tab" data-category="${escapeHtml(category.id)}" aria-pressed="${active}">
        ${escapeHtml(category.label)}
        <span class="tab__count">${getCategoryCount(category.id)}</span>
      </button>
    `;
  }).join("");
}

function updateTabsState() {
  tabsEl.querySelectorAll(".tab").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.category === state.category));
  });
}

function scrollTabIntoView(tab) {
  if (!tab) return;
  const tabsRect = tabsEl.getBoundingClientRect();
  const tabRect = tab.getBoundingClientRect();
  const target =
    tabsEl.scrollLeft +
    (tabRect.left - tabsRect.left) -
    (tabsEl.clientWidth - tabRect.width) / 2;
  tabsEl.scrollTo({
    left: Math.max(0, target),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

function getFilteredItems() {
  const tokens = normalizeText(state.query).split(" ").filter(Boolean);

  return MENU_ITEMS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (tokens.length === 0) return true;

    // Поиск идёт только по названию блюда или напитка.
    const haystack = normalizeText(item.name);
    return tokens.every((token) => haystack.includes(token));
  });
}

function renderMenu() {
  const items = getFilteredItems();
  const hasQuery = normalizeText(state.query).length > 0;
  const countWord = plural(items.length, ["позиция", "позиции", "позиций"]);

  updateTabsState();
  countEl.textContent =
    hasQuery || state.category !== "all"
      ? `Найдено: ${items.length} ${countWord}`
      : `В меню ${items.length} ${countWord}`;

  gridEl.hidden = items.length === 0;
  emptyEl.hidden = items.length > 0;

  if (items.length === 0) {
    gridEl.innerHTML = "";
    return;
  }

  gridEl.innerHTML = items.map(createMenuCardHTML).join("");
  checkBrokenImages(gridEl);
}

function syncMenuQuantities() {
  gridEl.querySelectorAll("[data-menu-item]").forEach((card) => {
    const id = card.dataset.menuItem;
    const item = itemsById.get(id);
    const actions = card.querySelector("[data-menu-actions]");
    if (!item || !actions) return;

    const qty = state.cart[id] || 0;
    card.classList.toggle("is-in-cart", qty > 0);
    actions.innerHTML = qty > 0 ? qtyControlHTML(item, qty) : addButtonHTML(item);
  });
}

function resetFilters() {
  state.category = "all";
  state.query = "";
  searchInput.value = "";
  searchClear.hidden = true;
  renderMenu();
  scrollTabIntoView(tabsEl.querySelector('[data-category="all"]'));
}

/* ───────────────────────── Модальное окно ────────────────── */

function setModalView(view) {
  state.view = view;
  modalEmpty.hidden = view !== "empty";
  modalMain.hidden = view !== "cart";
  orderSuccess.hidden = view !== "success";

  if (view === "success") {
    modalEyebrow.textContent = "Готово";
    modalTitle.textContent = "Заказ оформлен";
  } else if (view === "empty") {
    modalEyebrow.textContent = "Корзина";
    modalTitle.textContent = "Пока пусто";
  } else {
    modalEyebrow.textContent = "Оформление заказа";
    modalTitle.textContent = "Ваш заказ";
  }
  modalScroll.scrollTop = 0;
}

function renderModalCart() {
  const entries = getCartEntries();
  if (entries.length === 0) {
    setModalView("empty");
    return;
  }

  setModalView("cart");
  const { total, totalItems } = getCartStats(entries);
  modalItems.innerHTML = entries.map(orderItemHTML).join("");
  const positionsWord = plural(totalItems, ["позиция", "позиции", "позиций"]);
  modalTotalCount.textContent = `· ${totalItems} ${positionsWord}`;
  modalTotal.textContent = formatPrice(total);
  updateReadyPreview();
  checkBrokenImages(modalItems);
}

function updateReadyPreview() {
  const picked = orderForm.querySelector('input[name="pickup"]:checked');
  const minutes = Number(picked?.value) || 15;
  const readyAt = new Date(Date.now() + minutes * 60 * 1000);
  readyHint.textContent = `Приготовим к ${formatTime(readyAt)} — можно забирать сразу.`;
}

function openModal() {
  if (state.modalOpen) return;

  state.modalOpen = true;
  state.lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  renderModalCart();
  ensureTurnstile();

  window.requestAnimationFrame(() => {
    modalPanel.focus({ preventScroll: true });
  });
}

function closeModal() {
  if (!state.modalOpen || state.submitting) return;

  const wasSuccess = state.view === "success";
  modal.hidden = true;
  state.modalOpen = false;
  document.body.classList.remove("modal-open");

  if (wasSuccess) {
    orderForm.reset();
    clearFieldError("name");
    clearFieldError("phone");
    clearFormAlert();
    resetTurnstile();
    updateReadyPreview();
    setModalView("cart");
  }

  const focusTarget =
    state.lastFocused &&
    state.lastFocused !== document.body &&
    typeof state.lastFocused.focus === "function"
      ? state.lastFocused
      : cartBar;
  focusTarget.focus({ preventScroll: true });
  state.lastFocused = null;
}

function trapFocus(event) {
  if (event.key !== "Tab") return;
  const focusable = Array.from(
    modalPanel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null && !el.closest("[hidden]"));

  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && (active === first || active === modalPanel)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ───────────────────────── Форма и ошибки ────────────────── */

function clearFormAlert() {
  formAlert.hidden = true;
  formAlert.textContent = "";
}

function showFormAlert(message) {
  formAlert.textContent = message;
  formAlert.hidden = false;
}

function setFieldError(field, message) {
  if (field === "name") {
    nameError.textContent = message;
    nameError.hidden = false;
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.closest(".field")?.classList.add("is-invalid");
  } else if (field === "phone") {
    phoneError.textContent = message;
    phoneError.hidden = false;
    phoneInput.setAttribute("aria-invalid", "true");
    phoneInput.closest(".field")?.classList.add("is-invalid");
  }
}

function clearFieldError(field) {
  if (field === "name") {
    nameError.hidden = true;
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
    nameInput.closest(".field")?.classList.remove("is-invalid");
  } else if (field === "phone") {
    phoneError.hidden = true;
    phoneError.textContent = "";
    phoneInput.removeAttribute("aria-invalid");
    phoneInput.closest(".field")?.classList.remove("is-invalid");
  }
}

function validateForm() {
  let firstInvalid = null;

  const name = nameInput.value.trim().replace(/\s+/g, " ");
  if (name.length < 2) {
    setFieldError("name", "Пожалуйста, укажите имя — минимум 2 буквы.");
    firstInvalid = firstInvalid || nameInput;
  } else {
    clearFieldError("name");
  }

  if (!isValidPhone(phoneInput.value)) {
    setFieldError(
      "phone",
      "Укажите телефон полностью в формате +7 (999) 000-00-00."
    );
    firstInvalid = firstInvalid || phoneInput;
  } else {
    clearFieldError("phone");
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function setSubmitting(isSubmitting) {
  state.submitting = isSubmitting;
  submitBtn.classList.toggle("is-loading", isSubmitting);
  submitBtn.disabled = isSubmitting;
  submitLabel.textContent = isSubmitting ? "Оформляем заказ…" : "Оформить заказ";
  modalClose.disabled = isSubmitting;
}

/* ───────────────────────── Cloudflare Turnstile ──────────── */

/** Загружает скрипт проверки только при реальном site key. */
function loadTurnstileScript(timeout = 12000) {
  if (window.turnstile && typeof window.turnstile.render === "function") {
    return Promise.resolve(window.turnstile);
  }
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise((resolve, reject) => {
    const startedAt = Date.now();
    let settled = false;

    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      callback(value);
    };

    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.dataset.turnstileScript = "true";
    script.addEventListener(
      "error",
      () => finish(reject, new Error("Turnstile не загрузился")),
      { once: true }
    );
    document.head.append(script);

    const checkReady = () => {
      if (settled) return;
      if (window.turnstile && typeof window.turnstile.render === "function") {
        finish(resolve, window.turnstile);
        return;
      }
      if (Date.now() - startedAt > timeout) {
        finish(reject, new Error("Turnstile не загрузился"));
        return;
      }
      window.setTimeout(checkReady, 120);
    };
    checkReady();
  }).catch((error) => {
    turnstileScriptPromise = null;
    throw error;
  });

  return turnstileScriptPromise;
}

/** Создаёт блок проверки в форме, только если в проекте указан реальный ключ. */
function ensureTurnstileElements() {
  if (!orderForm) return false;
  if (turnstileField && turnstileWidget && turnstileHint) return true;

  let field = document.getElementById("turnstileField");
  let widget = document.getElementById("turnstileWidget");
  let hint = document.getElementById("turnstileHint");

  if (!field || !widget || !hint) {
    field = document.createElement("div");
    field.className = "turnstile-field";
    field.id = "turnstileField";

    widget = document.createElement("div");
    widget.className = "cf-turnstile";
    widget.id = "turnstileWidget";

    hint = document.createElement("p");
    hint.className = "field__hint";
    hint.id = "turnstileHint";
    hint.textContent = TURNSTILE_DEFAULT_HINT;

    field.append(widget, hint);
    const alertEl = document.getElementById("formAlert");
    if (alertEl && alertEl.parentNode === orderForm) {
      orderForm.insertBefore(field, alertEl);
    } else {
      orderForm.append(field);
    }
  }

  turnstileField = field;
  turnstileWidget = widget;
  turnstileHint = hint;
  return true;
}

function ensureTurnstile() {
  if (!turnstileEnabled) {
    if (turnstileField) turnstileField.hidden = true;
    return Promise.resolve(null);
  }

  if (!ensureTurnstileElements()) {
    state.turnstileError = true;
    return Promise.resolve(null);
  }

  turnstileField.hidden = false;
  if (state.turnstileWidgetId !== null && window.turnstile) {
    return Promise.resolve(state.turnstileWidgetId);
  }
  if (turnstilePromise) return turnstilePromise;

  turnstilePromise = (async () => {
    try {
      const turnstile = await loadTurnstileScript();
      if (state.turnstileWidgetId !== null && window.turnstile) {
        return state.turnstileWidgetId;
      }
      turnstileWidget.dataset.sitekey = TURNSTILE_SITE_KEY;
      const widgetId = turnstile.render(turnstileWidget, {
        sitekey: TURNSTILE_SITE_KEY,
        language: "ru",
        theme: "light",
        callback: (token) => {
          state.turnstileToken = token;
          state.turnstileError = false;
          turnstileHint.textContent = "Проверка пройдена";
          clearFormAlert();
        },
        "expired-callback": () => {
          state.turnstileToken = "";
          turnstileHint.textContent = "Проверка устарела — подтвердите ещё раз";
        },
        "timeout-callback": () => {
          state.turnstileToken = "";
          turnstileHint.textContent = "Время проверки истекло — подтвердите ещё раз";
        },
        "error-callback": () => {
          state.turnstileToken = "";
          state.turnstileError = true;
          turnstileHint.textContent = "Не удалось загрузить проверку. Попробуйте ещё раз";
        },
      });
      state.turnstileWidgetId = widgetId;
      turnstileHint.textContent = TURNSTILE_DEFAULT_HINT;
      return widgetId;
    } catch (error) {
      state.turnstileError = true;
      turnstileHint.textContent =
        "Сервис проверки недоступен. Проверьте соединение и обновите страницу";
      return null;
    } finally {
      turnstilePromise = null;
    }
  })();

  return turnstilePromise;
}

function resetTurnstile() {
  state.turnstileToken = "";
  state.turnstileError = false;
  if (state.turnstileWidgetId !== null && window.turnstile?.reset) {
    try {
      window.turnstile.reset(state.turnstileWidgetId);
    } catch (error) {
      console.warn("Не удалось сбросить Turnstile:", error);
    }
  }
  if (turnstileEnabled && turnstileHint) {
    turnstileHint.textContent = TURNSTILE_DEFAULT_HINT;
  }
}

/* ───────────────────────── Отправка заказа ───────────────── */

function buildSuccessData({ orderId, readyDate, paymentLabel, total }) {
  const time = formatTime(readyDate);
  return {
    number: formatOrderNumber(orderId),
    readyLabel: `к ${time}`,
    readyTime: time,
    paymentLabel,
    total,
  };
}

function showSuccessView(data) {
  setModalView("success");
  document.getElementById("successNumber").textContent = data.number;
  document.getElementById("successReady").textContent = data.readyLabel;
  document.getElementById("successPayment").textContent = data.paymentLabel;
  document.getElementById("successTotal").textContent = formatPrice(data.total);
  document.getElementById("successText").textContent =
    "Заказ принят! Мы начали готовить к вашему приходу";
  window.requestAnimationFrame(() => successClose.focus({ preventScroll: true }));
}

/**
 * Honeypot: если скрытое поле заполнено ботом, имитируем успешную
 * отправку. В Firebase и localStorage заказ НЕ записывается.
 */
function handleHoneypot() {
  const pickedPickup = Number(
    orderForm.querySelector('input[name="pickup"]:checked')?.value
  ) || 15;
  const pickedPayment =
    orderForm.querySelector('input[name="payment"]:checked')?.value === "cash"
      ? "cash"
      : "card";
  const { total } = getCartStats();
  const fakeId = `honeypot${Date.now()}`;

  state.cart = {};
  saveCart();
  syncCartUI();

  showSuccessView(
    buildSuccessData({
      orderId: fakeId,
      readyDate: new Date(Date.now() + pickedPickup * 60000),
      paymentLabel: PAYMENT_LABELS[pickedPayment],
      total,
    })
  );
}

function describeOrderError(error) {
  const code = String(error?.code || error?.message || "");
  if (code.includes("unavailable") || code.includes("network")) {
    return "Нет соединения с интернетом. Проверьте подключение и попробуйте ещё раз.";
  }
  if (
    code.includes("permission-denied") ||
    code.includes("failed-precondition") ||
    code.includes("invalid-argument")
  ) {
    return "Сервис заказов временно недоступен. Попробуйте чуть позже или позвоните нам: +7 (999) 441-07-48.";
  }
  return "Не удалось отправить заказ. Попробуйте ещё раз через минуту или позвоните нам: +7 (999) 441-07-48.";
}

async function handleSubmit(event) {
  event.preventDefault();
  if (state.submitting) return;
  clearFormAlert();

  // 1. Honeypot проверяем раньше всего: бот получает «успех» без записи.
  const honeypot = orderForm.elements.company_site;
  if (honeypot && String(honeypot.value || "").trim() !== "") {
    handleHoneypot();
    return;
  }

  // 2. Корзина и поля формы.
  const entries = getCartEntries();
  if (entries.length === 0) {
    renderModalCart();
    return;
  }
  if (!validateForm()) return;

  // 3. Cloudflare Turnstile (если вставлен реальный site key).
  let turnstileToken = null;
  if (turnstileEnabled) {
    const widgetId = await ensureTurnstile();
    if (widgetId === null) {
      showFormAlert(
        "Не удалось загрузить проверку безопасности. Проверьте соединение и попробуйте ещё раз."
      );
      return;
    }
    turnstileToken =
      window.turnstile?.getResponse?.(widgetId) || state.turnstileToken || "";
    if (!turnstileToken) {
      showFormAlert(
        "Подтвердите, что вы не робот, — поставьте галочку в блоке проверки."
      );
      turnstileField?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center",
      });
      return;
    }
  }

  // 4. Собираем заказ. Время готовности фиксируем в момент отправки.
  const now = new Date();
  const pickupMinutes =
    Number(orderForm.querySelector('input[name="pickup"]:checked')?.value) || 15;
  const paymentMethod =
    orderForm.querySelector('input[name="payment"]:checked')?.value === "cash"
      ? "cash"
      : "card";
  const readyDate = new Date(now.getTime() + pickupMinutes * 60 * 1000);
  const { total, totalItems } = getCartStats(entries);
  const customerName = nameInput.value.trim().replace(/\s+/g, " ");
  const phone = formatPhone(phoneInput.value);
  const digits = phoneDigits(phone);
  const paymentLabel = PAYMENT_LABELS[paymentMethod];

  const payload = {
    customerName,
    phone,
    phoneTel: `+${digits}`,
    items: entries.map(({ item, qty }) => ({
      id: item.id,
      name: item.name,
      volume: item.volume,
      price: item.price,
      qty,
    })),
    total,
    totalItems,
    pickupMinutes,
    readyAt: readyDate,
    readyAtLabel: formatTime(readyDate),
    paymentMethod,
    paymentLabel,
    comment: commentInput.value.trim(),
    source: "website",
  };
  if (turnstileToken) payload.turnstileToken = turnstileToken;

  setSubmitting(true);
  try {
    const result = await createOrder(payload);
    // Очищаем корзину и форму только после успешной записи.
    state.cart = {};
    saveCart();
    syncCartUI();

    orderForm.reset();
    clearFieldError("name");
    clearFieldError("phone");
    clearFormAlert();
    resetTurnstile();
    updateReadyPreview();

    showSuccessView(
      buildSuccessData({
        orderId: result.id,
        readyDate,
        paymentLabel,
        total,
      })
    );
  } catch (error) {
    console.error("Ошибка оформления заказа:", error);
    showFormAlert(describeOrderError(error));
    if (turnstileEnabled) resetTurnstile();
  } finally {
    setSubmitting(false);
  }
}

/* ───────────────────────── Уведомления и изображения ────── */

function showToast(message) {
  if (!toastRegion) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5m0-8.2v.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
    <span>${escapeHtml(message)}</span>
  `;
  toastRegion.append(toast);
  window.setTimeout(() => {
    toast.classList.add("is-hiding");
    window.setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function markFallback(img) {
  const wrapper = img.closest("[data-img-wrap]");
  if (!wrapper) return;
  wrapper.classList.add("is-fallback");
}

/** Проверяет картинки, которые не успели загрузиться до запуска модуля. */
function checkBrokenImages(root = document) {
  root.querySelectorAll("[data-img-wrap] img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) markFallback(img);
  });
}

function handleImageError(event) {
  const target = event.target;
  if (target instanceof HTMLImageElement && target.closest("[data-img-wrap]")) {
    markFallback(target);
  }
}

/* ───────────────────────── События ───────────────────────── */

function bindEvents() {
  // Шапка
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Меню: категории
  tabsEl.addEventListener("click", (event) => {
    const tab = event.target.closest(".tab");
    if (!tab) return;
    state.category = tab.dataset.category || "all";
    renderMenu();
    scrollTabIntoView(tab);
  });

  // Меню: поиск
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    searchClear.hidden = state.query.length === 0;
    renderMenu();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    state.query = "";
    searchClear.hidden = true;
    renderMenu();
    searchInput.focus();
  });

  resetFiltersBtn.addEventListener("click", resetFilters);

  // Меню: добавление и изменение количества
  gridEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const card = button.closest("[data-menu-item]");
    if (!card) return;

    const id = card.dataset.menuItem;
    const action = button.dataset.action;
    const delta = action === "add" || action === "inc" ? 1 : -1;
    updateQty(id, delta, { bump: delta > 0 });

    const qty = state.cart[id] || 0;
    const nextAction = delta > 0 ? "inc" : qty > 0 ? "dec" : "add";
    card.querySelector(`[data-action="${nextAction}"]`)?.focus({ preventScroll: true });
  });

  // Плавающая корзина
  cartBar.addEventListener("click", () => {
    if (getCartEntries().length === 0) scrollToMenu();
    else openModal();
  });

  // Модальное окно: закрытие
  modalClose.addEventListener("click", closeModal);
  modal.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
  successClose.addEventListener("click", closeModal);
  emptyGoMenu.addEventListener("click", () => {
    closeModal();
    window.setTimeout(scrollToMenu, 60);
  });

  modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !state.submitting) {
      event.preventDefault();
      closeModal();
      return;
    }
    trapFocus(event);
  });

  // Модальное окно: количество в составе заказа
  modalItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = button.dataset.id;
    const action = button.dataset.action;
    const delta = action === "inc" ? 1 : -1;
    const wrap = button.closest(".order-item");

    // Запоминаем позицию курсора/фокуса внутри списка до перерисовки.
    const allButtons = Array.from(modalItems.querySelectorAll('[data-action="dec"]'));
    const index = wrap ? allButtons.indexOf(wrap.querySelector('[data-action="dec"]')) : -1;

    updateQty(id, delta, { bump: delta > 0 });

    if (state.view === "empty") {
      emptyGoMenu.focus({ preventScroll: true });
      return;
    }

    const nextButton =
      modalItems.querySelector(`[data-id="${id}"][data-action="${action}"]`) ||
      modalItems.querySelectorAll('[data-action="dec"]')[Math.max(0, Math.min(index, modalItems.querySelectorAll('[data-action="dec"]').length - 1))];
    nextButton?.focus({ preventScroll: true });
  });

  // Поля формы
  nameInput.addEventListener("input", () => clearFieldError("name"));
  phoneInput.addEventListener("focus", () => {
    if (!phoneInput.value) phoneInput.value = "+7";
  });
  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
    clearFieldError("phone");
  });
  phoneInput.addEventListener("paste", (event) => {
    const text = event.clipboardData?.getData("text") || "";
    if (!text) return;
    event.preventDefault();
    phoneInput.value = formatPhone(text);
    clearFieldError("phone");
  });
  phoneInput.addEventListener("blur", () => {
    if (phoneDigits(phoneInput.value).length <= 1) phoneInput.value = "";
  });

  orderForm.addEventListener("change", (event) => {
    if (event.target.name === "pickup") updateReadyPreview();
  });
  orderForm.addEventListener("submit", handleSubmit);

  // Ошибки загрузки изображений (фаза перехвата ловит error от <img>)
  document.addEventListener("error", handleImageError, true);
}

/* ───────────────────────── Запуск ───────────────────────── */

function applyStartupState() {
  // Холодный старт всегда открывает полное меню: категория «Все», пустой поиск.
  state.category = "all";
  state.query = "";
  if (searchInput) searchInput.value = "";
  if (searchClear) searchClear.hidden = true;

  // Без реального ключа блок Turnstile в разметке отсутствует и не создаётся.
  if (turnstileEnabled && ensureTurnstileElements()) {
    turnstileField.hidden = false;
    turnstileWidget.dataset.sitekey = TURNSTILE_SITE_KEY;
  }
}

function startApp() {
  if (appStarted) return;
  appStarted = true;

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyStartupState();

  // Меню рисуем синхронно: без ожидания шрифтов, картинок и внешних скриптов.
  renderTabs();
  renderMenu();
  syncCartUI();
  updateReadyPreview();
  bindEvents();
  checkBrokenImages(document);
}

function init() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startApp, { once: true });
  } else {
    startApp();
  }
}

init();
