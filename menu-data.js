/**
 * МЕНЮ КОФЕЙНИ «АТМОСФЕРА КОФЕ»
 * ------------------------------------------------------------
 * Чтобы добавить или изменить позицию, отредактируйте массив
 * MENU_ITEMS ниже. Карточки, фильтры и корзина обновятся сами.
 *
 * Поля позиции:
 *  id          — уникальный код (латиница, без пробелов)
 *  name        — название в меню
 *  volume      — объём или вес порции («0,3 л», «180 г»)
 *  price       — цена в рублях (целое число)
 *  category    — coffee | tea | breakfast | porridge | dessert
 *  description — короткое описание
 *  image       — локальный путь к фото в папке ./images/
 *  fallback    — CSS-градиент, если фото не загрузилось
 *  badge       — необязательная плашка на фото
 *  keywords    — необязательные ключевые слова (для будущих подсказок;
 *                поиск на сайте идёт по полю name)
 */

export const MENU_CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "coffee", label: "Кофе" },
  { id: "tea", label: "Чаи" },
  { id: "breakfast", label: "Завтраки" },
  { id: "porridge", label: "Каши" },
  { id: "dessert", label: "Десерты" },
];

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

export default MENU_ITEMS;
