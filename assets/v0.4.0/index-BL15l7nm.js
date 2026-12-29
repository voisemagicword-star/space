// src/preload.js
(function () {
  const n = document.createElement("link").relList;
  if (n && n.supports && n.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) s(a);
  new MutationObserver((a) => {
    for (const r of a)
      if (r.type === "childList")
        for (const i of r.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && s(i);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function o(a) {
    const r = {};
    return (
      a.integrity && (r.integrity = a.integrity),
      a.referrerPolicy && (r.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (r.credentials = "include")
        : a.crossOrigin === "anonymous"
          ? (r.credentials = "omit")
          : (r.credentials = "same-origin"),
      r
    );
  }
  function s(a) {
    if (a.ep) return;
    a.ep = !0;
    const r = o(a);
    fetch(a.href, r);
  }
})();

// src/balance.js
const firstLocationItems = [
    {
      ru: "Болт",
      en: "Bolt",
    },
    {
      ru: "Шестерёнка",
      en: "Gear",
    },
    {
      ru: "Микросхема",
      en: "Microchip",
    },
    {
      ru: "Батарейка",
      en: "Battery",
    },
    {
      ru: "Сломанный дрон",
      en: "Broken drone",
    },
    {
      ru: "Солнечная панель",
      en: "Solar panel",
    },
    {
      ru: "Ракета",
      en: "Rocket",
    },
    {
      ru: "Спутник",
      en: "Satellite",
    },
    {
      ru: "Робот-помощник",
      en: "Helper robot",
    },
    {
      ru: "Энергокристалл",
      en: "Energy crystal",
    },
    {
      ru: "Ядро реактора",
      en: "Reactor core",
    },
    {
      ru: "Мини-станция",
      en: "Mini station",
    },
  ],
  locations = [
    {
      ru: "Орбитальная свалка",
      en: "Orbital junkyard",
      dir: "sprites",
      items: firstLocationItems,
      unlockLaunches: 0,
      enabled: !0,
    },
    {
      ru: "Пояс астероидов",
      en: "Asteroid belt",
      dir: "sprites/loc2",
      items: [
        {
          ru: "Камешек",
          en: "Pebble",
        },
        {
          ru: "Железная руда",
          en: "Iron ore",
        },
        {
          ru: "Медный самородок",
          en: "Copper nugget",
        },
        {
          ru: "Ледяной блок",
          en: "Ice block",
        },
        {
          ru: "Метеорит",
          en: "Meteorite",
        },
        {
          ru: "Буровая головка",
          en: "Drill head",
        },
        {
          ru: "Вагонетка с рудой",
          en: "Ore cart",
        },
        {
          ru: "Дрон-шахтёр",
          en: "Mining drone",
        },
        {
          ru: "Робот-шахтёр",
          en: "Mining robot",
        },
        {
          ru: "Золотой астероид",
          en: "Gold asteroid",
        },
        {
          ru: "Плавильная печь",
          en: "Furnace",
        },
        {
          ru: "База шахтёров",
          en: "Mining base",
        },
      ],
      unlockLaunches: 3,
      enabled: !0,
    },
    {
      ru: "Обломки Луны",
      en: "Moon debris",
      dir: "sprites/loc3",
      items: [
        {
          ru: "Мешочек лунной пыли",
          en: "Moon dust",
        },
        {
          ru: "Лунный камень",
          en: "Moon rock",
        },
        {
          ru: "Старая антенна",
          en: "Old antenna",
        },
        {
          ru: "Шлем астронавта",
          en: "Astronaut helmet",
        },
        {
          ru: "Колесо вездехода",
          en: "Rover wheel",
        },
        {
          ru: "Солнечный парус",
          en: "Solar sail",
        },
        {
          ru: "Лунный вездеход",
          en: "Lunar rover",
        },
        {
          ru: "Лунный модуль",
          en: "Lunar lander",
        },
        {
          ru: "Робот-астронавт",
          en: "Astronaut robot",
        },
        {
          ru: "Лунный кристалл",
          en: "Moon crystal",
        },
        {
          ru: "Оранжерея",
          en: "Greenhouse",
        },
        {
          ru: "Лунная база",
          en: "Moon base",
        },
      ],
      unlockLaunches: 6,
      enabled: !0,
    },
  ];
let locationNumber = 1;
const selectLocation = (e) => {
    locationNumber = Math.min(Math.max(1, e), locations.length);
  },
  currentLocation = () => locations[locationNumber - 1],
  locationScale = (e) => Math.pow(1e3, e - 1),
  currentScale = () => locationScale(locationNumber),
  MAX_LEVEL = 12,
  itemSprite = (e) =>
    `${currentLocation().dir}/item_${String(e).padStart(2, "0")}.png`,
  isHolidaySeason = (e = new Date()) =>
    (e.getMonth() === 11 && e.getDate() >= 20) ||
    (e.getMonth() === 0 && e.getDate() <= 10),
  backgrounds = [
    "sprites/bg.png",
    "sprites/bg_b.jpg",
    "sprites/bg_c.jpg",
    "sprites/bg_d.jpg",
    "sprites/bg_e.jpg",
    "sprites/bg_f.jpg",
  ],
  backgroundPath = (e = 0) =>
    isHolidaySeason()
      ? "sprites/bg_ny.jpg"
      : locationNumber === 1
        ? backgrounds[e % backgrounds.length]
        : `${currentLocation().dir}/bg.png`,
  COLUMNS = 5,
  ROWS = 6,
  itemIncome = (e) => Math.pow(2.5, e - 1) * currentScale(),
  vr = (e) => Math.ceil(itemIncome(e) * 8),
  spawnPrice = (e, n) =>
    Math.ceil(10 * Math.pow(3, e - 1) * Math.pow(1.05, n) * currentScale()),
  In = (e) => Math.ceil(2e3 * Math.pow(15, e - 1) * currentScale()),
  tt = () => 5,
  _r = 5,
  $r = 4 * 3600,
  Sr = 180,
  xr = 30,
  De = 99,
  VERSION = "0.4.0",
  shopUpgrades = [
    {
      key: "magnet",
      price: 1,
      ru: "Сильный магнит: новый круг с магнитом ур.2",
      en: "Strong magnet: start each round with magnet lv.2",
    },
    {
      key: "offline",
      price: 2,
      ru: "Длинная смена: офлайн-доход 4 ч вместо 2",
      en: "Long shift: offline income for 4 h instead of 2",
    },
    {
      key: "automerge",
      price: 3,
      ru: "Автослияние: раз в 30 с сама сливается пара",
      en: "Auto-merge: a pair merges itself every 30 s",
    },
  ],
  mo = [
    {
      c: 300,
    },
    {
      c: 600,
    },
    {
      b: 10,
    },
    {
      c: 1200,
    },
    {
      b: 20,
    },
    {
      c: 2400,
    },
    {
      s: 1,
    },
  ],
  Cr = 2 * 3600,
  Tr = 0.5,
  Ar = 300,
  Br = 180,
  STAR_BONUS = 0.25,
  Pr = 1800;

// src/translations.js
let language = "ru";
const setLanguage = (e) => {
    language =
      e === "ru" || e === "be" || e === "kk" || e === "uk" || e === "uz"
        ? "ru"
        : "en";
  },
  getLanguage = () => language,
  itemName = (e) => currentLocation().items[e - 1][language],
  translations = {
    spawn: {
      ru: `Притянуть
🪙 {0}`,
      en: `Pull junk
🪙 {0}`,
    },
    scanner: {
      ru: `Магнит ур.{1}
🪙 {0}`,
      en: `Magnet lv.{1}
🪙 {0}`,
    },
    scannerMax: {
      ru: `Магнит
макс.`,
      en: `Magnet
max`,
    },
    boost: {
      ru: `x2 доход
5 мин`,
      en: `x2 income
5 min`,
    },
    boostOn: {
      ru: "x2 ещё {0}",
      en: "x2 for {0}",
    },
    perSec: {
      ru: "{0}/с",
      en: "{0}/s",
    },
    hold_full: {
      ru: "Трюм полон (🪙 {0})! Пока он полон, доход капает в копилку 🐷, но только половина. Потрать монеты: притяни мусор, улучши магнит, купи детали для корабля или бустеры в «Чистке шлюза».",
      en: "The hold is full (🪙 {0})! While it is full, income drips into the piggy bank 🐷, but only half of it. Spend coins: pull junk, upgrade the magnet, buy ship parts or boosters in «Airlock cleanup».",
    },
    offline: {
      ru: "Пока тебя не было, свалка принесла 🪙 {0}",
      en: "While you were away, the junkyard earned 🪙 {0}",
    },
    take: {
      ru: "Забрать",
      en: "Collect",
    },
    takeX2: {
      ru: "▶ Забрать x2",
      en: "▶ Collect x2",
    },
    newItem: {
      ru: "Новая находка: {0}!",
      en: "New find: {0}!",
    },
    ok: {
      ru: "Отлично",
      en: "Great",
    },
    goal: {
      ru: "Цель: собрать «{0}». Иконка слева — следующая находка",
      en: "Goal: build a {0}. Icon on the left is your next find",
    },
    goalDone: {
      ru: "Все находки собраны!",
      en: "All finds collected!",
    },
    collection: {
      ru: "Коллекция",
      en: "Collection",
    },
    collTitle: {
      ru: "Коллекция находок: {0} из {1}. Сливай предметы, чтобы открыть новые.",
      en: "Collection: {0} of {1}. Merge items to discover new ones.",
    },
    hint: {
      ru: "👆 Перетащи два одинаковых предмета друг на друга",
      en: "👆 Drag two identical items onto each other",
    },
    hint2: {
      ru: "Сливай дальше: каждый новый предмет приносит больше монет",
      en: "Keep merging: every new item earns more coins",
    },
    win: {
      ru: "Победа! Ты собрал «{0}» из космического мусора! Награда: 🪙 {1}",
      en: "Victory! You built a {0} from space junk! Reward: 🪙 {1}",
    },
    winX2: {
      ru: "▶ Награда x2",
      en: "▶ Reward x2",
    },
    close: {
      ru: "Закрыть",
      en: "Close",
    },
    prestigeHint: {
      ru: "🚀 Нажми на полосу цели и запусти станцию за звезду",
      en: "🚀 Tap the goal bar to launch the station for a star",
    },
    prestige: {
      ru: "Продать станцию? Получишь ⭐ {0}. Каждая звезда навсегда даёт +50% дохода. Свалка начнётся заново, но расти будет быстрее.",
      en: "Sell the station? You get ⭐ {0}. Each star gives +50% income forever. The junkyard starts over but grows faster.",
    },
    sell: {
      ru: "Продать",
      en: "Sell",
    },
    later: {
      ru: "Позже",
      en: "Later",
    },
    prestigeDone: {
      ru: "Новый круг! Звёзд: ⭐ {0}, доход x{1}",
      en: "New round! Stars: ⭐ {0}, income x{1}",
    },
    welcome: {
      ru: "Привет! Это космическая свалка. Сливай одинаковые предметы, собирай находки и построй мини-станцию. Голос можно выключить здесь или в настройках ⚙.",
      en: "Hi! This is the space junkyard. Merge identical items, collect finds and build a mini station. You can turn the voice off here or in settings ⚙.",
    },
    play: {
      ru: "Играть",
      en: "Play",
    },
    voice: {
      ru: "Голос",
      en: "Voice",
    },
    music: {
      ru: "Музыка",
      en: "Music",
    },
    sounds: {
      ru: "Звуки",
      en: "Sounds",
    },
    settings: {
      ru: "Настройки",
      en: "Settings",
    },
    launchQ: {
      ru: "Запустить станцию? Получишь ⭐ {0} (по звезде за каждую станцию на поле). Каждая полученная звезда навсегда даёт +25% дохода, а ещё звёзды можно потратить в магазине. Свалка начнётся заново, коллекция останется.",
      en: "Launch the station? You get ⭐ {0} (one per station on the field). Each star earned gives +25% income forever, and you can spend stars in the shop. The junkyard starts over, your collection stays.",
    },
    launch: {
      ru: "🚀 Запустить",
      en: "🚀 Launch",
    },
    skip: {
      ru: "Пропустить",
      en: "Skip",
    },
    shopTitle: {
      ru: "Магазин звёзд. У тебя ⭐ {0}",
      en: "Star shop. You have ⭐ {0}",
    },
    bought: {
      ru: "✓ куплено",
      en: "✓ owned",
    },
    dailyTitle: {
      ru: "Подарок дня {0} из 7! Заходи каждый день, на 7-й день — звезда.",
      en: "Daily gift, day {0} of 7! Come back every day, day 7 gives a star.",
    },
    dailyCoins: {
      ru: "🪙 {0}",
      en: "🪙 {0}",
    },
    dailyBoost: {
      ru: "x2 на {0} мин",
      en: "x2 for {0} min",
    },
    dailyStar: {
      ru: "⭐ {0}",
      en: "⭐ {0}",
    },
    parcelTitle: {
      ru: "Космическая посылка! Внутри: {0}",
      en: "Space parcel! Inside: {0}",
    },
    open: {
      ru: "Открыть",
      en: "Open",
    },
    sur_coins: {
      ru: "Монетный дождь!",
      en: "Coin shower!",
    },
    sur_storm: {
      ru: "Магнитная буря! Одинаковые предметы слетятся и сольются сами.",
      en: "Magnetic storm! Identical items will fly together and merge.",
    },
    sur_match: {
      ru: "Болтик просит почистить шлюз! Три в ряд, 60 секунд.",
      en: "Bolty needs the airlock cleaned! Match-3, 60 seconds.",
    },
    sur_party: {
      ru: "Праздник в небе! Салют и монеты.",
      en: "Sky party! Fireworks and coins.",
    },
    more: {
      ru: "Больше",
      en: "More",
    },
    reset: {
      ru: "Начать заново",
      en: "Start over",
    },
    resetQ: {
      ru: "Начать заново? Игра вернётся к самому началу.",
      en: "Start over? The game will go back to the very beginning.",
    },
    resetFinal: {
      ru: "Последнее предупреждение! Всё будет стёрто: монеты, звёзды, коллекция и подарки. Вернуть это будет нельзя.",
      en: "Final warning! Everything will be erased: coins, stars, collection and gifts. This cannot be undone.",
    },
    cancel: {
      ru: "Отмена",
      en: "Cancel",
    },
    trash_intro: {
      ru: "Это корзина. Если предмет лишний, перетащи его сюда. Получишь монетки, и на поле освободится место.",
      en: "This is the trash can. Drag an extra item here to get coins and free up space.",
    },
    trash_full: {
      ru: "Поле заполнено! Соедини одинаковые предметы или отправь лишний в корзину.",
      en: "The field is full! Merge identical items or send an extra one to the trash.",
    },
    pull_intro: {
      ru: "Нажми «Притянуть» — магнит притянет на поле новый предмет за монеты.",
      en: "Tap “Pull junk” — the magnet pulls a new item onto the field for coins.",
    },
    magnet_why: {
      ru: "Магнит притягивает мусор. Чем выше его уровень, тем лучше предметы: сначала болты, потом шестерёнки, микросхемы и дальше. Лучшие предметы приносят больше монет.",
      en: "The magnet pulls in junk. The higher its level, the better the items: bolts first, then gears, microchips and more. Better items earn more coins.",
    },
    magnet_next: {
      ru: "Ур.{0}: будет притягивать «{1}»",
      en: "Lv.{0}: will pull in “{1}”",
    },
    magnet_how: {
      ru: "Копи монеты и нажимай на кнопку магнита, чтобы улучшить его. Каждое улучшение дороже, но оно того стоит!",
      en: "Save coins and tap the magnet button to upgrade it. Each upgrade costs more, but it is worth it!",
    },
    magnet_upgraded: {
      ru: "Магнит улучшен до ур.{0}! Теперь он притягивает «{1}».",
      en: "Magnet upgraded to lv.{0}! Now it pulls in “{1}”.",
    },
    next: {
      ru: "Дальше",
      en: "Next",
    },
    eraseAll: {
      ru: "Стереть всё",
      en: "Erase everything",
    },
    openBetter: {
      ru: "▶ Открыть лучше",
      en: "▶ Open better",
    },
    parcelItem: {
      ru: "предмет",
      en: "an item",
    },
    parcelCoins: {
      ru: "монеты",
      en: "coins",
    },
    on: {
      ru: "вкл",
      en: "on",
    },
    off: {
      ru: "выкл",
      en: "off",
    },
  },
  translate = (e, ...n) =>
    translations[e][language].replace(/\{(\d)\}/g, (o, s) => String(n[+s]));
function D(e) {
  if (e < 1e3) return String(Math.floor(e));
  const n = ["K", "M", "B", "T", "aa", "ab", "ac", "ad"];
  let o = -1;
  for (; e >= 1e3 && o < n.length - 1;) ((e /= 1e3), o++);
  return (e < 100 ? e.toFixed(1) : Math.floor(e)) + n[o];
}

// src/quests-ship.js
const questDefinitions = [
    {
      kind: "merge",
      n: 15,
      ru: "Слей предметы {0} раз",
      en: "Merge items {0} times",
    },
    {
      kind: "pull",
      n: 8,
      ru: "Притяни мусор {0} раз",
      en: "Pull junk {0} times",
    },
    {
      kind: "sell",
      n: 3,
      ru: "Выбрось в бак {0} предмета",
      en: "Drop {0} items in the bin",
    },
    {
      kind: "parcel",
      n: 1,
      ru: "Открой космическую посылку",
      en: "Open a space parcel",
    },
    {
      kind: "ad",
      n: 1,
      ru: "Посмотри ролик ради награды",
      en: "Watch a reward video",
    },
    {
      kind: "order",
      n: 3,
      ru: "Выполни {0} заказа Болтика",
      en: "Complete {0} of Bolty's orders",
    },
    {
      kind: "rock",
      n: 1,
      ru: "Разбей метеорит",
      en: "Smash a meteorite",
    },
    {
      kind: "chest",
      n: 1,
      ru: "Открой сундук",
      en: "Open a chest",
    },
    {
      kind: "match",
      n: 1,
      ru: "Сыграй в «Чистку шлюза»",
      en: "Play «Airlock cleanup»",
    },
    {
      kind: "cargo",
      n: 1,
      ru: "Отправь корабль в рейс",
      en: "Send the ship on a cargo run",
    },
    {
      kind: "find",
      n: 1,
      ru: "Открой новую находку",
      en: "Discover a new find",
    },
  ],
  Ir = 3,
  QUEST_PARTS = 1,
  BONUS_PARTS = 2,
  BONUS_MINUTES = 10,
  SHIP_BONUS = 0.08,
  shipCosts = [3, 5, 8, 12, 18, 25],
  an = shipCosts.length,
  shipStages = [
    {
      ru: "Каркас",
      en: "Frame",
    },
    {
      ru: "Двигатель",
      en: "Engine",
    },
    {
      ru: "Кабина",
      en: "Cabin",
    },
    {
      ru: "Крылья",
      en: "Wings",
    },
    {
      ru: "Щит",
      en: "Shield",
    },
    {
      ru: "Звёздный привод",
      en: "Star drive",
    },
  ],
  Pt = (e = new Date()) =>
    `${e.getFullYear()}-${e.getMonth() + 1}-${e.getDate()}`,
  Dr = (e) => {
    let n = 0;
    for (const o of e) n = (n * 31 + o.charCodeAt(0)) >>> 0;
    return n;
  },
  qr = (e) => {
    const n = questDefinitions[state.quests.ids[e]];
    return n[getLanguage()].replace("{0}", String(n.n));
  },
  go = (e) => questDefinitions[state.quests.ids[e]].n;
function Nt() {
  const e = Pt();
  if (state.quests.day === e) return;
  let n = Dr(e);
  const o = [n % 2];
  for (; o.length < Ir;) {
    n = (Math.imul(n, 1103515245) + 12345) >>> 0;
    const s = 2 + ((n >>> 8) % (questDefinitions.length - 2));
    o.includes(s) || o.push(s);
  }
  state.quests = {
    day: e,
    ids: o,
    prog: o.map(() => 0),
    claimed: o.map(() => !1),
    bonus: !1,
  };
}
function z(e, n = 1) {
  (Nt(),
    state.quests.ids.forEach((o, s) => {
      questDefinitions[o].kind === e &&
        (state.quests.prog[s] = Math.min(
          questDefinitions[o].n,
          state.quests.prog[s] + n,
        ));
    }));
}
const Dn = (e) =>
    state.quests.prog[e] >= questDefinitions[state.quests.ids[e]].n,
  cn = () =>
    state.quests.ids.some((e, n) => Dn(n) && !state.quests.claimed[n]) ||
    (!state.quests.bonus && state.quests.claimed.every(Boolean));
function Hr(e) {
  return !Dn(e) || state.quests.claimed[e]
    ? !1
    : ((state.quests.claimed[e] = !0), (state.parts += QUEST_PARTS), !0);
}
function Gr() {
  return state.quests.bonus || !state.quests.claimed.every(Boolean)
    ? !1
    : ((state.quests.bonus = !0),
      (state.parts += BONUS_PARTS),
      (state.boostUntil =
        Math.max(Date.now(), state.boostUntil) + BONUS_MINUTES * 6e4),
      !0);
}
const nextShipCost = () => shipCosts[state.ship] ?? 0;
function jr() {
  return state.ship >= an || state.parts < nextShipCost()
    ? !1
    : ((state.parts -= nextShipCost()), state.ship++, !0);
}

// src/adapter-utils.js
const Fr = "modulepreload",
  Wr = function (e, n) {
    return new URL(e, n).href;
  },
  yo = {},
  preload = function (n, o, s) {
    let a = Promise.resolve();
    if (o && o.length > 0) {
      let i = function (c) {
        return Promise.all(
          c.map((h) =>
            Promise.resolve(h).then(
              (k) => ({
                status: "fulfilled",
                value: k,
              }),
              (k) => ({
                status: "rejected",
                reason: k,
              }),
            ),
          ),
        );
      };
      const f = document.getElementsByTagName("link"),
        u = document.querySelector("meta[property=csp-nonce]"),
        b =
          (u == null ? void 0 : u.nonce) ||
          (u == null ? void 0 : u.getAttribute("nonce"));
      a = i(
        o.map((c) => {
          if (((c = Wr(c, s)), c in yo)) return;
          yo[c] = !0;
          const h = c.endsWith(".css"),
            k = h ? '[rel="stylesheet"]' : "";
          if (!!s)
            for (let G = f.length - 1; G >= 0; G--) {
              const q = f[G];
              if (q.href === c && (!h || q.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${c}"]${k}`)) return;
          const R = document.createElement("link");
          if (
            ((R.rel = h ? "stylesheet" : Fr),
            h || (R.as = "script"),
            (R.crossOrigin = ""),
            (R.href = c),
            b && R.setAttribute("nonce", b),
            document.head.appendChild(R),
            h)
          )
            return new Promise((G, q) => {
              (R.addEventListener("load", G),
                R.addEventListener("error", () =>
                  q(new Error(`Unable to preload CSS for ${c}`)),
                ));
            });
        }),
      );
    }
    function r(i) {
      const f = new Event("vite:preloadError", {
        cancelable: !0,
      });
      if (((f.payload = i), window.dispatchEvent(f), !f.defaultPrevented))
        throw i;
    }
    return a.then((i) => {
      for (const f of i || []) f.status === "rejected" && r(f.reason);
      return n().catch(r);
    });
  },
  offlineAdapter = (e = "none") => ({
    id: e,
    hasAds: !1,
    hasCloud: !1,
    init: async () => null,
    ready() {},
    gameplayStart() {},
    gameplayStop() {},
    interstitial: async () => {},
    rewarded: async () => !0,
    load: async () => null,
    save: async () => {},
    hasNoAds: async () => !1,
    canBuyNoAds: async () => !1,
    buyNoAds: async () => !1,
  });

// platform/vk/loader.js
async function loadAdapter() {
  return (
    await preload(
      async () => {
        const { vkAdapter: e } = await import("./vk-BrLYjCtO.js").then(
          (n) => n.v,
        );
        return { vkAdapter: e };
      },
      [],
      import.meta.url,
    )
  ).vkAdapter();
}
// src/platform.js
const bo = new Set();
function trackEvent(e, n = {}, o = !1) {
  if (o) {
    if (bo.has(e)) return;
    bo.add(e);
  }
  location.search.includes("debug_events") && console.log("[event]", e, n);
}
let platform = offlineAdapter(),
  nt = () => {};
const Yr = (e) => {
  nt = e;
};
async function initPlatform() {
  try {
    platform = await loadAdapter();
    const e = await platform.init();
    if (e) return e;
  } catch (e) {
    (console.warn("platform init failed", e), (platform = offlineAdapter()));
  }
  return (navigator.language || "ru").slice(0, 2);
}
const Xr = () => {
    try {
      platform.ready();
    } catch {}
  },
  qn = () => {
    try {
      platform.gameplayStart();
    } catch {}
  },
  es = () => {
    try {
      platform.gameplayStop();
    } catch {}
  };
let Hn = !1;
const ln = (e) => {
    Hn = e;
  },
  Qr = "no_ads";
async function Jr() {
  try {
    return await platform.hasNoAds();
  } catch {
    return !1;
  }
}
async function zr() {
  try {
    return await platform.canBuyNoAds();
  } catch {
    return !1;
  }
}
async function Zr() {
  try {
    return await platform.buyNoAds(Qr);
  } catch {
    return !1;
  }
}
async function ea() {
  var e;
  try {
    return (
      !!platform.shortcut &&
      !!(await ((e = platform.canShortcut) == null ? void 0 : e.call(platform)))
    );
  } catch {
    return !1;
  }
}
async function ta() {
  var e;
  try {
    return !!(await ((e = platform.shortcut) == null
      ? void 0
      : e.call(platform)));
  } catch {
    return !1;
  }
}
const ts = () => !!platform.rewardShortcut;
async function na(e) {
  var n;
  try {
    await ((n = platform.setScore) == null ? void 0 : n.call(platform, e));
  } catch {}
}
async function oa() {
  var e;
  try {
    return (
      (await ((e = platform.topScores) == null ? void 0 : e.call(platform))) ??
      null
    );
  } catch {
    return null;
  }
}
const sa = () => !!platform.showBoard;
async function ra(e) {
  var n;
  try {
    await ((n = platform.showBoard) == null ? void 0 : n.call(platform, e));
  } catch {}
}
async function aa() {
  if (!(!platform.hasAds || Hn)) {
    (flushCloud(), nt(!0), trackEvent("ad_interstitial"));
    try {
      await platform.interstitial();
    } catch {
    } finally {
      nt(!1);
    }
  }
}
let ns = () => {};
const ia = (e) => {
  ns = e;
};
async function We() {
  const e = await ca();
  return (trackEvent(e ? "ad_rewarded" : "ad_rewarded_fail"), e && ns(), e);
}
async function ca() {
  if (!platform.hasAds || Hn) return !0;
  (flushCloud(), nt(!0));
  try {
    return await platform.rewarded();
  } catch {
    return !1;
  } finally {
    nt(!1);
  }
}
async function la() {
  if (!platform.hasCloud) return null;
  try {
    const e = await Promise.race([
      platform.load(),
      new Promise((n) => setTimeout(() => n(null), 8e3)),
    ]);
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}

// src/saves.js
const CLOUD_INTERVAL_MS = 5e3;
let pendingSave = null,
  lastCloudWrite = 0,
  cloudTimer = null;
function flushCloud() {
  if (
    (cloudTimer && (clearTimeout(cloudTimer), (cloudTimer = null)),
    !pendingSave || !platform.hasCloud)
  )
    return;
  const e = pendingSave;
  ((pendingSave = null), (lastCloudWrite = Date.now()));
  try {
    platform.save(JSON.stringify(e)).catch(() => {
      pendingSave ?? (pendingSave = e);
    });
  } catch {}
}
function queueCloudSave(e) {
  if (!platform.hasCloud) return;
  pendingSave = JSON.parse(JSON.stringify(e));
  const n = CLOUD_INTERVAL_MS - (Date.now() - lastCloudWrite);
  n <= 0
    ? flushCloud()
    : cloudTimer || (cloudTimer = setTimeout(flushCloud, n));
}
const ss = flushCloud,
  SAVE_KEY = "space-junkyard-save",
  initialState = () => ({
    v: 1,
    coins: 20,
    grid: Array(COLUMNS * ROWS).fill(0),
    bought: 0,
    scanner: 1,
    maxLevel: 1,
    boostUntil: 0,
    lastSeen: Date.now(),
    lastAd: Date.now(),
    merges: 0,
    won: !1,
    stars: 0,
    starsEarned: 0,
    launches: 0,
    found: 1,
    loc: 1,
    shop: {
      magnet: !1,
      offline: !1,
      automerge: !1,
    },
    daily: {
      day: -1,
      last: "",
    },
    settings: {
      voice: !0,
      music: !0,
      sfx: !0,
    },
    welcomed: !1,
    tips: [],
    noAds: !1,
    eco: 2,
    quests: {
      day: "",
      ids: [],
      prog: [],
      claimed: [],
      bonus: !1,
    },
    orders: [],
    chestLeft: 0,
    chestAt: 12,
    orderAt: 5,
    week: {
      key: "",
      orders: 0,
      claimed: !1,
    },
    decor: [-1, -1, -1, -1],
    stage: 0,
    cargoAt: 0,
    m3day: "",
    parts: 0,
    ship: 0,
    deliveries: 0,
    magnetCharge: 0,
    shields: 1,
    gold: [0, 0, 0],
    outfit: {
      owned: [],
      hat: "",
      color: "",
    },
    boss: {
      day: "",
      dmg: 0,
      done: !1,
      from: 0,
    },
    event: {
      key: "",
      pts: 0,
      got: 0,
      told: !1,
    },
    m3best: 0,
    mass: 0,
    m3lv: 1,
    piggy: 0,
    partsBuy: {
      day: "",
      n: 0,
    },
    foundByLoc: [1, 1, 1],
  });
let state = initialState();
async function loadGame() {
  let e = null;
  try {
    e = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
  } catch {}
  const n = await la(),
    o = [e, n]
      .filter((s) => !!s && s.v === 1)
      .sort((s, a) => a.lastSeen - s.lastSeen)[0];
  o &&
    ((state = {
      ...initialState(),
      ...o,
    }),
    o.starsEarned === void 0 && (state.starsEarned = state.stars),
    o.found === void 0 && (state.found = state.maxLevel),
    state.eco !== 2 && ((state.bought = 0), (state.eco = 2)));
}
function saveGame() {
  state.lastSeen = Date.now();
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {}
  queueCloudSave(state);
}

// src/income.js
const boostActive = () => Date.now() < state.boostUntil,
  baseIncome = () =>
    state.grid.reduce(
      (e, n) => e + (n && n <= MAX_LEVEL ? itemIncome(n) : 0),
      0,
    ),
  wo = 8188,
  ma = 0.1,
  incomeMultiplier = () =>
    1 +
    state.starsEarned * STAR_BONUS +
    state.ship * SHIP_BONUS +
    state.gold.filter((e) => (e & wo) === wo).length * ma,
  incomePerSecond = () =>
    baseIncome() * incomeMultiplier() * (boostActive() ? 2 : 1),
  matchLevel = (e, n, o, s, a, r, i, f, u, b) => ({
    id: e,
    ru: n,
    en: o,
    mask: s,
    kinds: a,
    sec: r,
    rocks: i,
    rockEvery: f,
    mult: u,
    need: b,
  }),
  Et = [
    matchLevel(
      1,
      "Шлюз",
      "Airlock",
      ["######", "######", "######", "######", "######", "######"],
      5,
      60,
      0,
      0,
      1,
      0,
    ),
    matchLevel(
      2,
      "Отсек",
      "Bay",
      [
        ".#####.",
        "#######",
        "#######",
        "#######",
        "#######",
        "#######",
        ".#####.",
      ],
      5,
      70,
      0,
      0,
      1.3,
      120,
    ),
    matchLevel(
      3,
      "Ангар",
      "Hangar",
      [
        ".######.",
        "########",
        "###..###",
        "##....##",
        "##....##",
        "###..###",
        "########",
        ".######.",
      ],
      6,
      80,
      5,
      0,
      1.7,
      160,
    ),
    matchLevel(
      4,
      "Реактор",
      "Reactor",
      [
        "..####..",
        "..####..",
        "########",
        "########",
        "########",
        "########",
        "########",
        "..####..",
        "..####..",
      ],
      6,
      90,
      6,
      9,
      2.2,
      220,
    ),
  ],
  pa = (e) => {
    var n;
    return ((n = Et[e - 1]) == null ? void 0 : n.need) ?? 0;
  },
  Y = 99,
  Mo = 1,
  ko = 2,
  vo = 3,
  _o = 4,
  ga = ["", "↔", "↕", "💥", "🌈"],
  Zt = {
    shuffle: 0.5,
    bomb: 1,
    time: 0.8,
  };

// src/match.js
function ya(e, n) {
  return new Promise((o) => {
    const s = getLanguage() === "ru",
      a = document.createElement("div");
    ((a.id = "m3"), document.body.appendChild(a));
    const r = document.createElement("div");
    r.className = "m3bg";
    for (let u = 0; u < 9; u++) {
      const b = document.createElement("i");
      ((b.style.cssText = `left:${(u * 37 + 5) % 95}%;background-image:url(${itemSprite(1 + ((u * 5) % 12))});animation-duration:${14 + ((u * 3) % 9)}s;animation-delay:-${(u * 4) % 15}s`),
        r.appendChild(b));
    }
    a.appendChild(r);
    const i = () => {
      const u = document.createElement("div");
      ((u.className = "m3menu"),
        (u.innerHTML = `<h3>${s ? "🧹 Чистка шлюза" : "🧹 Airlock cleanup"}</h3><p>${s ? "Выбери уровень. На сложных — камни мешают, зато больше награда." : "Pick a level. Harder ones have rocks in the way but pay more."}</p>`),
        Et.forEach((h) => {
          const k = document.createElement("button"),
            L = h.id <= n.unlocked;
          ((k.textContent = L
            ? `${h.id}. ${h[getLanguage()]} · ${h.sec} ${s ? "с" : "s"} · ×${h.mult}`
            : `🔒 ${h.id}. ${h[getLanguage()]} — ${s ? `набери ${h.need} очков на уровне ${h.id - 1}` : `score ${h.need} on level ${h.id - 1}`}`),
            k.classList.toggle("no", !L),
            (k.onclick = () => {
              L ? (u.remove(), f(h)) : e.click();
            }),
            u.appendChild(k));
        }));
      const b = document.createElement("div");
      if (
        ((b.className = "m3rec"),
        (b.textContent = `🏆 ${s ? "Твой рекорд" : "Your best"}: ${n.best}`),
        u.appendChild(b),
        n.top &&
          n.top().then((h) => {
            if (!(h != null && h.length)) return;
            const k = document.createElement("div");
            ((k.className = "m3top5"),
              (k.innerHTML = h
                .map(
                  (L) =>
                    `<div class="${L.me ? "me" : ""}">${L.rank}. ${L.name.replace(/[<>&]/g, "")} — ${L.score}</div>`,
                )
                .join("")),
              b.after(k));
          }),
        n.board)
      ) {
        const h = document.createElement("button");
        ((h.textContent = s ? "🏆 Таблица рекордов" : "🏆 Leaderboard"),
          (h.onclick = () => n.board()),
          u.appendChild(h));
      }
      const c = document.createElement("button");
      ((c.textContent = s ? "Не сейчас" : "Not now"),
        (c.className = "no"),
        (c.onclick = () => {
          (a.remove(), o(null));
        }),
        u.appendChild(c),
        a.appendChild(u));
    };
    function f(u) {
      const b = u.mask.length,
        c = u.mask[0].length,
        h = b * c,
        k = (l) => u.mask[Math.floor(l / c)][l % c] === "#",
        L = Array.from(
          {
            length: h,
          },
          (l, p) => p,
        ).filter(k),
        R = document.createElement("div");
      ((R.className = "m3view"),
        (R.innerHTML = `<div class="m3top"><span id="m3t"></span><span>${u[getLanguage()]}</span><b id="m3s">0</b></div><div class="m3grid"></div><div class="m3boost"></div><div class="m3hint"></div>`),
        a.appendChild(R));
      const G = R.querySelector(".m3grid"),
        q = R.querySelector("#m3t"),
        Q = R.querySelector("#m3s"),
        $e = R.querySelector(".m3hint"),
        pe = R.querySelector(".m3boost");
      (G.style.setProperty("--cols", String(c)),
        G.style.setProperty("--rows", String(b)));
      const ge = (l) => {
        $e.textContent = l;
      };
      ge(
        s
          ? "Меняй соседние фишки — собирай 3 в ряд. 4 в ряд, угол или 5 — взрывные фишки: коснись их!"
          : "Swap neighbours to match 3. 4-in-row, an L/T or 5 make bomb tiles: tap them!",
      );
      const to = () => 1 + Math.floor(Math.random() * u.kinds),
        v = Array(h).fill(0),
        T = Array(h).fill(0);
      let Ut = 0,
        ae = -1,
        U = !1,
        mt = 0,
        Se = "",
        no = 0,
        fe = !1;
      for (const l of L) {
        let p;
        do p = to();
        while (
          (l % c >= 2 &&
            k(l - 1) &&
            k(l - 2) &&
            v[l - 1] === p &&
            v[l - 2] === p) ||
          (l >= 2 * c &&
            k(l - c) &&
            k(l - 2 * c) &&
            v[l - c] === p &&
            v[l - 2 * c] === p)
        );
        v[l] = p;
      }
      const oo = () => {
        const l = L.filter((p) => v[p] !== Y && !T[p]);
        !l.length ||
          v.filter((p) => p === Y).length >= 10 ||
          (v[l[Math.floor(Math.random() * l.length)]] = Y);
      };
      for (let l = 0; l < u.rocks; l++) oo();
      const Ve = [];
      for (let l = 0; l < h; l++) {
        const p = document.createElement("div");
        ((p.className = k(l) ? "m3c" : "m3c void"),
          Ve.push(p),
          G.appendChild(p));
      }
      let Pe = [];
      const ie = (l = [], p = "pop") =>
          Ve.forEach((y, m) => {
            var w;
            k(m) &&
              ((w = y.querySelector(".fx")) == null || w.remove(),
              l.includes(m) &&
                y.insertAdjacentHTML(
                  "beforeend",
                  `<i class="fx ${p}"><u></u><u></u><u></u></i>`,
                ),
              y.classList.toggle("boom", l.includes(m) && p === "boom"),
              y.classList.toggle("hintc", Pe.includes(m)),
              (y.style.backgroundImage =
                v[m] === Y
                  ? "none"
                  : v[m]
                    ? `url(${itemSprite(v[m])})`
                    : "none"),
              (y.dataset.sp = T[m] ? ga[T[m]] : ""),
              y.classList.toggle("rock", v[m] === Y),
              y.classList.toggle("bomb", !!T[m]),
              y.classList.toggle("sel", m === ae),
              y.classList.toggle("pop", l.includes(m)));
          }),
        Ye = (l) => new Promise((p) => setTimeout(p, l)),
        dr = (l) => {
          ((Ut += l), (Q.textContent = String(Ut)));
        },
        pt = () => {
          const l = [],
            p = (y) => v[y] > 0 && v[y] !== Y;
          for (let y = 0; y < b; y++)
            for (let m = 0; m < c;) {
              const w = y * c + m;
              let $ = m + 1;
              if (!k(w) || !p(w)) {
                m++;
                continue;
              }
              for (; $ < c && k(y * c + $) && v[y * c + $] === v[w];) $++;
              ($ - m >= 3 &&
                l.push({
                  cells: Array.from(
                    {
                      length: $ - m,
                    },
                    (A, j) => w + j,
                  ),
                  h: !0,
                }),
                (m = $));
            }
          for (let y = 0; y < c; y++)
            for (let m = 0; m < b;) {
              const w = m * c + y;
              let $ = m + 1;
              if (!k(w) || !p(w)) {
                m++;
                continue;
              }
              for (; $ < b && k($ * c + y) && v[$ * c + y] === v[w];) $++;
              ($ - m >= 3 &&
                l.push({
                  cells: Array.from(
                    {
                      length: $ - m,
                    },
                    (A, j) => w + j * c,
                  ),
                  h: !1,
                }),
                (m = $));
            }
          return l;
        },
        so = (l) => {
          const p = Math.floor(l / c),
            y = l % c,
            m = [];
          if (T[l] === Mo) for (let w = 0; w < c; w++) m.push(p * c + w);
          else if (T[l] === ko) for (let w = 0; w < b; w++) m.push(w * c + y);
          else if (T[l] === vo)
            for (const w of L)
              Math.abs(Math.floor(w / c) - p) + Math.abs((w % c) - y) <= 2 &&
                m.push(w);
          else if (T[l] === _o) for (const w of L) v[w] === v[l] && m.push(w);
          return m.filter(k);
        },
        fr = (l, p = new Map()) => {
          const y = new Set(),
            m = new Set(),
            w = [...l];
          for (; w.length;) {
            const A = w.pop();
            y.has(A) ||
              p.has(A) ||
              (y.add(A),
              T[A] && !m.has(A) && (m.add(A), so(A).forEach((j) => w.push(j))));
          }
          const $ = new Set();
          return (
            y.forEach((A) => {
              v[A] === Y && $.add(A);
              for (const j of [
                A - c,
                A + c,
                A % c ? A - 1 : -1,
                A % c < c - 1 ? A + 1 : -1,
              ])
                j >= 0 && j < h && k(j) && v[j] === Y && $.add(j);
            }),
            $.forEach((A) => y.add(A)),
            {
              done: y,
              rocks: $,
              chain: m.size,
            }
          );
        },
        hr = () => {
          for (let l = 0; l < c; l++) {
            let p = b - 1;
            for (; p >= 0;) {
              if (!k(p * c + l) || v[p * c + l] === Y) {
                p--;
                continue;
              }
              let y = p;
              for (
                ;
                y - 1 >= 0 && k((y - 1) * c + l) && v[(y - 1) * c + l] !== Y;
              )
                y--;
              const m = [];
              for (let w = p; w >= y; w--)
                v[w * c + l] && m.push([v[w * c + l], T[w * c + l]]);
              for (let w = p, $ = 0; w >= y; w--, $++)
                ((v[w * c + l] = $ < m.length ? m[$][0] : to()),
                  (T[w * c + l] = $ < m.length ? m[$][1] : 0));
              p = y - 1;
            }
          }
        };
      async function Vt(l, p = [], y = !1) {
        mt = 0;
        let m = y || (!!l && l.length > 3),
          w = l;
        for (;;) {
          let $,
            A = new Map();
          if (w) (($ = w), (w = void 0));
          else {
            const ye = pt();
            if (!ye.length) break;
            const Ne = new Map();
            (ye.forEach((le) =>
              le.cells.forEach((be) => Ne.set(be, (Ne.get(be) || 0) + 1)),
            ),
              ye.forEach((le) => {
                const be =
                  le.cells.find((br) => p.includes(br)) ??
                  le.cells[Math.floor(le.cells.length / 2)];
                le.cells.length >= 5
                  ? A.set(be, _o)
                  : le.cells.length === 4 &&
                    !A.has(be) &&
                    A.set(be, le.h ? Mo : ko);
              }),
              Ne.forEach((le, be) => {
                le >= 2 && A.set(be, vo);
              }),
              ($ = [...Ne.keys()]));
          }
          mt++;
          const { done: j, rocks: ce, chain: bt } = fr($, A);
          (bt && e.bomb(),
            dr(Math.round((j.size - ce.size + ce.size * 2) * mt + bt * 5)),
            e.merge(Math.min(12, 1 + mt + (bt ? 3 : 0))));
          const zt = m || bt > 0;
          ((m = !1),
            zt &&
              (G.classList.add("shake"),
              setTimeout(() => G.classList.remove("shake"), 380)),
            ie([...j], zt || ce.size ? "boom" : "pop"),
            await Ye(zt ? 480 : 260),
            j.forEach((ye) => {
              ((v[ye] = 0), (T[ye] = 0));
            }),
            A.forEach((ye, Ne) => {
              T[Ne] = ye;
            }),
            A.size && e.special(),
            hr(),
            ie(),
            await Ye(170),
            (p = []));
        }
      }
      const Yt = (l, p) =>
        l >= 0 &&
        p >= 0 &&
        l < h &&
        p < h &&
        k(l) &&
        k(p) &&
        ((Math.abs(l - p) === 1 && Math.floor(l / c) === Math.floor(p / c)) ||
          Math.abs(l - p) === c);
      async function ro(l, p) {
        U ||
          fe ||
          !Yt(l, p) ||
          v[l] === Y ||
          v[p] === Y ||
          ((U = !0),
          (ae = -1),
          ([v[l], v[p]] = [v[p], v[l]]),
          ([T[l], T[p]] = [T[p], T[l]]),
          ie(),
          await Ye(140),
          pt().length
            ? await Vt(void 0, [l, p])
            : (([v[l], v[p]] = [v[p], v[l]]),
              ([T[l], T[p]] = [T[p], T[l]]),
              ie(),
              e.click()),
          (U = !1),
          await gt());
      }
      async function mr(l) {
        U ||
          fe ||
          ((U = !0),
          (ae = -1),
          await Vt(so(l).concat(l)),
          (U = !1),
          await gt());
      }
      async function pr(l) {
        if (
          ((Se = ""),
          pe
            .querySelectorAll("button")
            .forEach((m) => m.classList.remove("on")),
          U || fe || !k(l))
        )
          return;
        const p = Math.ceil(n.unit * Zt.bomb);
        if (!e.spend(p)) return;
        ((U = !0), yt());
        const y = L.filter(
          (m) =>
            Math.abs(Math.floor(m / c) - Math.floor(l / c)) <= 1 &&
            Math.abs((m % c) - (l % c)) <= 1,
        );
        (e.bomb(), await Vt(y, [], !0), (U = !1), await gt());
      }
      const gr = 5e3;
      let Kt = performance.now(),
        ao = !1;
      const Xt = () => {
          ((Kt = performance.now()), Pe.length && ((Pe = []), ie()));
        },
        Qt = () => {
          let l = null,
            p = 0;
          for (const y of L)
            for (const m of [y + 1, y + c]) {
              if (
                !Yt(y, m) ||
                v[y] === Y ||
                v[m] === Y ||
                (v[y] === v[m] && !T[y] && !T[m])
              )
                continue;
              (([v[y], v[m]] = [v[m], v[y]]), ([T[y], T[m]] = [T[m], T[y]]));
              const w = pt(),
                $ = new Set();
              w.forEach((j) => j.cells.forEach((ce) => $.add(ce)));
              const A =
                $.size +
                w.reduce(
                  (j, ce) =>
                    j +
                    (ce.cells.length >= 5 ? 8 : ce.cells.length === 4 ? 4 : 0),
                  0,
                ) +
                ($.size > w.reduce((j, ce) => j + ce.cells.length, 0) - 1
                  ? 0
                  : 3);
              (([v[y], v[m]] = [v[m], v[y]]),
                ([T[y], T[m]] = [T[m], T[y]]),
                w.length &&
                  A > p &&
                  ((p = A),
                  (l = {
                    cells: [y, m],
                    tap: !1,
                  })));
            }
          if (!l) {
            const y = L.find((m) => T[m]);
            y !== void 0 &&
              (l = {
                cells: [y],
                tap: !0,
              });
          }
          return l;
        };
      async function io(l) {
        if (U || fe) return;
        ((U = !0),
          (ae = -1),
          (Pe = []),
          e.say("m3_shuffle"),
          ge(
            l
              ? s
                ? "Фишки перемешаны!"
                : "Tiles shuffled!"
              : s
                ? "Ходов не осталось — перемешиваю!"
                : "No moves left — shuffling!",
          ),
          Ve.forEach((m, w) => {
            k(w) && v[w] !== Y && m.classList.add("shuf");
          }),
          await Ye(420));
        const p = L.filter((m) => v[m] !== Y),
          y = p.map((m) => [v[m], T[m]]);
        for (let m = 0; m < 60; m++) {
          for (let w = y.length - 1; w > 0; w--) {
            const $ = Math.floor(Math.random() * (w + 1));
            [y[w], y[$]] = [y[$], y[w]];
          }
          if (
            (p.forEach((w, $) => {
              ((v[w] = y[$][0]), (T[w] = y[$][1]));
            }),
            !pt().length && Qt())
          )
            break;
        }
        (Ve.forEach((m) => m.classList.remove("shuf")),
          ie(),
          await Ye(150),
          (U = !1),
          Xt());
      }
      async function gt() {
        (Xt(), !fe && !Qt() && ((U = !1), await io(!1)));
      }
      const Jt = (l, p, y) => {
        const m = document.createElement("button"),
          w = () => Math.ceil(n.unit * Zt[l]);
        ((m.dataset.id = l),
          (m.innerHTML = `${p}<small>${y}</small><em>🪙 ${w() >= 1e3 ? Math.round(w() / 100) / 10 + "K" : w()}</em>`),
          (m.onclick = () => {
            if (!(U || fe)) {
              if ((e.click(), e.coins() < w())) {
                ge(
                  s
                    ? "Не хватает монет для этого бустера"
                    : "Not enough coins for this booster",
                );
                return;
              }
              if (l === "shuffle") {
                e.spend(w()) && (yt(), io(!0));
                return;
              }
              if (l === "time") {
                e.spend(w()) && ((no += 10), yt());
                return;
              }
              ((Se = Se === l ? "" : l),
                pe
                  .querySelectorAll("button")
                  .forEach(($) => $.classList.toggle("on", $ === m && !!Se)),
                ge(Se ? (s ? "Выбери клетку на поле" : "Pick a cell") : ""));
            }
          }),
          pe.appendChild(m));
      };
      (Jt("shuffle", "🔀", s ? "Перемешать" : "Shuffle"),
        Jt("bomb", "💣", s ? "Бомба" : "Bomb"),
        Jt("time", "⏱", "+10 " + (s ? "с" : "s")));
      const yt = () =>
        pe.querySelectorAll("button").forEach((l) => {
          const p = l.dataset.id;
          l.classList.toggle("no", e.coins() < Math.ceil(n.unit * Zt[p]));
        });
      yt();
      let Ke = -1,
        co = 0,
        lo = 0;
      (Ve.forEach((l, p) => {
        ((l.onpointerdown = (y) => {
          (Xt(), (Ke = p), (co = y.clientX), (lo = y.clientY));
        }),
          (l.onpointerup = (y) => {
            if (Ke < 0 || !k(p)) return;
            const m = y.clientX - co,
              w = y.clientY - lo,
              $ = Ke;
            if (((Ke = -1), Se)) {
              pr($);
              return;
            }
            if (Math.hypot(m, w) > 20) {
              const A =
                Math.abs(m) > Math.abs(w)
                  ? $ + Math.sign(m)
                  : $ + Math.sign(w) * c;
              A >= 0 && A < h && ro($, A);
              return;
            }
            if (T[p] && ae < 0) {
              mr(p);
              return;
            }
            ae < 0 || !Yt(ae, p)
              ? ((ae = p === ae ? -1 : p), ie(), e.click())
              : ro(ae, p);
          }));
      }),
        (G.onpointerleave = () => {
          Ke = -1;
        }),
        ie(),
        gt());
      const yr = performance.now() + (u.sec + n.extraSec) * 1e3;
      let uo = performance.now();
      const fo = () => {
        const l = Math.max(
          0,
          Math.ceil((yr + no * 1e3 - performance.now()) / 1e3),
        );
        if (
          ((q.textContent = `⏱ ${l}`),
          !U && !fe && !Se && !Pe.length && performance.now() - Kt > gr)
        ) {
          const p = Qt();
          p
            ? ((Pe = p.cells),
              ie(),
              ge(
                p.tap
                  ? s
                    ? "Подсказка: коснись мигающей взрывной фишки!"
                    : "Hint: tap the glowing bomb tile!"
                  : s
                    ? "Подсказка: поменяй местами две мигающие фишки."
                    : "Hint: swap the two glowing tiles.",
              ),
              ao || ((ao = !0), e.say("m3_hint")))
            : (Kt = performance.now());
        }
        if (
          (u.rockEvery &&
            !U &&
            !fe &&
            performance.now() - uo > u.rockEvery * 1e3 &&
            ((uo = performance.now()), oo(), ie()),
          l > 0 || U)
        ) {
          requestAnimationFrame(fo);
          return;
        }
        ((fe = !0),
          a.remove(),
          o({
            score: Ut,
            level: u.id,
          }));
      };
      fo();
    }
    i();
  });
}

// src/orders-events.js
const ba = 3,
  wa = 20,
  as = 25,
  Ma = 0.3,
  is = 5,
  Te = 98,
  Gn = 97,
  ka = 60,
  cs = 8,
  va = 300,
  _a = 3,
  $a = 15,
  Sa = 0.02,
  un = 20,
  dn = 1,
  ls = 5;
function $o() {
  const e = Math.max(1, Math.min(state.maxLevel - 2, state.scanner + 2)),
    n = Math.max(1, Math.min(state.scanner, e));
  return n + Math.floor(Math.pow(Math.random(), 1.5) * (e - n + 1));
}
function fn() {
  let e = $o();
  for (let o = 0; o < 4 && state.orders.some((s) => s && s.lvl === e); o++)
    e = $o();
  const n = Math.max(1, Math.min(state.maxLevel - 2, state.scanner + 2));
  return {
    lvl: e,
    double:
      state.ship > 0 &&
      state.deliveries % 4 === 3 &&
      !state.orders.some((order) => order?.double),
    part: e >= n && n >= 3 && Math.random() < Ma,
  };
}
function us(e = !1) {
  for (; state.orders.length < ba;) state.orders.push(null);
  e
    ? ((state.orders = state.orders.map((n, o) => (o === 0 ? fn() : null))),
      (state.orderAt = state.merges + as))
    : state.orders.some((n) => n !== null) || (state.orders[0] = fn());
}
function xa() {
  if (state.merges < state.orderAt) return !1;
  const e = state.orders.indexOf(null);
  return e < 0
    ? !1
    : ((state.orders[e] = fn()), (state.orderAt = state.merges + as), !0);
}
function Ea(e) {
  state.bought = Math.max(
    0,
    state.bought - Math.floor(Math.pow(2, e - state.scanner)),
  );
}
const La = () => Math.max(1, Math.min(state.maxLevel - 2, state.scanner + 1)),
  jn = (e) => Math.max(30, Math.ceil(itemIncome(e.lvl) * wa));
function ds(e = new Date()) {
  const n = new Date(e);
  return (n.setDate(e.getDate() - ((e.getDay() + 6) % 7)), Pt(n));
}
function It() {
  const e = ds();
  state.week.key !== e &&
    (state.week = {
      key: e,
      orders: 0,
      claimed: !1,
    });
}
const fs = () => state.week.orders >= un;
function Ca() {
  return (
    It(),
    !fs() || state.week.claimed
      ? !1
      : ((state.week.claimed = !0),
        (state.stars += dn),
        (state.starsEarned += dn),
        (state.parts += ls),
        !0)
  );
}
const hs = [
  {
    ru: "Болтик: бип-буп! Загляни в заказы — я кое-что ищу!",
    en: "Bolty: beep-boop! Check my orders, I need something!",
  },
  {
    ru: "Болтик: в космосе нет мусора — есть детали, которые ещё не нашли!",
    en: "Bolty: there is no junk in space, only parts nobody found yet!",
  },
  {
    ru: "Болтик: говорят, из сундука иногда выпадает очень редкая штука...",
    en: "Bolty: they say chests sometimes hide something rare...",
  },
  {
    ru: "Болтик: метеорит! Тук-тук-тук — и внутри монетки!",
    en: "Bolty: a meteorite! Tap-tap-tap and there are coins inside!",
  },
  {
    ru: "Болтик: иногда слияние выходит удачным — сразу через ступеньку!",
    en: "Bolty: sometimes a merge gets lucky and skips a step!",
  },
  {
    ru: "Болтик: соберём корабль — полетим к новым свалкам!",
    en: "Bolty: let us build the ship and fly to new junkyards!",
  },
  {
    ru: "Болтик: у меня от магнита щекотно в шестерёнках!",
    en: "Bolty: the magnet tickles my gears!",
  },
  {
    ru: "Болтик: заходи завтра — будут новые задания и подарок!",
    en: "Bolty: come back tomorrow for new quests and a gift!",
  },
];
let So = Math.floor(Math.random() * hs.length);
const Ta = [
  {
    ru: "Болтик: с наступающим Новым годом! Посылки теперь — подарки, и прилетают чаще!",
    en: "Bolty: Happy New Year! Parcels are gifts now and come more often!",
  },
  {
    ru: "Болтик: я повесил гирлянду на антенну. Красиво мигает, правда?",
    en: "Bolty: I hung a garland on my antenna. Pretty, right?",
  },
  {
    ru: "Болтик: снежинки в космосе? Это я включил праздничный режим!",
    en: "Bolty: snowflakes in space? I turned on holiday mode!",
  },
];
function Aa() {
  const e = isHolidaySeason() && So % 2 === 1,
    n = e ? Ta : hs,
    o = So++ % n.length;
  return {
    text: n[o][getLanguage()].replace(/^(Болтик|Bolty): /, ""),
    key: `${e ? "ny" : "bolt"}_${o + 1}`,
  };
}
const ms = 2,
  addShields = (e = 1) => {
    state.shields = Math.min(ms, state.shields + e);
  },
  Ba = (e) => 0.012 + 0.004 * e,
  ps = [
    {
      from: 2,
      to: 5,
      ru: "Мелочь",
      en: "Small stuff",
      reward: {
        shield: 1,
        mass: 2,
      },
    },
    {
      from: 6,
      to: 9,
      ru: "Техника",
      en: "Machinery",
      reward: {
        parts: 5,
        shield: 1,
      },
    },
    {
      from: 10,
      to: 12,
      ru: "Сокровища",
      en: "Treasures",
      reward: {
        star: 1,
        parts: 8,
      },
    },
  ],
  gs = (e) => 1 << e,
  st = (e, n = state.loc) => !!((state.gold[n - 1] || 0) & gs(e)),
  ys = (e = state.loc) => {
    let n = 0;
    for (let o = 2; o <= MAX_LEVEL; o++) st(o, e) && n++;
    return n;
  },
  bs = (e = state.loc) => ys(e) >= MAX_LEVEL - 1,
  Ra = () => [1, 2, 3].filter((e) => bs(e)).length;
function Pa(e) {
  if (e < 2 || e > MAX_LEVEL || st(e) || Math.random() >= Ba(e))
    return {
      got: !1,
    };
  state.gold[state.loc - 1] = (state.gold[state.loc - 1] || 0) | gs(e);
  const n = ps.find((o) => e >= o.from && e <= o.to);
  for (let o = n.from; o <= n.to; o++)
    if (!st(o))
      return {
        got: !0,
      };
  return {
    got: !0,
    set: n,
  };
}
const Na = [
    {
      id: "hat",
      ru: "Голова",
      en: "Head",
    },
    {
      id: "face",
      ru: "Лицо",
      en: "Face",
    },
    {
      id: "neck",
      ru: "Шея",
      en: "Neck",
    },
    {
      id: "color",
      ru: "Цвет корпуса",
      en: "Body color",
    },
  ],
  hn = [
    {
      id: "cap",
      icon: "🧢",
      ru: "Кепка",
      en: "Cap",
      parts: 3,
      kind: "hat",
    },
    {
      id: "glasses",
      icon: "🕶️",
      ru: "Очки",
      en: "Shades",
      parts: 4,
      kind: "face",
    },
    {
      id: "disguise",
      icon: "🥸",
      ru: "Маскировка",
      en: "Disguise",
      parts: 5,
      kind: "face",
    },
    {
      id: "scarf",
      icon: "🧣",
      ru: "Шарф",
      en: "Scarf",
      parts: 3,
      kind: "neck",
    },
    {
      id: "bow",
      icon: "🎀",
      ru: "Бантик",
      en: "Bow",
      parts: 4,
      kind: "neck",
    },
    {
      id: "medal",
      icon: "🏅",
      ru: "Медаль",
      en: "Medal",
      stars: 1,
      kind: "neck",
    },
    {
      id: "tophat",
      icon: "🎩",
      ru: "Цилиндр",
      en: "Top hat",
      parts: 6,
      kind: "hat",
    },
    {
      id: "grad",
      icon: "🎓",
      ru: "Шапочка отличника",
      en: "Grad cap",
      parts: 8,
      kind: "hat",
    },
    {
      id: "crown",
      icon: "👑",
      ru: "Корона",
      en: "Crown",
      stars: 1,
      kind: "hat",
    },
    {
      id: "tree",
      icon: "🎄",
      ru: "Ёлочка",
      en: "Xmas tree",
      ny: !0,
      kind: "hat",
    },
    {
      id: "blue",
      icon: "🔵",
      ru: "Синий корпус",
      en: "Blue body",
      parts: 2,
      hue: 170,
      kind: "color",
    },
    {
      id: "violet",
      icon: "🟣",
      ru: "Фиолетовый корпус",
      en: "Violet body",
      parts: 3,
      hue: 250,
      kind: "color",
    },
    {
      id: "gold",
      icon: "🟡",
      ru: "Золотой корпус",
      en: "Golden body",
      album: !0,
      hue: 25,
      kind: "color",
    },
  ],
  ws = (e) => (e.ny && isHolidaySeason()) || (e.album && Ra() > 0),
  He = (e) => state.outfit.owned.includes(e.id) || ws(e);
function Oa(e) {
  return He(e)
    ? !0
    : e.ny ||
        e.album ||
        (e.parts && state.parts < e.parts) ||
        (e.stars && state.stars < e.stars)
      ? !1
      : (e.parts && (state.parts -= e.parts),
        e.stars && (state.stars -= e.stars),
        state.outfit.owned.push(e.id),
        !0);
}
const Ms = (e) => (state.outfit[e.kind] ?? "") === e.id;
function xo(e) {
  He(e) && (state.outfit[e.kind] = Ms(e) ? "" : e.id);
}

// src/boss-rewards.js
const Ee = 320,
  Ia = 15,
  Da = {
    coinsMin: 10,
    parts: 3,
    mass: 2,
  },
  qa = 0.15;
function resetDailyBoss() {
  const e = Pt();
  state.boss.day !== e &&
    (state.boss = {
      day: e,
      dmg: 0,
      done: !1,
      from: state.merges,
    });
}
const vs = () => (
  resetDailyBoss(),
  (state.launches >= 1 || state.daily.day >= 0) &&
    !state.boss.done &&
    state.merges - state.boss.from >= Ia
);
function Ha(e) {
  return !vs() || ((state.boss.dmg += e), state.boss.dmg < Ee)
    ? !1
    : ((state.boss.done = !0), !0);
}
const Lt = [
    {
      pts: 40,
      reward: {
        coinsMin: 10,
      },
    },
    {
      pts: 120,
      reward: {
        mass: 2,
      },
    },
    {
      pts: 250,
      reward: {
        parts: 4,
      },
    },
    {
      pts: 450,
      reward: {
        shield: 1,
        parts: 3,
      },
    },
    {
      pts: 700,
      reward: {
        star: 1,
      },
    },
  ],
  Dt = {
    merge: 1,
    order: 5,
    boss: 50,
    m3: 0.1,
  },
  Wn = (e = new Date()) =>
    e.getDay() === 5 || e.getDay() === 6 || e.getDay() === 0;
function qt() {
  const e = ds();
  state.event.key !== e &&
    (state.event = {
      key: e,
      pts: 0,
      got: 0,
      told: !1,
    });
}
function Ht(e) {
  Wn() && (qt(), (state.event.pts += e));
}
const _s = () =>
  Wn()
    ? (qt(),
      state.event.got < Lt.length && state.event.pts >= Lt[state.event.got].pts)
    : !1;
function Ga() {
  return _s() ? Lt[state.event.got++].reward : null;
}
function Eo(e = new Date()) {
  const n = new Date(e);
  return (
    n.setDate(e.getDate() + ((7 - e.getDay()) % 7)),
    n.setHours(24, 0, 0, 0),
    Math.max(0, Math.ceil((n.getTime() - e.getTime()) / 36e5))
  );
}
function ja(e, n, o) {
  const s = [];
  return (
    e.coinsMin && s.push(`🪙 ${n}`),
    e.mass && ((state.mass += e.mass), s.push(`⚡ ${e.mass}`)),
    e.parts && ((state.parts += e.parts), s.push(`🔩 ${e.parts}`)),
    e.shield && (addShields(e.shield), s.push(`🛡 ${e.shield}`)),
    e.star &&
      ((state.stars += e.star),
      (state.starsEarned += e.star),
      s.push(`⭐ ${e.star}`)),
    s.join("  ") || (o ? "ничего" : "nothing")
  );
}
const Fa = 1.25,
  Wa = 20,
  $s = 0.5,
  Ua = 120,
  mn = 0.25,
  Va = 2,
  Ya = 15,
  Ka = 1.5,
  Ss = () => baseIncome() * incomeMultiplier(),
  Ae = () =>
    Math.max(
      state.scanner < tt() ? In(state.scanner) * Fa : 0,
      incomePerSecond() * 60 * Wa,
      spawnPrice(state.scanner, 0) * 20,
    ),
  Ue = () => Math.max(Ss() * 60 * Ua, spawnPrice(state.scanner, 0) * 40),
  Lo = () => state.coins >= Ae() * 0.999,
  xs = () => state.piggy >= Ue() * mn;
function pn(e) {
  if (e <= 0) return 0;
  const n = Math.min(e, Math.max(0, Ae() - state.coins));
  state.coins += n;
  const o = (e - n) * $s,
    s = state.piggy;
  return (
    o > 0 && (state.piggy = Math.min(Ue(), state.piggy + o)),
    state.piggy - s
  );
}
function Xa(e) {
  const n = Math.min(e, Math.max(0, Ae() - state.coins));
  return {
    wallet: n,
    piggy: Math.min(Math.max(0, Ue() - state.piggy), (e - n) * $s),
  };
}
function Qa() {
  const e = Math.floor(state.piggy);
  return ((state.piggy = 0), e);
}
function Es() {
  const e = Pt();
  state.partsBuy.day !== e &&
    (state.partsBuy = {
      day: e,
      n: 0,
    });
}
const Ls = () => (Es(), Va - state.partsBuy.n),
  Cs = () => (
    Es(),
    Math.ceil(
      Math.max(spawnPrice(state.scanner, 0) * 50, Ss() * 60 * Ya) *
        Math.pow(Ka, state.partsBuy.n),
    )
  );
function Ja() {
  if (Ls() <= 0) return !1;
  const e = Cs();
  return state.coins < e
    ? !1
    : ((state.coins -= e), state.parts++, state.partsBuy.n++, !0);
}

// src/audio.js
const audioSettings = {
  voice: !0,
  music: !0,
  sfx: !0,
};
let Ce = null,
  ze = null,
  Gt = !1;
const za = {
    combo: {
      p: 0.1,
      cd: 180,
    },
    order_done: {
      p: 0.12,
      cd: 120,
    },
    order_need: {
      p: 0.15,
      cd: 90,
    },
    lucky: {
      p: 0.3,
      cd: 120,
    },
    rock_drop: {
      p: 0.25,
      cd: 120,
    },
    rock_break: {
      p: 0.12,
      cd: 180,
    },
    chest_drop: {
      p: 0.3,
      cd: 120,
    },
    chest_open: {
      p: 0.3,
      cd: 120,
    },
    quest_claim: {
      p: 0.15,
      cd: 120,
    },
    boost_on: {
      p: 0.25,
      cd: 120,
    },
    m3_intro: {
      p: 0.1,
      cd: 300,
    },
    m3_done: {
      p: 0.2,
      cd: 300,
    },
    btn_spawn: {
      p: 0.1,
      cd: 120,
    },
    btn_trash: {
      p: 0.1,
      cd: 120,
    },
    btn_boost: {
      p: 0.1,
      cd: 120,
    },
    btn_scanner: {
      p: 0.1,
      cd: 120,
    },
    btn_magnet_max: {
      p: 0.1,
      cd: 120,
    },
    bolt: {
      p: 0.2,
      cd: 300,
    },
    ny: {
      p: 0.2,
      cd: 300,
    },
    parcel_open: {
      p: 0.2,
      cd: 120,
    },
    mass: {
      p: 0.3,
      cd: 120,
    },
    gold_found: {
      p: 0.7,
      cd: 60,
    },
    quests_remind: {
      p: 0.5,
      cd: 300,
    },
    m3_bomb: {
      p: 0.2,
      cd: 60,
    },
    piggy_full: {
      p: 0.3,
      cd: 900,
    },
  },
  en = (() => {
    try {
      return JSON.parse(localStorage.getItem("sj-said") || "{}");
    } catch {
      return {};
    }
  })(),
  Co = {};
let tn = 0;
function Za(e) {
  const n = e.replace(/_\d+$/, ""),
    o = za[n];
  if (!o) return !0;
  const s = Date.now(),
    a = !en[n];
  if (
    (a && s - tn < 15e3) ||
    (!a &&
      (Math.random() >= o.p || s - (Co[n] || 0) < o.cd * 1e3 || s - tn < 25e3))
  )
    return !1;
  ((en[n] = 1), (Co[n] = tn = s));
  try {
    localStorage.setItem("sj-said", JSON.stringify(en));
  } catch {}
  return !0;
}
const To = {};
function ft(...e) {
  const n = e.filter((s) => s !== To[e[0]]),
    o = n[Math.floor(Math.random() * n.length)] ?? e[0];
  ((To[e[0]] = o), E(o));
}
function E(e, ...n) {
  if (!audioSettings.voice || Gt || !Za(e)) return;
  Un();
  const o = new Audio(`voice/${e}_${getLanguage()}.mp3`);
  ((Ce = o),
    yn(!0),
    (o.onended = o.onerror =
      () => {
        Ce === o && ((Ce = null), yn(!1), n.length && E(n[0], ...n.slice(1)));
      }),
    o.play().catch((s) => {
      (s == null ? void 0 : s.name) === "NotAllowedError" && (ze = e);
    }));
}
function Un() {
  (Ce && (Ce.pause(), (Ce = null)), (ze = null), yn(!1));
}
document.addEventListener(
  "pointerdown",
  () => {
    if (ze) {
      const e = ze;
      ((ze = null), E(e));
    }
    (de == null || de.resume(), ht());
  },
  !0,
);
function Ts(e) {
  ((Gt = e),
    e
      ? (Un(), de == null || de.suspend(), K == null || K.pause())
      : (de == null || de.resume(), ht()));
}
const musicTracks = ["freewheel_parade", "meadow_rise", "quiet_corridor"],
  As = 0.35,
  Bs = 0.1;
let K = null,
  nn = Math.floor(Math.random() * musicTracks.length),
  Ao = !1;
function yn(e) {
  K && (K.volume = e ? Bs : As);
}
function ht(e = !0) {
  (e && (Ao = !0),
    !(!Ao || !audioSettings.music || Gt) &&
      (K ||
        ((K = new Audio(`music/${musicTracks[nn]}.mp3`)),
        (K.volume = Ce ? Bs : As),
        (K.onended = () => {
          ((nn = (nn + 1) % musicTracks.length), (K = null), ht(!1));
        }),
        (K.onerror = () => {
          K = null;
        })),
      K.play().catch(() => {})));
}
function Rs() {
  K == null || K.pause();
}
let de = null;
const Vn = 0.5;
function jt() {
  if (!audioSettings.sfx || Gt) return null;
  try {
    return de ?? (de = new AudioContext());
  } catch {
    return null;
  }
}
function te(e, n, o = "triangle", s = 0, a = 1.5, r = 0.3) {
  const i = jt();
  if (!i) return;
  const f = i.createOscillator(),
    u = i.createGain(),
    b = i.currentTime + s;
  ((f.type = o),
    f.frequency.setValueAtTime(e, b),
    f.frequency.exponentialRampToValueAtTime(e * a, b + n),
    u.gain.setValueAtTime(r * Vn, b),
    u.gain.exponentialRampToValueAtTime(0.001, b + n),
    f.connect(u).connect(i.destination),
    f.start(b),
    f.stop(b + n));
}
function on(e, n, o, s = 0.25) {
  const a = jt();
  if (!a) return;
  const r = a.createBuffer(1, a.sampleRate * e, a.sampleRate),
    i = r.getChannelData(0);
  for (let h = 0; h < i.length; h++) i[h] = Math.random() * 2 - 1;
  const f = a.createBufferSource(),
    u = a.createBiquadFilter(),
    b = a.createGain(),
    c = a.currentTime;
  ((f.buffer = r),
    (u.type = "bandpass"),
    (u.Q.value = 2),
    u.frequency.setValueAtTime(n, c),
    u.frequency.exponentialRampToValueAtTime(o, c + e),
    b.gain.setValueAtTime(0.001, c),
    b.gain.exponentialRampToValueAtTime(s * Vn, c + e * 0.3),
    b.gain.exponentialRampToValueAtTime(0.001, c + e),
    f.connect(u).connect(b).connect(a.destination),
    f.start(c));
}
const Mt = new Map(),
  bn = ["merge", "merge_1", "merge_2", "merge_3", "spawn", "trash"],
  ei = [
    ...bn,
    "pull",
    "coin",
    "click",
    "buy",
    "find",
    "fanfare",
    "sell",
    "parcel",
    "error",
    "close",
    "bell",
    ...bn.flatMap((e) => [`set2/${e}`, `set3/${e}`]),
  ];
let wn = "";
const Ps = (e) => {
  wn = ["", "set2/", "set3/"][e % 3];
};
let sn = !1;
function ti() {
  if (sn) return;
  sn = !0;
  const e = jt();
  if (!e) {
    sn = !1;
    return;
  }
  ei.forEach((n) =>
    fetch(`sfx/${n}.mp3`)
      .then((o) => (o.ok ? o.arrayBuffer() : Promise.reject()))
      .then((o) => e.decodeAudioData(o))
      .then((o) => {
        Mt.set(n, o);
      })
      .catch(() => {}),
  );
}
document.addEventListener("pointerdown", ti, {
  once: !0,
  capture: !0,
});
function ee(e, n = 1, o = 1) {
  let s = wn
    ? e
        .filter((f) => bn.includes(f))
        .map((f) => wn + f)
        .filter((f) => Mt.has(f))
    : [];
  if ((s.length || (s = e.filter((f) => Mt.has(f))), !s.length)) return !1;
  const a = jt();
  if (!a) return !0;
  const r = a.createBufferSource(),
    i = a.createGain();
  return (
    (r.buffer = Mt.get(s[Math.floor(Math.random() * s.length)])),
    (r.playbackRate.value = n),
    (i.gain.value = Vn * o),
    r.connect(i).connect(a.destination),
    r.start(),
    !0
  );
}
const sounds = {
    merge: (e) => {
      const n = 330 * Math.pow(1.12, e);
      (te(n, 0.09, "triangle", 0, 1.3),
        te(n * 1.5, 0.14, "triangle", 0.07, 1.2));
    },
    pull: () => on(0.35, 300, 2400, 0.3),
    coin: () => {
      (te(1568, 0.12, "sine", 0, 1, 0.18),
        te(2093, 0.25, "sine", 0.06, 1, 0.15));
    },
    click: () => te(900, 0.04, "square", 0, 0.8, 0.08),
    buy: () =>
      [523, 659, 784].forEach((e, n) =>
        te(e, 0.12, "triangle", n * 0.07, 1, 0.25),
      ),
    find: () =>
      [523, 659, 784, 1047].forEach((e, n) =>
        te(e, 0.16, "triangle", n * 0.08, 1, 0.25),
      ),
    fanfare: () =>
      [
        [523, 0],
        [659, 0.12],
        [784, 0.24],
        [1047, 0.36],
        [784, 0.52],
        [1047, 0.64],
      ].forEach(([e, n], o) =>
        te(e, o === 5 ? 0.6 : 0.16, "square", n, 1, 0.12),
      ),
    sell: () => {
      (on(0.15, 1200, 400, 0.25), te(1319, 0.15, "sine", 0.08, 1, 0.15));
    },
    parcel: () => {
      (on(0.4, 2400, 300, 0.25), te(196, 0.2, "sine", 0.35, 0.7, 0.4));
    },
  },
  x = {
    merge: (e) => {
      ee(["merge", "merge_1", "merge_2", "merge_3"], 0.9 + e * 0.03) ||
        sounds.merge(e);
    },
    pull: () => {
      !ee(["spawn"], 1, 0.6) && !ee(["pull"], 1, 0.6) && sounds.pull();
    },
    coin: () => {
      ee(["coin"], 1, 0.5) || sounds.coin();
    },
    click: () => {
      ee(["click"], 1, 0.6) || sounds.click();
    },
    buy: () => {
      ee(["buy"]) || sounds.buy();
    },
    find: () => {
      ee(["find"]) || sounds.find();
    },
    fanfare: () => {
      ee(["fanfare"]) || sounds.fanfare();
    },
    sell: () => {
      !ee(["trash"]) && !ee(["sell"]) && sounds.sell();
    },
    parcel: () => {
      ee(["parcel"]) || sounds.parcel();
    },
    bell: () => {
      ee(["bell"], 1, 0.35) || te(1047, 0.4, "sine", 0, 1, 0.12);
    },
  },
  P = (e) => document.getElementById(e),
  canvas = P("field"),
  d = canvas.getContext("2d"),
  g = {
    coins: P("coins"),
    rate: P("rate"),
    boost: P("boost"),
    trash: P("trash"),
    settingsBtn: P("btnSettings"),
    albumBtn: P("btnAlbum"),
    starsBtn: P("btnStars"),
    questsBtn: P("btnQuests"),
    piggyBtn: P("btnPiggy"),
    eventBtn: P("btnEvent"),
    boss: P("boss"),
    bolty: P("boltyBox"),
    spawn: P("btnSpawn"),
    scanner: P("btnScanner"),
    boostBtn: P("btnBoost"),
    modal: P("modal"),
    modalText: P("modalText"),
    modalBtns: P("modalBtns"),
    modalExtra: P("modalExtra"),
    goal: P("goal"),
    goalImg: P("goalImg"),
    goalText: P("goalText"),
    goalBar: P("goalBar"),
    goalCol: P("goalCol"),
    hint: P("hint"),
    orders: P("orders"),
    stationImg: P("stationImg"),
  };

// src/board.js
let Mn = [];
const Yn = new Image();
let Ns = !1;
Yn.onload = () => {
  Ns = !0;
};
Yn.src = "sprites/parcel.png";
function kn() {
  (selectLocation(state.loc), (Mn = []));
  for (let e = 1; e <= MAX_LEVEL; e++) {
    const n = new Image();
    ((n.onload = () => {
      Mn[e] = n;
    }),
      (n.src = itemSprite(e)));
  }
  document.body.style.backgroundImage = `linear-gradient(#0b1026cc, #0b1026cc), url(${backgroundPath(state.launches)})`;
}
let cellSize = 64,
  offsetX = 0,
  offsetY = 0,
  pixelRatio = 1;
function resizeCanvas() {
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const e = canvas.getBoundingClientRect();
  ((canvas.width = e.width * pixelRatio),
    (canvas.height = e.height * pixelRatio),
    (cellSize = Math.floor(Math.min(e.width / COLUMNS, e.height / ROWS, 120))),
    (offsetX = (e.width - cellSize * COLUMNS) / 2),
    (offsetY = (e.height - cellSize * ROWS) / 2));
}
window.addEventListener("resize", resizeCanvas);
new ResizeObserver(() => resizeCanvas()).observe(canvas);
var Vo;
(Vo = window.visualViewport) == null ||
  Vo.addEventListener("resize", resizeCanvas);
const cellAt = (e, n) => {
    const o = Math.floor((e - offsetX) / cellSize),
      s = Math.floor((n - offsetY) / cellSize);
    return o >= 0 && o < COLUMNS && s >= 0 && s < ROWS ? s * COLUMNS + o : -1;
  },
  Be = itemSprite,
  me = new Map(),
  ni = Array.from(
    {
      length: 80,
    },
    () => [Math.random(), Math.random(), Math.random() * 1.5 + 0.3],
  );
function vn(e, n, o, s) {
  if (e === De) {
    const i = s * (1 + 0.06 * Math.sin(performance.now() / 150));
    if (isHolidaySeason()) {
      ((d.textAlign = "center"),
        (d.textBaseline = "middle"),
        (d.font = `${i * 0.66}px system-ui`),
        d.fillText("🎁", n, o));
      return;
    }
    if (Ns) {
      d.drawImage(Yn, n - i / 2, o - i / 2, i, i);
      return;
    }
    ((d.fillStyle = "#b8752f"),
      (d.strokeStyle = "#111"),
      (d.lineWidth = 3),
      d.beginPath(),
      d.roundRect(n - i * 0.35, o - i * 0.3, i * 0.7, i * 0.6, 6),
      d.fill(),
      d.stroke(),
      (d.fillStyle = "#fff"),
      (d.textAlign = "center"),
      (d.textBaseline = "middle"),
      (d.font = `800 ${i * 0.35}px system-ui`),
      d.fillText("?", n, o));
    return;
  }
  if (e === Te || e === Gn) {
    oi(e, n, o, s);
    return;
  }
  const a = Mn[e];
  if (a) {
    d.drawImage(a, n - s / 2, o - s / 2, s, s);
    return;
  }
  const r = (e * 37) % 360;
  ((d.fillStyle = `hsl(${r} 65% 50%)`),
    (d.strokeStyle = "#111"),
    (d.lineWidth = Math.max(2, s * 0.05)),
    d.beginPath(),
    d.arc(n, o, s * 0.4, 0, Math.PI * 2),
    d.fill(),
    d.stroke(),
    (d.fillStyle = "#fff"),
    (d.textAlign = "center"),
    (d.textBaseline = "middle"),
    (d.font = `800 ${s * 0.38}px system-ui`),
    d.fillText(String(e), n, o - s * 0.04),
    (d.font = `600 ${s * 0.11}px system-ui`),
    d.fillText(itemName(e), n, o + s * 0.24, s * 0.78));
}
let Ze = 0,
  Is = 0;
function oi(e, n, o, s) {
  if (((d.textAlign = "center"), (d.textBaseline = "middle"), e === Te)) {
    const r = state.chestLeft <= 0,
      i = r ? s * (1 + 0.08 * Math.sin(performance.now() / 120)) : s;
    ((d.font = `${i * 0.62}px system-ui`),
      d.fillText("🧰", n, o),
      (d.fillStyle = r ? "#2e9d3a" : "#1b2350"),
      d.beginPath(),
      d.arc(n + s * 0.3, o - s * 0.3, s * 0.17, 0, 7),
      d.fill(),
      (d.fillStyle = "#fff"),
      (d.font = `800 ${s * 0.2}px system-ui`),
      d.fillText(r ? "!" : String(state.chestLeft), n + s * 0.3, o - s * 0.29));
    return;
  }
  const a = performance.now() < Is ? (Math.random() - 0.5) * 8 : 0;
  ((d.font = `${s * 0.66}px system-ui`),
    d.fillText("🪨", n + a, o),
    (d.strokeStyle = "#fc3"),
    (d.lineWidth = 2));
  for (let r = 0; r < Ze; r++)
    (d.beginPath(),
      d.moveTo(n - s * 0.15 + r * s * 0.12, o - s * 0.2),
      d.lineTo(n + r * s * 0.08, o),
      d.lineTo(n - s * 0.1 + r * s * 0.1, o + s * 0.18),
      d.stroke());
}
let rn = 0;
const si = (e) => {
  const n = rn ? Math.min((e - rn) / 1e3, 0.1) : 0;
  return ((rn = e), n);
};
function ri(e) {
  const n = canvas.width / pixelRatio,
    o = canvas.height / pixelRatio;
  (d.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0),
    d.clearRect(0, 0, n, o),
    (d.fillStyle = "#fff"));
  for (const [s, a, r] of ni) d.fillRect(s * n, a * o, r, r);
  for (let s = 0; s < COLUMNS * ROWS; s++) {
    const a = offsetX + (s % COLUMNS) * cellSize,
      r = offsetY + Math.floor(s / COLUMNS) * cellSize;
    ((d.fillStyle = I && I.over === s ? "#3d4c99" : "#1c2550"),
      d.beginPath(),
      d.roundRect(a + 3, r + 3, cellSize - 6, cellSize - 6, 10),
      d.fill());
    const i = state.grid[s];
    if (!i || (I && I.from === s)) continue;
    const f = me.get(s);
    let u = 1;
    if (f !== void 0) {
      const b = (e - f) / 250;
      b >= 1
        ? me.delete(s)
        : (u =
            0.5 +
            0.5 * Math.sin((b * Math.PI) / 2) +
            0.15 * Math.sin(b * Math.PI));
    }
    vn(i, a + cellSize / 2, r + cellSize / 2, (cellSize - 8) * u);
  }
  if (state.merges < 1 && !I) {
    const s = Ds();
    if (s) {
      ((d.strokeStyle = `rgba(255,204,51,${0.55 + 0.45 * Math.sin(e / 200)})`),
        (d.lineWidth = 4));
      for (const a of s)
        (d.beginPath(),
          d.roundRect(
            offsetX + (a % COLUMNS) * cellSize + 3,
            offsetY + Math.floor(a / COLUMNS) * cellSize + 3,
            cellSize - 6,
            cellSize - 6,
            10,
          ),
          d.stroke());
    }
  }
  (Ii(e, si(e)), I && vn(state.grid[I.from], I.x, I.y, cellSize * 1.05));
}
function Ds() {
  const e = new Map();
  for (let n = 0; n < state.grid.length; n++) {
    const o = state.grid[n];
    if (!(!o || o >= MAX_LEVEL)) {
      if (e.has(o)) return [e.get(o), n];
      e.set(o, n);
    }
  }
  return null;
}

// src/spawn.js
function emptyCells() {
  const e = [];
  return (
    state.grid.forEach((n, o) => {
      n || e.push(o);
    }),
    e
  );
}
function placeItem(e) {
  const n = emptyCells();
  if (!n.length) return !1;
  const o = n[Math.floor(Math.random() * n.length)];
  return ((state.grid[o] = e), me.set(o, performance.now()), !0);
}
function spawnCount() {
  if (canDischarge()) return 1;
  const e = spawnPrice(state.scanner, state.bought),
    n = emptyCells().length - 2,
    o = Ae(),
    s = state.coins >= o * 0.98 ? 5 : state.coins >= o * 0.8 ? 3 : 1;
  return state.coins < e * s ? 1 : Math.max(1, Math.min(s, n));
}
function buyItems() {
  if (!emptyCells().length) return;
  const e = spawnCount();
  let n = 0;
  for (let o = 0; o < e; o++) {
    const s = spawnPrice(state.scanner, state.bought);
    const useCharge = canDischarge();
    if (
      state.coins < s ||
      !placeItem(useCharge ? chargedLevel() : state.scanner)
    )
      break;
    if (useCharge) {
      placeItem(chargedLevel());
      state.magnetCharge = 0;
    }
    ((state.coins -= s), state.bought++, n++, z("pull"));
  }
  n && (x.pull(), saveGame(), refreshUI());
}
function ii() {
  if (state.scanner >= tt()) return;
  const e = In(state.scanner);
  state.coins < e ||
    ((state.coins -= e),
    state.scanner++,
    (state.bought = 0),
    x.buy(),
    refreshUI(),
    saveGame(),
    xe(
      "magnet_upgraded",
      translate("magnet_upgraded", state.scanner, itemName(state.scanner)),
      or(state.scanner, ""),
    ));
}
async function ci() {
  (await We()) &&
    ((state.boostUntil = Math.max(Date.now(), state.boostUntil) + Ar * 1e3),
    E("boost_on"),
    saveGame(),
    refreshUI());
}
async function Hs(e) {
  if (
    ((state.maxLevel = e),
    saveGame(),
    refreshUI(),
    trackEvent(
      "find_level",
      {
        lvl: e,
        loc: state.loc,
      },
      !1,
    ),
    !(e <= state.found))
  ) {
    if (((state.found = e), z("find"), e === MAX_LEVEL && !state.won))
      return li();
    (F(`${Gs()}item_${String(e).padStart(2, "0")}_find`),
      x.find(),
      await showModal(
        translate("newItem", itemName(e)),
        [[translate("ok"), () => !0]],
        Kn(e),
      ),
      await js());
  }
}

// src/progression.js
// Persistent ship perks. Legacy saves receive defaults through initialState().
const workshop = document.getElementById("workshop");
const chargeLimit = () => 9 - state.ship;
const charged = () => state.ship > 0 && state.magnetCharge >= chargeLimit();
const chargedLevel = () =>
  Math.max(state.scanner, Math.min(state.maxLevel, state.scanner + 1));
const canDischarge = () => charged() && emptyCells().length >= 2;
const quantity = (order) => (order.double ? 2 : 1);
const stock = (order) =>
  state.grid.filter((level) => level === order.lvl).length;
const readyOrder = (order) => !!order && stock(order) >= quantity(order);
const paysPart = (order) => state.deliveries < 3 || order.part || order.double;
const payout = (order) => jn(order) * quantity(order);
function progressHint() {
  const ru = getLanguage() === "ru";
  if (state.merges < 5)
    return ru
      ? "До заказов осталось слияний: " + (5 - state.merges)
      : "Merges to orders: " + (5 - state.merges);
  const order = state.orders.find(readyOrder);
  if (order) {
    const lost =
      itemIncome(order.lvl) *
      quantity(order) *
      incomeMultiplier() *
      (boostActive() ? 2 : 1);
    return (
      (ru ? "Сдать " : "Trade ") +
      itemName(order.lvl) +
      (order.double ? " ×2" : "") +
      " → " +
      D(payout(order)) +
      " 🪙" +
      (paysPart(order) ? " + 🔩" : "") +
      " · −" +
      (lost >= 1000
        ? D(lost)
        : Number(lost.toFixed(1)).toLocaleString(ru ? "ru" : "en", {
            maximumFractionDigits: 1,
          })) +
      (ru ? "/с" : "/s")
    );
  }
  if (state.scanner < tt() && state.coins >= In(state.scanner))
    return (
      (ru ? "Улучши магнит: " : "Upgrade magnet: ") +
      itemName(state.scanner) +
      " → " +
      itemName(state.scanner + 1)
    );
  const next = state.orders.find(Boolean);
  if (next)
    return (
      (ru ? "Для заказа: " : "Order needs: ") +
      itemName(next.lvl) +
      " " +
      stock(next) +
      "/" +
      quantity(next)
    );
  return (
    (ru ? "Слияний до заказа: " : "Merges to order: ") +
    Math.max(0, state.orderAt - state.merges)
  );
}
function updateWorkshop() {
  workshop.hidden = !state.welcomed || state.merges < 5;
  if (workshop.hidden) return;
  const ru = getLanguage() === "ru",
    cost = nextShipCost(),
    build = cost && state.parts >= cost;
  const stage = cost
    ? shipStages[state.ship][getLanguage()] +
      " " +
      state.parts +
      "/" +
      cost +
      " 🔩"
    : ru
      ? "Корабль готов"
      : "Ship complete";
  const status = !state.ship
    ? state.deliveries < 3
      ? ru
        ? "Заказ → 🔩"
        : "Order → 🔩"
      : ru
        ? "Задания → 🔩"
        : "Quests → 🔩"
    : charged() && !canDischarge()
      ? ru
        ? "Нужно 2 места"
        : "Need 2 spaces"
      : canDischarge()
        ? ru
          ? "Пара за цену 1"
          : "Pair for price of 1"
        : (ru ? "Заряд " : "Charge ") +
          Math.min(state.magnetCharge, chargeLimit()) +
          "/" +
          chargeLimit();
  workshop.classList.toggle("build", !!build);
  workshop.textContent =
    "🚀 " +
    stage +
    " · " +
    (build ? (ru ? "Собрать" : "Build") : status) +
    " ›";
  g.spawn.classList.toggle("charged", canDischarge());
}
workshop.onclick = () => {
  Ti();
  requestAnimationFrame(() =>
    document
      .querySelector(".quests .ship")
      ?.scrollIntoView({ block: "center" }),
  );
};

// src/collection.js
const Gs = () => (state.loc > 1 ? `l${state.loc}_` : "");
function Kn(e) {
  const n = document.createElement("div");
  return (
    (n.className = "win"),
    (n.innerHTML = `<img src="${Be(e)}" alt="">`),
    n
  );
}
async function li() {
  state.won = !0;
  const e = Math.ceil(incomePerSecond() * Pr);
  (saveGame(),
    F("win"),
    x.fanfare(),
    await showModal(
      translate("win", itemName(MAX_LEVEL), D(e)),
      [
        [
          translate("winX2"),
          async () => {
            const n = await We();
            return ((state.coins += e * (n ? 2 : 1)), !0);
          },
        ],
        [translate("take"), () => ((state.coins += e), !0)],
      ],
      Kn(MAX_LEVEL),
    ),
    saveGame(),
    refreshUI());
}
let Bo = !1;
function Xn() {
  const e = document.createElement("div");
  e.className = "coll";
  for (let r = 1; r <= MAX_LEVEL; r++) {
    const i = r <= state.found;
    (e.insertAdjacentHTML(
      "beforeend",
      `<div class="${i ? (st(r) ? "gold" : "") : "locked"}"><img src="${Be(r)}" alt="">${i ? itemName(r) : "???"}</div>`,
    ),
      i &&
        (e.lastElementChild.onclick = () =>
          E(`${Gs()}item_${String(r).padStart(2, "0")}_name`)));
  }
  (state.loc === 1 &&
    F(state.found >= MAX_LEVEL ? "goal_done" : Bo ? "collection" : "goal"),
    (Bo = !0));
  const n = getLanguage() === "ru",
    o = document.createElement("div");
  o.className = "album";
  const s = (r) =>
    [
      r.shield ? `🛡${r.shield}` : "",
      r.mass ? `⚡${r.mass}` : "",
      r.parts ? `🔩${r.parts}` : "",
      r.star ? `⭐${r.star}` : "",
    ]
      .filter(Boolean)
      .join(" ");
  o.innerHTML =
    `<b>✨ ${n ? "Альбом золотых наклеек" : "Golden sticker album"}: ${ys()}/${MAX_LEVEL - 1}</b>
${n ? "Наклейка выпадает случайно при слиянии и появляется золотой рамкой на предмете ниже. Набор целиком — награда:" : "A sticker drops randomly on merges and shows as a golden frame below. A full set gives a reward:"}
` +
    ps.map((r) => {
      let i = 0;
      for (let f = r.from; f <= r.to; f++) st(f) && i++;
      return `${i === r.to - r.from + 1 ? "✅" : "▫️"} ${r[getLanguage()]} ${i}/${r.to - r.from + 1} → ${s(r.reward)}`;
    }).join(`
`);
  const a = document.createElement("div");
  (a.append(o, e),
    showModal(
      translate("collTitle", state.found, MAX_LEVEL),
      [[translate("close"), () => !0]],
      a,
    ));
}
g.albumBtn.onclick = Xn;
g.goal.onclick = () => (state.grid.includes(MAX_LEVEL) ? ui() : Xn());
async function ui() {
  const e = state.grid.filter((i) => i === MAX_LEVEL).length;
  let n = !1;
  if (
    (F("prestige"),
    await showModal(
      translate("launchQ", e),
      [
        [translate("launch"), () => ((n = !0), !0)],
        [translate("later"), () => !0],
      ],
      Kn(MAX_LEVEL),
    ),
    !n)
  )
    return;
  await di("intro/launch.mp4");
  let o = state.loc;
  const s = locations
    .map((i, f) => ({
      l: i,
      n: f + 1,
    }))
    .filter((i) => i.l.enabled && state.launches + 1 >= i.l.unlockLaunches);
  if (s.length > 1) {
    const i = document.createElement("div");
    i.className = "toggles";
    const f = getLanguage() === "ru";
    (F("loc_choose"),
      s.forEach((u) => {
        const b = document.createElement("button");
        ((b.textContent = `${u.l[getLanguage()]}${u.n === state.loc ? " ✔" : ""}`),
          (b.onclick = () => {
            ((o = u.n),
              i
                .querySelectorAll("button")
                .forEach((c) => c.classList.add("no")),
              b.classList.remove("no"));
          }),
          i.appendChild(b));
      }),
      await showModal(
        f
          ? "Куда полетим дальше? Новая локация: предметы x1000 дороже и доходнее, коллекция у каждой своя."
          : "Where next? New location: items cost and earn x1000, each has its own collection.",
        [[translate("ok"), () => !0]],
        i,
      ));
  }
  const a = {
      chestAt: state.merges + 12,
      orderAt: state.merges + 5,
      stars: state.stars + e,
      starsEarned: state.starsEarned + e,
      launches: state.launches + 1,
      found: state.found,
      won: !0,
      loc: state.loc,
      shop: state.shop,
      daily: state.daily,
      quests: state.quests,
      cargoAt: state.cargoAt,
      m3day: state.m3day,
      m3lv: state.m3lv,
      mass: state.mass,
      piggy: state.piggy,
      partsBuy: state.partsBuy,
      shields: state.shields,
      gold: state.gold,
      outfit: state.outfit,
      boss: state.boss,
      event: state.event,
      m3best: state.m3best,
      parts: state.parts,
      ship: state.ship,
      deliveries: state.deliveries,
      magnetCharge: state.magnetCharge,
      foundByLoc: state.foundByLoc,
      week: state.week,
      tips: state.tips,
      noAds: state.noAds,
      settings: state.settings,
      welcomed: !0,
      merges: state.merges,
      lastAd: state.lastAd,
    },
    r = [...state.foundByLoc];
  ((r[state.loc - 1] = state.found),
    Object.assign(state, initialState(), a, {
      foundByLoc: r,
    }),
    o !== state.loc && ((state.loc = o), (state.found = r[o - 1] || 1), kn()),
    (state.coins = 20 * locationScale(state.loc)),
    state.shop.magnet && (state.scanner = 2),
    us(!0),
    (ct = ""),
    kn(),
    Ps(state.launches),
    placeItem(1),
    placeItem(1),
    saveGame(),
    refreshUI(),
    F("prestige_done"),
    x.fanfare(),
    await showModal(
      translate("prestigeDone", state.stars, +incomeMultiplier().toFixed(2)),
      [[translate("ok"), () => !0]],
    ),
    await js());
}
async function js() {
  !nr() &&
    Date.now() - state.lastAd > Br * 1e3 &&
    ((state.lastAd = Date.now()), await aa());
}
function di(e) {
  return new Promise((n) => {
    const o = document.createElement("div");
    o.id = "video";
    const s = document.createElement("video");
    ((s.src = e), (s.playsInline = !0), (s.muted = !state.settings.sfx));
    const a = document.createElement("button");
    a.textContent = translate("skip");
    const r = () => {
      (s.pause(), o.remove(), Un(), n());
    };
    ((a.onclick = r),
      (s.onended = r),
      (s.onerror = r),
      o.append(s, a),
      document.body.appendChild(o),
      s.play().catch(r));
  });
}
function fi() {
  const e = document.createElement("div");
  ((e.className = "toggles"), F("shop_intro"));
  const n = () => {
    ((e.innerHTML = ""),
      shopUpgrades.forEach((o) => {
        const s = document.createElement("button"),
          a = state.shop[o.key];
        ((s.textContent = `${o[getLanguage()]}
${a ? translate("bought") : "⭐ " + o.price}`),
          s.classList.toggle("no", a || state.stars < o.price),
          (s.onclick = () => {
            (E(`shop_${o.key}`),
              !(a || state.stars < o.price) &&
                ((state.stars -= o.price),
                (state.shop[o.key] = !0),
                o.key === "magnet" &&
                  state.scanner < 2 &&
                  ((state.scanner = 2), (state.bought = 0)),
                x.buy(),
                saveGame(),
                n(),
                refreshUI(),
                (g.modalText.textContent = translate(
                  "shopTitle",
                  state.stars,
                ))));
          }),
          e.appendChild(s));
      }));
  };
  (n(),
    showModal(
      translate("shopTitle", state.stars),
      [[translate("close"), () => !0]],
      e,
    ));
}
const hi = [3, 6, 9, 11],
  Fs = () =>
    state.loc !== 1
      ? 0
      : state.maxLevel >= MAX_LEVEL
        ? 5
        : hi.filter((e) => state.maxLevel >= e).length,
  it = [
    {
      ru: "Какую станцию строим?",
      en: "Which station shall we build?",
      opts: [
        {
          ru: "Тарелка",
          en: "Saucer",
          v: "",
        },
        {
          ru: "Колесо",
          en: "Wheel",
          v: "m2",
        },
        {
          ru: "Башня-оранжерея",
          en: "Greenhouse tower",
          v: "m3",
        },
      ],
    },
    {
      ru: "Выбери цвет корпуса",
      en: "Pick the hull colour",
      opts: [
        {
          ru: "Синий",
          en: "Blue",
          v: "0",
        },
        {
          ru: "Зелёный",
          en: "Green",
          v: "-75",
        },
        {
          ru: "Фиолетовый",
          en: "Purple",
          v: "60",
        },
      ],
    },
    {
      ru: "Выбери огоньки",
      en: "Pick the lights",
      opts: [
        {
          ru: "Золотые",
          en: "Gold",
          v: "#fc3",
        },
        {
          ru: "Розовые",
          en: "Pink",
          v: "#f6c",
        },
        {
          ru: "Голубые",
          en: "Cyan",
          v: "#7ef",
        },
      ],
    },
    {
      ru: "Выбери спутника станции",
      en: "Pick a station buddy",
      opts: [
        {
          ru: "Спутник",
          en: "Satellite",
          v: "🛰️",
        },
        {
          ru: "Планетка",
          en: "Planet",
          v: "🪐",
        },
        {
          ru: "Комета",
          en: "Comet",
          v: "☄️",
        },
      ],
    },
  ],
  Ws = (e, n = state.decor) => {
    const o = n[0] > 0 ? it[0].opts[n[0]].v : "";
    return o
      ? `sprites/station_${o}_${Math.min(e, 5)}.png`
      : e >= 5
        ? Be(MAX_LEVEL)
        : `sprites/station_${e}.png`;
  };
function Us(e = state.decor) {
  const n = e[1] >= 0 ? +it[1].opts[e[1]].v : 0,
    o = e[2] >= 0 ? it[2].opts[e[2]].v : "";
  return `hue-rotate(${n}deg)${o ? ` drop-shadow(0 0 6px ${o})` : ""}`;
}
function kt(e, n = state.decor, o = 140) {
  const s = document.createElement("div");
  return (
    (s.className = "stv"),
    (s.style.width = s.style.height = `${o}px`),
    (s.innerHTML = `<img src="${Ws(e, n)}" alt="" style="filter:${Us(n)}">`),
    n[3] >= 0 &&
      s.insertAdjacentHTML(
        "beforeend",
        `<span style="right:2%;top:8%;font-size:${o * 0.22}px">${it[3].opts[n[3]].v}</span>`,
      ),
    s
  );
}
async function mi(e) {
  (trackEvent("station_stage", {
    st: e,
    loc: state.loc,
  }),
    await Ln);
  const n = getLanguage() === "ru",
    o = it[e - 1],
    s = document.createElement("div"),
    a = document.createElement("div");
  ((a.className = "win"), a.appendChild(kt(e === 1 ? 5 : e)));
  const r = document.createElement("div");
  r.className = "decor";
  let i = state.decor[e - 1] >= 0 ? state.decor[e - 1] : 0;
  const f = () => {
    const u = [...state.decor];
    ((u[e - 1] = i),
      a.replaceChildren(kt(e === 1 ? 5 : e, u)),
      r
        .querySelectorAll("button")
        .forEach((b, c) => b.classList.toggle("on", c === i)));
  };
  (o.opts.forEach((u, b) => {
    const c = document.createElement("button"),
      h = [...state.decor];
    ((h[e - 1] = b),
      c.appendChild(kt(e === 1 ? 5 : e, h, 64)),
      c.insertAdjacentHTML("beforeend", `<div>${u[getLanguage()]}</div>`),
      (c.onclick = () => {
        ((i = b), x.click(), f());
      }),
      r.appendChild(c));
  }),
    s.append(a, r),
    f(),
    await showModal(
      `${n ? `Станция строится! Этап ${e} из 5` : `The station is growing! Stage ${e} of 5`}
${o[getLanguage()]}`,
      [
        [
          translate("ok"),
          () => ((state.decor[e - 1] = i), saveGame(), refreshUI(), !0),
        ],
      ],
      s,
      `station_${e}`,
    ));
}
function pi() {
  const e = Fs();
  if (e < 1) return;
  const n = document.createElement("div");
  ((n.className = "win"), n.appendChild(kt(e, state.decor, 180)));
  const o = getLanguage() === "ru";
  showModal(
    e >= 5
      ? o
        ? "Станция готова! Нажми на полосу цели, чтобы запустить её."
        : "The station is ready! Tap the goal bar to launch it."
      : o
        ? `Твоя станция: этап ${e} из 5`
        : `Your station: stage ${e} of 5`,
    [[translate("ok"), () => !0]],
    n,
  );
}
g.stationImg.onclick = (e) => {
  (e.stopPropagation(), pi());
};
let ue = 0,
  Ro = 0;
function gi(e) {
  const n = performance.now();
  if (((ue = n - Ro < 2e3 ? ue + 1 : 1), (Ro = n), ue < 2)) return;
  const o = Math.ceil(Math.max(5, incomePerSecond()) * ue);
  if (
    ((state.coins += o),
    J(
      e,
      `${getLanguage() === "ru" ? "Комбо" : "Combo"} x${ue}! +${D(o)}`,
      ue >= 4 ? "#f6c" : "#7cf",
    ),
    ue >= 3)
  ) {
    const [s, a] = se(e);
    Z(s, a, 10 + ue * 4, ["#7cf", "#f6c", "#fc3"]);
  }
  (ue === 5 && x.bell(), ue === 3 && ft("combo", "combo_2", "combo_3"));
}
async function Vs(e = 0) {
  (Rs(), es(), E("m3_intro"));
  const n = Math.ceil(
      Math.max(100, Ct() * 0.6, spawnPrice(state.scanner, state.bought)),
    ),
    o = await ya(
      {
        merge: (c) => x.merge(c),
        click: () => x.click(),
        spend: (c) =>
          state.coins < c ? !1 : ((state.coins -= c), x.coin(), !0),
        coins: () => state.coins,
        say: (c) => E(c),
        bomb: () => ft("m3_bomb_1", "m3_bomb_2"),
        special: () => {
          state.tips.includes("m3_bombs") ||
            (state.tips.push("m3_bombs"), E("m3_bombs_intro"));
        },
      },
      {
        extraSec: e,
        unlocked: state.m3lv,
        unit: n,
        best: state.m3best,
        top: oa,
        board: sa() ? () => ra(state.m3best) : void 0,
      },
    );
  if ((ht(), qn(), !o)) return (refreshUI(), !1);
  const { score: s, level: a } = o,
    r = Et[a - 1];
  (Ht(Math.floor(s * Dt.m3)),
    s > state.m3best && ((state.m3best = s), na(s)),
    trackEvent("m3_round", {
      level: a,
      score: s,
    }));
  const i = a === state.m3lv && a < Et.length && s >= pa(a + 1);
  i && state.m3lv++;
  const f = Math.ceil(((Math.max(50, Ct()) * s) / 20) * r.mult),
    u = Math.min(8, Math.floor(s / 40));
  (z("match"), F(i ? "m3_unlock" : "m3_done"));
  const b = getLanguage() === "ru";
  return (
    await showModal(
      `${b ? "Шлюз чист! Очки" : "Airlock clean! Score"}: ${s}
🪙 ${D(f)}${u ? `  🔩 ${u}` : ""}${
        state.m3lv > a
          ? `
${b ? "🔓 Открыт новый уровень!" : "🔓 New level unlocked!"}`
          : ""
      }`,
      [[translate("take"), () => !0]],
    ),
    Re(f),
    (state.parts += u),
    saveGame(),
    refreshUI(),
    !0
  );
}
const yi = 4 * 3600 * 1e3,
  _n = () => state.cargoAt > 0 && Date.now() >= state.cargoAt;
function bi() {
  return {
    coins: Math.ceil(Math.max(100, baseIncome() * incomeMultiplier()) * 1200),
    parts: 2 + Math.floor(state.ship / 2),
    star: Math.random() < 0.1,
  };
}
function wi() {
  const e = state.merges >= is && state.welcomed;
  ((g.orders.hidden = !e),
    e &&
      (!state.tips.includes("orders") &&
        g.modal.hidden &&
        (state.tips.push("orders"), E("orders_intro")),
      (g.orders.innerHTML = ""),
      state.orders.forEach((n, o) => {
        const s = document.createElement("div");
        if (((s.className = "order"), !n)) {
          (s.classList.add("wait"),
            (s.textContent = "⏳"),
            g.orders.appendChild(s));
          return;
        }
        const a = readyOrder(n);
        (s.classList.toggle("ready", a),
          (s.innerHTML = `<img src="${Be(n.lvl)}" alt=""><span>${n.double ? "×2 · " : ""}🪙 ${D(payout(n))}${paysPart(n) ? " 🔩" : ""}</span>`),
          (s.onclick = () => ki(o)),
          g.orders.appendChild(s));
      })));
}
let ct = "";
function Mi() {
  const e = `${state.merges >= is}|${state.orders.map((n) => (n ? `${n.lvl}${paysPart(n)}${quantity(n)}${readyOrder(n)}` : "-")).join(",")}|${D(state.orders[0] ? jn(state.orders[0]) : 0)}`;
  e !== ct && ((ct = e), wi());
}
function ki(e) {
  const n = state.orders[e];
  if (!n) return;
  const o = state.grid.indexOf(n.lvl);
  if (!readyOrder(n)) {
    (J(
      Math.floor((COLUMNS * ROWS) / 2),
      (getLanguage() === "ru" ? "Нужно: " : "Need: ") +
        itemName(n.lvl) +
        " " +
        stock(n) +
        "/" +
        quantity(n),
      "#7cf",
    ),
      x.click(),
      E("order_need"));
    return;
  }
  const [s, a] = se(o);
  if (n.double) {
    state.grid[state.grid.lastIndexOf(n.lvl)] = 0;
    Ea(n.lvl);
  }
  ((state.grid[o] = 0),
    Z(s, a, 20, ["#fc3", "#fff", "#7f7"]),
    Re(payout(n)),
    paysPart(n) && (state.parts++, J(o, "+1 🔩", "#7cf")),
    Ea(n.lvl),
    (state.orders[e] = null),
    state.orders.every((r) => !r) &&
      (state.orderAt = Math.min(state.orderAt, state.merges + 5)),
    It(),
    state.week.orders++,
    state.deliveries++,
    z("order"),
    Ht(Dt.order),
    x.buy(),
    ft("order_done", "order_done_2", "order_done_3"),
    saveGame(),
    refreshUI(),
    (ct = ""));
}
function vi(e) {
  const n = getLanguage() === "ru",
    o = state.tips.filter((a) => a.startsWith("gold_pop")).length;
  if ((Tt(g.albumBtn, 12), o >= 3)) return;
  state.tips.push("gold_pop" + o);
  const s = document.createElement("div");
  ((s.className = "gstick"),
    (s.innerHTML = `<img src="${Be(e)}" alt="">`),
    setTimeout(() => {
      (F("gold_where"),
        showModal(
          n
            ? `✨ Золотая наклейка: ${itemName(e)}!
Она редкая и выпадает случайно при слиянии. Наклейка уже лежит в АЛЬБОМЕ: нажми мигающую кнопку ✨ вверху экрана и найди золотую рамку. Соберёшь весь набор (Мелочь, Техника, Сокровища) — получишь награду, а за полный альбом: доход навсегда больше и золотой Болтик.`
            : `✨ Golden sticker: ${itemName(e)}!
Rare, drops randomly on merges. It's already in your ALBUM: tap the blinking ✨ button at the top and look for the golden frame. Finish a set (Small stuff, Machinery, Treasures) for a reward; a full album gives a permanent income boost and a golden Bolty.`,
          [
            [
              n ? "Открыть альбом" : "Open album",
              () => (setTimeout(Xn, 60), !0),
            ],
            [translate("ok"), () => !0],
          ],
          s,
        ));
    }, 900));
}
function Qn(e, n, o = 1) {
  const s = getLanguage() === "ru",
    a = Pa(e);
  if (a.got) {
    const [r, i] = se(n);
    (Z(r, i, 40, ["#ffd54f", "#fff", "#fc3"]),
      J(
        n,
        s
          ? `✨ Золотая наклейка: ${itemName(e)}!`
          : `✨ Golden sticker: ${itemName(e)}!`,
        "#ffd54f",
      ),
      (state.coins += Math.ceil(Math.max(30, incomePerSecond() * 60))),
      x.find(),
      ft("gold_found_1", "gold_found_2"),
      a.set ? _i(a.set) : vi(e));
  }
  ((state.merges === 1 || state.merges === 10 || state.merges === 50) &&
    trackEvent(
      "merges",
      {
        n: state.merges,
      },
      !0,
    ),
    Ht(Dt.merge * o),
    Ha(e * o) && $i());
}
const Ys = (e) =>
  Math.ceil(Math.max(100, baseIncome() * incomeMultiplier() * 60 * e));
function Jn(e) {
  const n = e.coinsMin ? Ys(e.coinsMin) : 0,
    o = ja(e, D(n), getLanguage() === "ru");
  return (n && Re(n), o);
}
function _i(e) {
  const n = getLanguage() === "ru",
    o = Jn(e.reward),
    s = bs();
  (F(s ? "album_full" : "album_set"),
    showModal(
      `${n ? `Набор золотых наклеек «${e.ru}» собран!` : `Golden set «${e.en}» complete!`}
${o}${
        s
          ? `
${n ? "🏆 Альбом локации собран: +10% дохода навсегда и золотой корпус для Болтика!" : "🏆 Location album complete: +10% income forever and a golden body for Bolty!"}`
          : ""
      }`,
      [[translate("ok"), () => !0]],
    ),
    saveGame(),
    refreshUI());
}
function $i() {
  trackEvent("boss_down");
  const e = getLanguage() === "ru",
    n = {
      ...Da,
      star: Math.random() < qa ? 1 : 0,
    },
    o = canvas.width / pixelRatio;
  (Z(o / 2, 40, 60, ["#f93", "#fc3", "#fff"]), x.fanfare(), Ht(Dt.boss));
  const s = Jn(n);
  (F("boss_down"),
    showModal(
      `${e ? "☄️ Астероид дня разбит!" : "☄️ Asteroid of the day smashed!"}
${s}`,
      [[translate("take"), () => !0]],
    ),
    saveGame(),
    refreshUI());
}
function Si() {
  const e = getLanguage() === "ru",
    n = Math.max(0, Ee - state.boss.dmg);
  showModal(
    e
      ? `☄️ Астероид дня! Каждое слияние бьёт по нему: чем выше уровень нового предмета, тем сильнее удар. Осталось прочности: ${n} из ${Ee}.
Награда: монеты, детали 🔩, массовые слияния ⚡ и, если повезёт, звезда.`
      : `☄️ Asteroid of the day! Every merge hits it: the higher the new item, the harder the hit. Left: ${n} of ${Ee}.
Reward: coins, parts 🔩, mass merges ⚡ and maybe a star.`,
    [[translate("ok"), () => !0]],
  );
}
function Ks() {
  qt();
  const e = getLanguage() === "ru",
    n = document.createElement("div");
  n.className = "tiers";
  const o = () => {
    ((n.innerHTML = ""),
      Lt.forEach((s, a) => {
        const r = document.createElement("button"),
          i = a < state.event.got,
          f = a === state.event.got && state.event.pts >= s.pts,
          u = s.reward,
          b = [
            u.coinsMin ? `🪙 ${D(Ys(u.coinsMin))}` : "",
            u.mass ? `⚡ ${u.mass}` : "",
            u.parts ? `🔩 ${u.parts}` : "",
            u.shield ? `🛡 ${u.shield}` : "",
            u.star ? `⭐ ${u.star}` : "",
          ]
            .filter(Boolean)
            .join(" ");
        ((r.textContent = `${i ? "✔" : f ? (e ? "Забрать" : "Claim") : `${Math.min(state.event.pts, s.pts)}/${s.pts} ☄️`} · ${b}`),
          r.classList.toggle("ok", f),
          r.classList.toggle("got", i),
          (r.onclick = () => {
            const c = Ga();
            c &&
              (Jn(c),
              x.fanfare(),
              E("event_tier"),
              saveGame(),
              refreshUI(),
              o());
          }),
          n.appendChild(r));
      }));
  };
  (o(),
    showModal(
      e
        ? `☄️ Метеоритный дождь! Ещё ${Eo()} ч. Собирай ☄️: слияние +1, заказ +5, астероид дня +50, «Чистка шлюза» +1 за 10 очков.`
        : `☄️ Meteor shower! ${Eo()} h left. Collect ☄️: merge +1, order +5, asteroid of the day +50, «Airlock cleanup» +1 per 10 points.`,
      [[translate("close"), () => !0]],
      n,
    ));
}
function Xs(e) {
  state.outfit.hat === "glasses" &&
    ((state.outfit.hat = ""), (state.outfit.face = "glasses"));
  const n = (a) =>
    hn.find((r) => r.id === state.outfit[a] && r.kind === a && He(r));
  ["hat", "face", "neck"].forEach((a) => {
    var r;
    e.querySelector(".bo." + a).textContent =
      ((r = n(a)) == null ? void 0 : r.icon) ?? "";
  });
  const o = hn.find((a) => a.id === state.outfit.color && He(a)),
    s = e.querySelector("img");
  s.style.filter = o
    ? o.id === "gold"
      ? "sepia(1) saturate(3) hue-rotate(-12deg) brightness(1.1)"
      : `hue-rotate(${o.hue}deg)`
    : "";
}
function Qs() {
  Xs(g.bolty);
}

// src/wardrobe-dialogs.js
function showWardrobe() {
  const e = getLanguage() === "ru";
  state.tips.includes("wardrobe") ||
    (state.tips.push("wardrobe"), F("wardrobe_intro2"));
  const n = document.createElement("div");
  n.className = "wardrobe";
  const o = document.createElement("div");
  ((o.className = "bprev"),
    (o.innerHTML =
      '<div class="bbox"><img src="sprites/bolty.png" alt=""><span class="bo hat"></span><span class="bo face"></span><span class="bo neck"></span></div>'));
  const s = document.createElement("div");
  ((s.className = "wstatus"),
    (s.textContent = e
      ? "Можно надеть сразу несколько вещей: по одной на голову, лицо, шею и цвет корпуса. Купленное остаётся навсегда — менять можно бесплатно."
      : "Wear several things at once: one for head, face, neck and body color. What you buy stays yours forever — swapping is free."));
  const a = i(),
    r = document.createElement("div");
  r.className = "wgrid";
  function i() {
    const u = document.createElement("div");
    return ((u.className = "whead"), u);
  }
  const f = () => {
    ((a.textContent = e
      ? `🔩 Детали: ${state.parts}   ⭐ Звёзды: ${state.stars}`
      : `🔩 Parts: ${state.parts}   ⭐ Stars: ${state.stars}`),
      Xs(o),
      (r.innerHTML = ""),
      Na.forEach((u) => {
        const b = hn.filter(
          (h) => h.kind === u.id && (!h.ny || ws(h) || He(h)),
        );
        if (!b.length) return;
        r.insertAdjacentHTML("beforeend", `<h4>${u[getLanguage()]}</h4>`);
        const c = document.createElement("div");
        ((c.className = "wrow"),
          b.forEach((h) => {
            const k = document.createElement("button"),
              L = He(h),
              R = Ms(h),
              G = h.album
                ? e
                  ? "за альбом"
                  : "album"
                : h.ny
                  ? e
                    ? "праздник"
                    : "holiday"
                  : h.stars
                    ? `⭐ ${h.stars}`
                    : `🔩 ${h.parts}`,
              q = L
                ? R
                  ? e
                    ? "✓ Надето · снять"
                    : "✓ Worn · remove"
                  : e
                    ? "Надеть"
                    : "Wear"
                : (e ? "Купить " : "Buy ") + G;
            ((k.innerHTML = `<b>${h.icon}</b>${h[getLanguage()]}<br><span class="act ${L ? "own" : "buy"}">${q}</span>`),
              k.classList.toggle("on", R),
              k.classList.toggle(
                "no",
                !L &&
                  (h.album ||
                    h.ny ||
                    (h.parts ?? 0) > state.parts ||
                    (h.stars ?? 0) > state.stars),
              ),
              (k.onclick = () => {
                if (L)
                  (xo(h),
                    x.click(),
                    (s.textContent = R
                      ? e
                        ? `Снято: ${h.ru}. Она осталась у тебя.`
                        : `Removed: ${h.en}. You still own it.`
                      : e
                        ? `Надето: ${h.ru} (бесплатно).`
                        : `Worn: ${h.en} (free).`));
                else {
                  if (!Oa(h)) {
                    (x.click(),
                      (s.textContent = h.album
                        ? e
                          ? "Эта вещь — награда за полный альбом наклеек."
                          : "This one is the reward for a full sticker album."
                        : e
                          ? "Не хватает деталей или звёзд."
                          : "Not enough parts or stars."));
                    return;
                  }
                  (x.buy(),
                    E("outfit_new"),
                    xo(h),
                    (s.textContent = e
                      ? `Куплено и надето: ${h.ru}. Остальные вещи остались на Болтике.`
                      : `Bought and worn: ${h.en}. The rest stays on Bolty.`));
                }
                (Qs(), saveGame(), refreshUI(), f());
              }),
              c.appendChild(k));
          }),
          r.appendChild(c));
      }));
  };
  (f(),
    n.append(a, o, s, r),
    showModal(
      e ? "Гардероб Болтика" : "Bolty's wardrobe",
      [[translate("close"), () => !0]],
      n,
    ));
}
let zn = !1;
async function Js() {
  const e = getLanguage() === "ru",
    n = ts() && !state.tips.includes("shortcut_rewarded");
  return (await ta())
    ? (trackEvent("shortcut_accepted"),
      n &&
        (state.tips.push("shortcut_rewarded"),
        addShields(1),
        (state.parts += 3),
        J(Math.floor((COLUMNS * ROWS) / 2), "+🛡 1  +🔩 3", "#7cf"),
        x.fanfare()),
      saveGame(),
      refreshUI(),
      !0)
    : !1;
}
function Ei() {
  (state.tips.push("shortcut"), saveGame(), (Wt = performance.now()));
  const e = getLanguage() === "ru",
    n = ts() && !state.tips.includes("shortcut_rewarded"),
    o = document.createElement("div");
  ((o.className = "win"),
    (o.innerHTML = '<img src="sprites/bolty.png" alt="" style="width:110px">'),
    showModal(
      (e
        ? "Добавь игру на рабочий стол или в избранное, чтобы Болтик не потерялся!"
        : "Add the game to your home screen or favourites so Bolty does not get lost!") +
        (n
          ? e
            ? `
Награда: 🛡 щит серии и 🔩 3 детали.`
            : `
Reward: 🛡 a streak shield and 🔩 3 parts.`
          : ""),
      [
        [e ? "📌 Добавить" : "📌 Add", async () => (await Js(), !0)],
        [translate("later"), () => !0],
      ],
      o,
      "shortcut_ask",
    ));
}
function zs() {
  if (state.ship)
    state.magnetCharge = Math.min(chargeLimit(), state.magnetCharge + 1);
  (state.chestLeft > 0 && state.grid.includes(Te) && state.chestLeft--,
    xa() && (ct = ""),
    state.merges >= state.chestAt &&
      !lt &&
      ((state.chestAt = state.merges + cs + ka), Zs(Te)));
}
function Zs(e) {
  if (state.grid.includes(e)) return;
  const n = emptyCells();
  if (n.length < 2) return;
  const o = n[Math.floor(Math.random() * n.length)];
  if (
    ((state.grid[o] = e),
    me.set(o, performance.now()),
    g.modal.hidden && E(e === Te ? "chest_drop" : "rock_drop"),
    e === Te)
  )
    state.chestLeft = cs;
  else {
    Ze = 0;
    const [s, a] = se(o);
    Z(s, a, 20, ["#f93", "#fc3", "#fff"]);
  }
  (x.parcel(), saveGame());
}
function Li(e) {
  if (state.chestLeft > 0) {
    J(
      e,
      getLanguage() === "ru"
        ? `Ещё ${state.chestLeft} слияний`
        : `${state.chestLeft} more merges`,
      "#7cf",
    );
    return;
  }
  const n = Math.random(),
    o = getLanguage() === "ru",
    [s, a] = se(e);
  Z(s, a, 30, ["#fc3", "#fff", "#c8f"]);
  let r = "chest_open";
  if (n < 0.4)
    ((state.grid[e] = 0),
      (state.mass += 2),
      J(e, o ? "⚡ 2 массовых слияния!" : "⚡ 2 mass merges!", "#f6c"),
      state.tips.includes("chest_mass") ||
        (state.tips.push("chest_mass"), (r = "chest_mass")));
  else if (n < 0.65) {
    state.grid[e] = 0;
    const i = 2 + Math.floor(state.ship / 2);
    ((state.parts += i), J(e, `+${i} 🔩`, "#7cf"));
  } else if (n < 0.85)
    ((state.grid[e] = 0),
      (state.boostUntil = Math.max(Date.now(), state.boostUntil) + 5 * 6e4),
      J(e, o ? "⏩ x2 на 5 мин!" : "⏩ x2 for 5 min!", "#fc3"));
  else {
    const i = Math.min(state.maxLevel, La() + 2);
    ((state.grid[e] = i),
      J(e, `${o ? "Редкая: " : "Rare: "}${itemName(i)}`, "#fff"));
  }
  (me.set(e, performance.now()),
    z("chest"),
    x.find(),
    E(r),
    saveGame(),
    refreshUI());
}
function Ci(e) {
  (Ze++, (Is = performance.now() + 200));
  const [n, o] = se(e);
  (Z(n, o, 8, ["#aaa", "#fc3"]),
    x.click(),
    !(Ze < _a) &&
      ((Ze = 0),
      (state.grid[e] = 0),
      Z(n, o, 30, ["#f93", "#fc3", "#fff"]),
      Re(Math.ceil(Math.max(30, Math.max(incomePerSecond(), 1) * $a))),
      Math.random() < 0.25 && (state.parts++, J(e, "+1 🔩", "#7cf")),
      z("rock"),
      E("rock_break"),
      saveGame(),
      refreshUI()));
}
function Ti() {
  (Nt(),
    state.tips.includes("quests") ||
      (state.tips.push("quests"), F("quests_intro")));
  const e = getLanguage() === "ru",
    n = document.createElement("div");
  n.className = "quests";
  const o = () => {
    ((n.innerHTML = ""),
      state.quests.ids.forEach((q, Q) => {
        const $e = document.createElement("button"),
          pe = state.quests.claimed[Q],
          ge = Dn(Q);
        (($e.textContent = `${qr(Q)}
${pe ? "✔" : ge ? `${e ? "Забрать" : "Claim"} 🔩 ${QUEST_PARTS} + 🪙` : `${Math.min(state.quests.prog[Q], go(Q))}/${go(Q)}`}`),
          $e.classList.toggle("no", !ge && !pe),
          $e.classList.toggle("got", pe),
          ($e.onclick = () => {
            Hr(Q) &&
              ((state.coins += Math.max(
                100,
                Math.ceil(incomePerSecond() * 60),
              )),
              x.coin(),
              E("quest_claim"),
              saveGame(),
              refreshUI(),
              o());
          }),
          n.appendChild($e));
      }));
    const s = state.quests.claimed.every(Boolean),
      a = document.createElement("button");
    ((a.textContent = state.quests.bonus
      ? e
        ? "Все задания выполнены ✔"
        : "All done ✔"
      : `${e ? "Все три: бонус" : "All three: bonus"} 🔩 ${BONUS_PARTS} + x2 ${BONUS_MINUTES} ${e ? "мин" : "min"}`),
      a.classList.toggle("no", !s && !state.quests.bonus),
      a.classList.toggle("got", state.quests.bonus),
      (a.onclick = () => {
        Gr() && (x.fanfare(), E("quests_all"), saveGame(), refreshUI(), o());
      }),
      n.appendChild(a),
      It());
    const r = document.createElement("button");
    ((r.textContent = state.week.claimed
      ? e
        ? "Цель недели выполнена ✔"
        : "Weekly goal done ✔"
      : `${e ? "Цель недели: заказы" : "Weekly: orders"} ${Math.min(state.week.orders, un)}/${un}
⭐ ${dn} + 🔩 ${ls} + 🛡 1`),
      r.classList.toggle("no", !fs() && !state.week.claimed),
      r.classList.toggle("got", state.week.claimed),
      (r.onclick = () => {
        Ca() &&
          (addShields(1),
          x.fanfare(),
          E("week_done"),
          saveGame(),
          refreshUI(),
          o());
      }),
      n.appendChild(r));
    const i = document.createElement("button"),
      f = state.m3day !== Ie();
    ((i.textContent = `🧹 ${e ? "Чистка шлюза: три в ряд, 4 уровня" : "Airlock cleanup: match-3, 4 levels"}
${f ? (e ? "Бесплатно раз в день" : "Free once a day") : e ? "▶ ещё раз за рекламу" : "▶ again for an ad"}`),
      (i.onclick = async () => {
        if (!f && !(await We())) return;
        const q = state.m3day;
        ((state.m3day = Ie()),
          saveGame(),
          g.modalBtns.querySelector("button").click(),
          Vs().then((Q) => {
            Q || ((state.m3day = q), saveGame());
          }));
      }),
      n.appendChild(i));
    const u = document.createElement("div");
    u.className = "ship";
    const b = shipStages
      .map((q, Q) => `${Q < state.ship ? "✅" : "▫️"} ${q[getLanguage()]}`)
      .join(" · ");
    u.innerHTML = `<div style="font-size:48px">🚀</div><div>${e ? "Корабль" : "Ship"}: ${state.ship}/${an} · +${Math.round(state.ship * SHIP_BONUS * 100)}% ${e ? "к доходу" : "income"}</div><div style="font-size:11px;opacity:.7;margin:4px 0">${b}</div>`;
    const perk = document.createElement("div");
    perk.className = "perk";
    const required = state.ship ? chargeLimit() : 8;
    perk.textContent = e
      ? (state.ship ? "" : "Каркас откроет заряд. ") +
        required +
        " слияний → пара за цену одного притяжения, на уровень выше магнита в пределах открытых предметов. Двойной заказ меняет пару на монеты и деталь." +
        (state.ship < an
          ? " Этап: +8% к базовому доходу" +
            (state.ship ? ", заряд на 1 ход быстрее." : ".")
          : "")
      : (state.ship ? "" : "Build the frame to charge. ") +
        required +
        " merges → pull a pair for the price of one, one level above magnet if discovered. Double orders trade a pair for coins and a part." +
        (state.ship < an
          ? " Stage: +8% of base income" +
            (state.ship ? ", charge one move faster." : ".")
          : "");
    u.appendChild(perk);
    const c = document.createElement("button"),
      h = state.ship >= an;
    ((c.textContent = h
      ? e
        ? "Корабль готов!"
        : "Ship ready!"
      : `${e ? "Улучшить" : "Upgrade"}: ${shipStages[state.ship][getLanguage()]}
🔩 ${state.parts} / ${nextShipCost()}`),
      c.classList.toggle("no", h || state.parts < nextShipCost()),
      (c.onclick = () => {
        jr() && (x.fanfare(), E("ship_up"), saveGame(), refreshUI(), o());
      }),
      u.appendChild(c));
    const k = document.createElement("button"),
      L = Ls(),
      R = Cs();
    ((k.textContent =
      L > 0
        ? `${e ? "Купить деталь" : "Buy a part"} 🔩 1 · 🪙 ${D(R)}
${e ? `сегодня ещё ${L}` : `${L} left today`}`
        : e
          ? "Детали за монеты — завтра снова"
          : "Parts for coins — again tomorrow"),
      (k.hidden = h),
      k.classList.toggle("no", L <= 0 || state.coins < R),
      (k.onclick = () => {
        Ja() && (x.buy(), E("parts_buy"), saveGame(), refreshUI(), o());
      }),
      u.appendChild(k));
    const G = document.createElement("button");
    if (!state.cargoAt)
      G.textContent = e
        ? "📦 Отправить в грузовой рейс (4 ч)"
        : "📦 Send on a cargo run (4 h)";
    else if (_n())
      G.textContent = e
        ? "📦 Корабль вернулся! Забрать груз"
        : "📦 Ship is back! Collect cargo";
    else {
      const q = Math.ceil((state.cargoAt - Date.now()) / 6e4);
      ((G.textContent = `📦 ${e ? "В рейсе ещё" : "Back in"} ${Math.floor(q / 60)}:${String(q % 60).padStart(2, "0")}`),
        G.classList.add("no"));
    }
    ((G.onclick = () => {
      if (!state.cargoAt) {
        ((state.cargoAt = Date.now() + yi),
          z("cargo"),
          x.pull(),
          E("cargo_go"),
          saveGame(),
          o());
        return;
      }
      if (!_n()) return;
      const q = bi();
      ((state.cargoAt = 0),
        Re(q.coins),
        (state.parts += q.parts),
        q.star && (state.stars++, state.starsEarned++),
        (g.modalText.textContent = `${e ? "Груз" : "Cargo"}: 🪙 ${D(q.coins)} 🔩 ${q.parts}${q.star ? " ⭐ 1" : ""}`),
        x.fanfare(),
        E("cargo_back"),
        saveGame(),
        refreshUI(),
        o());
    }),
      u.appendChild(G),
      n.appendChild(u));
  };
  (o(),
    showModal(
      e ? "Задания дня" : "Daily quests",
      [[translate("close"), () => !0]],
      n,
    ));
}
const Ie = (e = new Date()) =>
  `${e.getFullYear()}-${e.getMonth() + 1}-${e.getDate()}`;
async function Ai() {
  const e = Ie();
  if (state.daily.last === e) return;
  const n = new Date();
  n.setDate(n.getDate() - 1);
  const o = state.daily.last === "",
    a =
      [2, 3].some((h) => {
        const k = new Date();
        return (k.setDate(k.getDate() - h), state.daily.last === Ie(k));
      }) && state.shields > 0;
  if (
    (a && state.shields--,
    (state.daily.day =
      state.daily.last === Ie(n) || a ? (state.daily.day + 1) % 7 : 0),
    (state.daily.last = e),
    saveGame(),
    o)
  ) {
    ((state.daily.day = -1), saveGame());
    return;
  }
  const r = mo[state.daily.day],
    i = r.c ? Math.max(50, Math.ceil(Math.max(incomePerSecond(), 1) * r.c)) : 0,
    f = document.createElement("div");
  ((f.className = "daily"),
    mo.forEach((h, k) =>
      f.insertAdjacentHTML(
        "beforeend",
        `<div class="${k === state.daily.day ? "now" : k < state.daily.day ? "done" : ""}">${k + 1}<br>${h.s ? "⭐" : h.b ? "x2" : "🪙"}</div>`,
      ),
    ));
  const u = r.s
      ? translate("dailyStar", r.s)
      : r.b
        ? translate("dailyBoost", r.b)
        : translate("dailyCoins", D(i)),
    b = getLanguage() === "ru",
    c = `
${a ? (b ? "🛡 Щит сохранил твою серию! " : "🛡 A shield saved your streak! ") : ""}🛡 ${state.shields}/${ms}`;
  (F(a ? "streak_saved" : `daily_${state.daily.day + 1}`),
    await showModal(
      `${translate("dailyTitle", state.daily.day + 1)}
${u}${c}`,
      [
        [
          translate("take"),
          () => (
            r.c && (state.coins += i),
            r.b &&
              (state.boostUntil =
                Math.max(Date.now(), state.boostUntil) + r.b * 6e4),
            r.s && ((state.stars += r.s), (state.starsEarned += r.s)),
            x.coin(),
            saveGame(),
            refreshUI(),
            !0
          ),
        ],
      ],
      f,
    ));
}
function Bi() {
  if (state.grid.includes(De)) return;
  const e = emptyCells();
  if (!e.length) return;
  const n = e[Math.floor(Math.random() * e.length)];
  ((state.grid[n] = De), me.set(n, performance.now()), x.parcel());
}
let $n = !1;
const Ri = {
    coins: "💰",
    storm: "🧲",
    party: "🎆",
    match: "🧹",
  },
  Ct = () => Math.max(incomePerSecond(), 1) * 60;
async function Pi(e) {
  if (state.grid[e] !== De) return;
  ((state.grid[e] = 0), z("parcel"), x.parcel(), saveGame());
  const n = Math.random() * 100;
  let o = n < 30 ? "coins" : n < 60 ? "storm" : n < 80 ? "party" : "match";
  o === "storm" && !tr(1).length && (o = "coins");
  const s = document.createElement("div");
  ((s.className = "win"),
    (s.innerHTML = `<div style="font-size:72px">${Ri[o]}</div>`),
    (At = `surprise_${o}`),
    ($n = !0));
  let a = !1;
  (await showModal(
    translate(`sur_${o}`),
    [
      [translate("more"), async () => ((a = await We()), !0), "ad"],
      [translate("take"), () => !0],
    ],
    s,
  ),
    o === "coins"
      ? Re(Math.ceil(Math.max(50, 2 * Ct()) * (a ? 3 : 1)))
      : o === "storm"
        ? await Ni(a ? 6 : 2)
        : o === "match"
          ? await Vs(a ? 20 : 0)
          : Oi(a),
    saveGame(),
    refreshUI());
}

// src/effects.js
const Oe = [],
  Xe = [],
  vt = [],
  J = (e, n, o = "#fc3") => {
    const [s, a] = se(e);
    vt.push({
      x: s,
      y: a,
      text: n,
      color: o,
      t0: performance.now(),
    });
  },
  _t = new Image();
_t.src = "sprites/coin.png";
const $t = new Image();
$t.src = "sprites/item_09.png";
let we = 0,
  je = 0,
  lt = !1,
  Zn = 0,
  er = 0,
  Sn = 0;
const xn = [],
  se = (e) => [
    offsetX + ((e % COLUMNS) + 0.5) * cellSize,
    offsetY + (Math.floor(e / COLUMNS) + 0.5) * cellSize,
  ];
function Re(e) {
  const n = canvas.width / pixelRatio,
    o = 20 + Math.floor(Math.random() * 21);
  for (let s = 0; s < o; s++)
    Oe.push({
      x: Math.random() * n,
      y: -20 - Math.random() * 200,
      vx: 0,
      vy: 150 + Math.random() * 150,
      life: 0,
      max: 2.2,
      color: "",
      size: 22 + Math.random() * 12,
      kind: "coin",
    });
  ((we += e), (je = Math.max(je, we / 2)), x.coin());
}
function Z(e, n, o = 14, s = ["#7cf", "#fff", "#fc3"]) {
  for (let a = 0; a < o; a++) {
    const r = Math.random() * Math.PI * 2,
      i = 60 + Math.random() * 180;
    Oe.push({
      x: e,
      y: n,
      vx: Math.cos(r) * i,
      vy: Math.sin(r) * i,
      life: 0,
      max: 0.5 + Math.random() * 0.6,
      color: s[a % s.length],
      size: 2 + Math.random() * 3,
      kind: "spark",
    });
  }
}
function tr(e) {
  const n = new Map();
  state.grid.forEach((s, a) => {
    s && s !== De && s < state.maxLevel && n.set(s, [...(n.get(s) || []), a]);
  });
  const o = [];
  return (
    [...n.keys()]
      .sort((s, a) => a - s)
      .forEach((s) => {
        const a = n.get(s);
        for (let r = 0; r + 1 < a.length && o.length < e; r += 2)
          o.push([a[r], a[r + 1]]);
      }),
    o
  );
}
async function Ni(e) {
  lt = !0;
  for (const [n, o] of tr(e)) {
    const s = state.grid[n];
    if (!s || state.grid[o] !== s || (I && (I.from === n || I.from === o)))
      continue;
    const [a, r] = se(n),
      [i, f] = se(o);
    ((state.grid[n] = 0),
      xn.push({
        lvl: s,
        x0: a,
        y0: r,
        x1: i,
        y1: f,
        t0: performance.now(),
        dur: 300,
      }),
      Z(a, r, 8),
      await new Promise((u) => setTimeout(u, 300)),
      (state.grid[o] = s + 1),
      me.set(o, performance.now()),
      Z(i, f, 18),
      x.merge(s + 1),
      state.merges++,
      z("merge"),
      zs(),
      Qn(s + 1, o),
      xn.shift(),
      refreshUI());
  }
  ((lt = !1), saveGame());
}
function Oi(e) {
  const n = performance.now();
  ((er = n),
    (Zn = n + 3e4),
    (Sn = n + 300),
    (we += Math.ceil(Ct() * (e ? 3 : 1))),
    (je = Math.max(je, we / 2)),
    e && (state.boostUntil = Math.max(Date.now(), state.boostUntil) + 3e4));
}
const nr = () => performance.now() < Zn;
function Ii(e, n) {
  const o = canvas.width / pixelRatio,
    s = canvas.height / pixelRatio;
  if (e < Zn) {
    if (e >= Sn) {
      Sn = e + 1500;
      const f = Math.floor(Math.random() * 360);
      (Z(
        o * (0.2 + Math.random() * 0.6),
        s * (0.15 + Math.random() * 0.35),
        40,
        [`hsl(${f} 100% 65%)`, `hsl(${(f + 40) % 360} 100% 70%)`, "#fff"],
      ),
        x.bell());
    }
    Math.random() < n * 0.4 &&
      Oe.push({
        x: Math.random() * o,
        y: -10,
        vx: -200,
        vy: 260,
        life: 0,
        max: 1.6,
        color: "#fff",
        size: 2,
        kind: "meteor",
      });
    const a = (e - er) / 1e4,
      r = Math.floor(a),
      i = a - r;
    if (r < 3 && i < 0.8 && $t.complete && $t.naturalWidth) {
      const f = i / 0.8,
        u = r % 2 ? -1 : 1,
        b = u > 0 ? -60 + f * (o + 120) : o + 60 - f * (o + 120),
        c = s * (0.25 + 0.15 * r) + Math.sin(f * Math.PI * 4) * 30,
        h = cellSize * 1.2;
      (d.save(),
        d.translate(b, c),
        d.scale(u, 1),
        d.drawImage($t, -h / 2, -h / 2, h, h),
        d.restore());
    }
  }
  if (isHolidaySeason()) {
    (Xe.length < 60 &&
      Xe.push({
        x: Math.random() * o,
        y: -10,
        v: 20 + Math.random() * 40,
        r: 1 + Math.random() * 2.5,
        p: Math.random() * 6,
      }),
      (d.fillStyle = "#fffd"));
    for (let a = Xe.length - 1; a >= 0; a--) {
      const r = Xe[a];
      if (((r.y += r.v * n), (r.p += n), r.y > s + 10)) {
        Xe.splice(a, 1);
        continue;
      }
      (d.beginPath(),
        d.arc(r.x + Math.sin(r.p) * 12, r.y, r.r, 0, 7),
        d.fill());
    }
  }
  for (let a = vt.length - 1; a >= 0; a--) {
    const r = vt[a],
      i = (e - r.t0) / 1400;
    if (i >= 1) {
      vt.splice(a, 1);
      continue;
    }
    ((d.globalAlpha = 1 - i),
      (d.fillStyle = r.color),
      (d.font = `800 ${Math.round(cellSize * 0.28)}px system-ui`),
      (d.textAlign = "center"),
      (d.textBaseline = "middle"),
      (d.strokeStyle = "#000a"),
      (d.lineWidth = 4),
      d.strokeText(r.text, r.x, r.y - i * 50),
      d.fillText(r.text, r.x, r.y - i * 50),
      (d.globalAlpha = 1));
  }
  for (const a of xn) {
    const r = Math.min(1, (e - a.t0) / a.dur),
      i = r * r;
    vn(a.lvl, a.x0 + (a.x1 - a.x0) * i, a.y0 + (a.y1 - a.y0) * i, cellSize - 8);
  }
  for (let a = Oe.length - 1; a >= 0; a--) {
    const r = Oe[a];
    if (((r.life += n), r.life > r.max || r.y > s + 40)) {
      Oe.splice(a, 1);
      continue;
    }
    if (
      ((r.x += r.vx * n),
      (r.y += r.vy * n),
      r.kind === "spark" && (r.vy += 120 * n),
      r.kind === "coin")
    ) {
      ((r.vy += 200 * n),
        _t.complete && _t.naturalWidth
          ? d.drawImage(_t, r.x - r.size / 2, r.y - r.size / 2, r.size, r.size)
          : ((d.fillStyle = "#fc3"),
            d.beginPath(),
            d.arc(r.x, r.y, r.size / 2, 0, 7),
            d.fill()));
      continue;
    }
    ((d.globalAlpha = 1 - r.life / r.max),
      (d.strokeStyle = d.fillStyle = r.color),
      r.kind === "meteor"
        ? ((d.lineWidth = 2),
          d.beginPath(),
          d.moveTo(r.x, r.y),
          d.lineTo(r.x + 40, r.y - 52),
          d.stroke())
        : d.fillRect(r.x, r.y, r.size, r.size),
      (d.globalAlpha = 1));
  }
}
function Di() {
  const e = Ds();
  if (!e) return;
  const n = state.grid[e[0]];
  ((state.grid[e[0]] = 0),
    (state.grid[e[1]] = n + 1),
    me.set(e[1], performance.now()),
    x.merge(n + 1),
    Qn(n + 1, e[1]),
    n + 1 > state.maxLevel && Hs(n + 1));
}
let Wt = -1e9;
const qi = 45e3;
async function xe(e, n, o) {
  state.tips.includes(e) ||
    (state.tips.push(e),
    saveGame(),
    (Wt = performance.now()),
    trackEvent("tip", {
      key: e,
    }),
    await showModal(n, [[translate("ok"), () => !0]], o, e));
}
function Po() {
  const e = document.createElement("div");
  return (
    (e.className = "win"),
    (e.innerHTML = '<img src="sprites/trash.png" alt="" style="width:96px">'),
    e
  );
}
function or(e, n) {
  const o = document.createElement("div");
  return (
    (o.className = "win"),
    (o.innerHTML = `<img src="${Be(e)}" alt="" style="width:96px"><div>${n}</div>`),
    o
  );
}
function Hi() {
  const e = getLanguage() === "ru";
  state.tips.includes("piggy") || (state.tips.push("piggy"), F("piggy_intro"));
  const n = Ue(),
    o = xs(),
    s = state.noAds,
    a = document.createElement("div");
  ((a.className = "win"),
    (a.innerHTML = `<div style="font-size:64px">🐷</div><div style="height:10px;background:#0b1026;border-radius:5px;overflow:hidden;margin:6px 0"><div style="height:100%;width:${Math.min(100, (state.piggy / n) * 100)}%;background:#f6c"></div></div><div>🪙 ${D(state.piggy)} / ${D(n)}</div>`));
  const r = e
      ? `Копилка. Когда трюм полон (🪙 ${D(Ae())}), половина дохода падает сюда. ${o ? "Разбей её, и монеты твои!" : `Разбить можно с ${mn * 100}%.`}`
      : `Piggy bank. When the hold is full (🪙 ${D(Ae())}), half of your income drops in here. ${o ? "Break it and the coins are yours!" : `You can break it at ${mn * 100}%.`}`,
    i = [];
  (o &&
    i.push([
      s
        ? e
          ? "🔨 Разбить"
          : "🔨 Break it"
        : e
          ? "▶ Разбить за рекламу"
          : "▶ Break it for an ad",
      async () => {
        if (!s && !(await We())) return !1;
        trackEvent("piggy_break", {
          ad: s ? 0 : 1,
        });
        const f = Qa();
        return (
          Re(f),
          (Bn = !1),
          E("piggy_break"),
          saveGame(),
          refreshUI(),
          !0
        );
      },
    ]),
    i.push([translate(o ? "later" : "ok"), () => !0]),
    showModal(r, i, a));
}
async function Gi() {
  (state.tips.push("quests_hint"),
    state.tips.push("quests"),
    saveGame(),
    (Wt = performance.now()));
  const e = getLanguage() === "ru",
    n = document.createElement("div");
  ((n.className = "win"),
    (n.innerHTML = '<div style="font-size:64px">📋</div>'),
    En(12),
    await showModal(
      e
        ? "Задания дня! Каждый день — три новые цели (слей, притяни, выполни заказ). За них дают детали 🔩: из деталей строится корабль, он навсегда повышает доход и летает в грузовой рейс. Кнопка 📋 — вверху."
        : "Daily quests! Three new goals every day (merge, pull, complete an order). They give parts 🔩 to build the ship: permanent income bonus and cargo runs. The 📋 button is at the top.",
      [[translate("ok"), () => !0]],
      n,
      "quests_intro",
    ));
}
let No = 0;
function En(e = 8) {
  (g.questsBtn.classList.add("pulse"),
    clearTimeout(No),
    (No = window.setTimeout(
      () => g.questsBtn.classList.remove("pulse"),
      e * 1e3,
    )));
}
function Tt(e, n = 8) {
  (e.classList.add("pulse"),
    setTimeout(() => e.classList.remove("pulse"), n * 1e3));
}
async function sr() {
  ke.add("btn_scanner");
  const e = state.scanner + 1;
  (await xe(
    "magnet_why",
    translate("magnet_why"),
    or(e, translate("magnet_next", e, itemName(e))),
  ),
    await xe("magnet_how", translate("magnet_how")));
}
async function ji() {
  let e = 0;
  if (
    (F("reset_confirm"),
    await showModal(translate("resetQ"), [
      [translate("cancel"), () => !0, "safe"],
      [translate("next"), () => ((e = 1), !0), "gray"],
    ]),
    !e ||
      (F("reset_final"),
      await showModal(translate("resetFinal"), [
        [translate("cancel"), () => !0, "safe"],
        [translate("eraseAll"), () => ((e = 2), !0), "danger"],
      ]),
      e < 2))
  )
    return;
  const n = state.noAds;
  (Object.assign(state, initialState(), {
    noAds: n,
  }),
    saveGame(),
    ss(),
    setTimeout(() => location.reload(), 600));
}
function rr() {
  const e = document.createElement("div");
  return (
    (e.className = "toggles"),
    [
      ["voice", "voice"],
      ["music", "music"],
      ["sfx", "sounds"],
    ].forEach(([n, o]) => {
      const s = document.createElement("button"),
        a = () => {
          ((s.textContent = `${translate(o)}: ${translate(state.settings[n] ? "on" : "off")}`),
            s.classList.toggle("no", !state.settings[n]));
        };
      ((s.onclick = () => {
        ((state.settings[n] = !state.settings[n]),
          (audioSettings[n] = state.settings[n]),
          a(),
          saveGame(),
          n === "voice" &&
            ((audioSettings.voice = !0),
            E(state.settings.voice ? "voice_on" : "voice_off"),
            (audioSettings.voice = state.settings.voice)),
          n === "music" && (state.settings.music ? ht() : Rs()));
      }),
        a(),
        e.appendChild(s));
    }),
    e
  );
}

// src/settings-input.js
function showSettings() {
  F("settings_intro");
  const e = rr(),
    n = document.createElement("button");
  if (
    ((n.textContent = translate("reset")),
    (n.className = "danger"),
    (n.onclick = () => {
      (g.modalBtns.querySelector("button").click(), ji());
    }),
    ur && !state.noAds)
  ) {
    const s = document.createElement("button");
    ((s.textContent =
      getLanguage() === "ru" ? "Отключить рекламу" : "Remove ads"),
      (s.onclick = async () => {
        (await Zr()) &&
          ((state.noAds = !0), ln(!0), saveGame(), location.reload());
      }),
      e.appendChild(s));
  }
  if (zn) {
    const s = document.createElement("button");
    ((s.textContent =
      getLanguage() === "ru"
        ? "📌 На рабочий стол / в избранное"
        : "📌 Add to home screen / favourites"),
      (s.onclick = () => {
        Js();
      }),
      e.appendChild(s));
  }
  e.appendChild(n);
  const o = document.createElement("div");
  ((o.className = "ver"),
    (o.textContent = `v${VERSION}${state.noAds ? " · no ads" : ""}`),
    e.appendChild(o),
    showModal(translate("settings"), [[translate("close"), () => !0]], e));
}
let I = null;
const ar = (e) => {
    const n = canvas.getBoundingClientRect();
    return [e.clientX - n.left, e.clientY - n.top];
  },
  ir = (e) => {
    const n = g.trash.getBoundingClientRect();
    return (
      e.clientX >= n.left &&
      e.clientX <= n.right &&
      e.clientY >= n.top &&
      e.clientY <= n.bottom
    );
  };
canvas.addEventListener("pointerdown", (e) => {
  const [n, o] = ar(e),
    s = cellAt(n, o);
  if (!(s < 0 || !state.grid[s])) {
    if (state.grid[s] === De) {
      Pi(s);
      return;
    }
    if (state.grid[s] === Te) {
      Li(s);
      return;
    }
    if (state.grid[s] === Gn) {
      Ci(s);
      return;
    }
    ((I = {
      from: s,
      x: n,
      y: o,
      over: s,
    }),
      canvas.setPointerCapture(e.pointerId));
  }
});
canvas.addEventListener("pointermove", (e) => {
  if (!I) return;
  const [n, o] = ar(e);
  ((I.x = n),
    (I.y = o),
    (I.over = cellAt(n, o)),
    g.trash.classList.toggle("hot", ir(e)));
});
canvas.addEventListener("pointerup", (e) => {
  if (!I) return;
  const n = I;
  ((I = null), g.trash.classList.remove("hot"));
  const o = state.grid[n.from];
  if (ir(e))
    return (
      ke.has("btn_trash") || (ke.add("btn_trash"), E("btn_trash")),
      (state.grid[n.from] = 0),
      (state.coins += vr(o)),
      z("sell"),
      x.sell(),
      saveGame(),
      refreshUI()
    );
  const s = n.over;
  if (s < 0 || s === n.from) return;
  const a = state.grid[s];
  if (a === o && o < MAX_LEVEL) {
    const r =
        o + 2 <= state.found &&
        o + 2 < MAX_LEVEL &&
        state.merges >= 10 &&
        Math.random() < Sa,
      i = state.mass > 0 || r ? Wi(n.from, s, o) : null;
    i && state.mass > 0 && state.mass--;
    const f = i ? i.nl : r ? o + 2 : o + 1;
    if (
      (i
        ? (i.cells.forEach((u) => {
            state.grid[u] = 0;
          }),
          (state.merges += i.cells.length - 1),
          z("merge", i.cells.length - 1))
        : ((state.grid[n.from] = 0), state.merges++, z("merge")),
      (state.grid[s] = f),
      me.set(s, performance.now()),
      x.merge(f),
      zs(),
      Qn(f, s, i ? i.cells.length - 1 : 1),
      gi(s),
      i)
    ) {
      J(
        s,
        getLanguage() === "ru"
          ? `Массовое слияние! ×${i.cells.length}`
          : `Mass merge! ×${i.cells.length}`,
        "#f6c",
      );
      const [u, b] = se(s);
      (Z(u, b, 40, ["#f6c", "#fff", "#7cf"]),
        x.fanfare(),
        ft("mass_1", "mass_2"));
    } else if (r) {
      (E("lucky"), J(s, getLanguage() === "ru" ? "Удача! +2" : "Lucky! +2"));
      const [u, b] = se(s);
      Z(u, b, 30, ["#fc3", "#fff", "#f6c"]);
    }
    f > state.maxLevel && Hs(f);
  } else ((state.grid[s] = o), (state.grid[n.from] = a));
  (saveGame(), refreshUI());
});
canvas.addEventListener("pointercancel", () => {
  ((I = null), g.trash.classList.remove("hot"));
});

// src/ui.js
function Wi(e, n, o) {
  const s = new Set([e, n]),
    a = [e, n],
    r = [n];
  for (; r.length;) {
    const u = r.shift(),
      b = u % COLUMNS;
    for (const c of [
      b > 0 ? u - 1 : -1,
      b < COLUMNS - 1 ? u + 1 : -1,
      u - COLUMNS,
      u + COLUMNS,
    ])
      c < 0 ||
        c >= COLUMNS * ROWS ||
        s.has(c) ||
        state.grid[c] !== o ||
        (s.add(c), a.push(c), r.push(c));
  }
  const i = Math.floor(Math.log2(a.length));
  if (i < 2) return null;
  const f = Math.min(o + i, MAX_LEVEL, state.maxLevel + 1);
  return f <= o + 1
    ? null
    : {
        cells: a.slice(0, 2 ** (f - o)),
        nl: f,
      };
}
let Ln = Promise.resolve(),
  et = 0,
  At;
const F = (e) => {
  At = e;
};
function showModal(e, n, o, s) {
  (et++, s ?? (s = At), (At = void 0));
  const a = $n;
  $n = !1;
  const r = Ln.then(
    () => (s && (a && !state.noAds ? E(s, "parcel_ad") : E(s)), Ui(e, n, o)),
  ).finally(() => {
    et--;
  });
  return ((Ln = r), r);
}
function Ui(e, n, o) {
  return (
    (g.modalExtra.innerHTML = ""),
    o && g.modalExtra.appendChild(o),
    (g.modalText.textContent = e),
    (g.modalBtns.innerHTML = ""),
    (g.modal.hidden = !1),
    new Promise((s) =>
      n.forEach(([a, r, i]) => {
        const f = document.createElement("button");
        ((f.textContent = a),
          i && (f.className = i),
          (f.onclick = async () => {
            (await r()) && ((g.modal.hidden = !0), s());
          }),
          g.modalBtns.appendChild(f));
      }),
    )
  );
}
let Cn = "",
  Tn = "",
  An = 0;
function refreshUI() {
  ((g.coins.textContent = D(state.coins)),
    g.coins.classList.toggle("full", Lo()),
    (g.piggyBtn.hidden = state.piggy < 1),
    (g.piggyBtn.textContent = `🐷 ${Math.min(100, Math.floor((state.piggy / Ue()) * 100))}%`),
    g.piggyBtn.classList.toggle("ready", xs()),
    (g.rate.textContent = translate("perSec", D(incomePerSecond()))));
  const e = Math.ceil((state.boostUntil - Date.now()) / 1e3);
  g.boost.textContent =
    e > 0
      ? translate(
          "boostOn",
          `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`,
        )
      : "";
  const n = spawnPrice(state.scanner, state.bought),
    o = spawnCount(),
    s = (() => {
      let L = 0;
      for (let R = 0; R < o; R++)
        L += spawnPrice(state.scanner, state.bought + R);
      return L;
    })();
  ((g.spawn.textContent = canDischarge()
    ? itemName(chargedLevel()) + " ×2\n🪙 " + D(n)
    : o > 1
      ? `${translate("spawn", D(s))}`.replace(/^(\S+)/, `$1 ×${o}`)
      : translate("spawn", D(n))),
    g.spawn.classList.toggle("off", state.coins < n || !emptyCells().length));
  const a = state.scanner >= tt(),
    r = In(state.scanner);
  ((g.scanner.textContent = a
    ? translate("scannerMax")
    : translate("scanner", D(r), state.scanner + 1)),
    g.scanner.classList.toggle("off", a || state.coins < r),
    (g.boostBtn.textContent = translate("boost")));
  const i = Math.min(state.maxLevel + 1, MAX_LEVEL),
    f = state.maxLevel >= MAX_LEVEL,
    u = Be(f ? MAX_LEVEL : i);
  (g.goalImg.src.endsWith(u) || (g.goalImg.src = u),
    (g.goalImg.style.filter = f ? "none" : ""));
  const b = Fs();
  if (((g.stationImg.hidden = b < 1), b >= 1)) {
    const L = Ws(b);
    (g.stationImg.src.endsWith(L) || (g.stationImg.src = L),
      (g.stationImg.style.filter = Us()));
  }
  if (b > state.stage && state.welcomed) {
    const L = state.stage + 1;
    ((state.stage = b),
      saveGame(),
      (async () => {
        for (let R = L; R <= Math.min(b, 4); R++) await mi(R);
      })());
  }
  ((g.goalText.textContent = f
    ? translate("goalDone")
    : (getLanguage() === "ru" ? "Собери: " : "Build: ") + itemName(i)),
    (g.goalBar.firstElementChild.style.width = `${(state.maxLevel / MAX_LEVEL) * 100}%`),
    (g.goalCol.textContent = `📖 ${state.maxLevel}/${MAX_LEVEL}`));
  const c = state.grid.includes(MAX_LEVEL)
    ? "prestigeHint"
    : state.merges < 1
      ? "hint"
      : state.merges < 4
        ? "hint2"
        : "";
  ((g.hint.textContent = c
    ? translate(c)
    : state.mass > 0
      ? getLanguage() === "ru"
        ? `⚡ Массовое слияние: ${state.mass} — слей два одинаковых, когда рядом ещё 2+ таких же`
        : `⚡ Mass merge: ${state.mass} — merge two when 2+ more of the same are next to them`
      : performance.now() < An
        ? Tn
        : progressHint()),
    Mi(),
    updateWorkshop(),
    c &&
      c !== Cn &&
      state.welcomed &&
      g.modal.hidden &&
      E(c === "prestigeHint" ? "prestige_hint" : c),
    (Cn = c),
    state.welcomed &&
      !et &&
      !I &&
      (performance.now() - Wt > qi ||
        (!state.tips.includes("trash_full") && !emptyCells().length)) &&
      (!state.tips.includes("trash_full") && !emptyCells().length
        ? xe("trash_full", translate("trash_full"), Po())
        : !state.tips.includes("hold_full") &&
          Lo() &&
          state.piggy > 0 &&
          (Tt(g.piggyBtn, 12),
          xe("hold_full", translate("hold_full", D(Ae()))))),
    g.questsBtn.classList.toggle(
      "dot",
      cn() ||
        _n() ||
        (!state.cargoAt && state.merges >= 20) ||
        (state.m3day !== Ie() && state.merges >= 20),
    ),
    (g.starsBtn.textContent = `⭐ ${state.stars}`),
    (g.starsBtn.hidden = !state.starsEarned),
    resetDailyBoss());
  const h = vs();
  ((g.boss.hidden = !h),
    h &&
      ((g.boss.firstElementChild.textContent =
        getLanguage() === "ru"
          ? `☄️ Астероид дня: бей слияниями! ${Math.floor((state.boss.dmg / Ee) * 100)}%`
          : `☄️ Asteroid of the day: hit it with merges! ${Math.floor((state.boss.dmg / Ee) * 100)}%`),
      (g.boss.querySelector("b").style.width =
        `${Math.min(100, (state.boss.dmg / Ee) * 100)}%`),
      !state.boss.told &&
        state.welcomed &&
        g.modal.hidden &&
        ((state.boss.told = !0), E("boss_appear"))));
  const k = Wn() && state.merges >= 10;
  ((g.eventBtn.hidden = !k),
    k &&
      (qt(),
      (g.eventBtn.textContent = `☄️ ${state.event.pts}`),
      g.eventBtn.classList.toggle("dot", _s()),
      !state.event.told &&
        state.welcomed &&
        !et &&
        !I &&
        ((state.event.told = !0),
        saveGame(),
        F("event_start"),
        Tt(g.eventBtn, 12),
        Ks())),
    zn &&
      !state.tips.includes("shortcut") &&
      state.welcomed &&
      !et &&
      !I &&
      (state.launches >= 1 || (state.daily.day >= 1 && state.merges >= 50)) &&
      Ei());
}
const ke = new Set(),
  cr = (e, n, o) =>
    (e.onclick = () => {
      ((e.classList.contains("off") || !ke.has(n)) && (ke.add(n), E(n)),
        e.classList.contains("off") || o());
    });
cr(g.spawn, "btn_spawn", buyItems);
g.scanner.onclick = () => {
  if (state.scanner >= tt()) return E("btn_magnet_max");
  const ru = getLanguage() === "ru",
    level = state.scanner,
    price = In(level);
  const canBuy = state.coins >= price;
  const message =
    (ru ? "Магнит · ручное притяжение" : "Magnet · manual pull") +
    "\n" +
    itemName(level) +
    " → " +
    itemName(level + 1) +
    "\n" +
    (ru ? "Цена притяжения после улучшения: " : "Pull price after upgrade: ") +
    D(spawnPrice(level + 1, 0)) +
    " 🪙";
  const buttons = [[translate("close"), () => true]];
  if (canBuy)
    buttons.push([
      (ru ? "Улучшить " : "Upgrade ") + D(price) + " 🪙",
      () => {
        if (state.scanner === level && state.coins >= price) ii();
        return true;
      },
    ]);
  showModal(message, buttons, or(level + 1, ""), "magnet_why");
};
g.trash.onclick = () => E("btn_trash");
cr(g.boostBtn, "btn_boost", ci);
document.addEventListener(
  "click",
  (e) => {
    e.target.closest("button") && x.click();
  },
  !0,
);
g.questsBtn.onclick = Ti;
g.piggyBtn.onclick = Hi;
g.eventBtn.onclick = Ks;
g.boss.onclick = Si;
g.bolty.onclick = showWardrobe;
g.settingsBtn.onclick = showSettings;
g.starsBtn.onclick = fi;
let Bn = !1,
  Oo = 0,
  eo = !1,
  Io = 0,
  Do = 0,
  qo = performance.now(),
  Ho = 0,
  Go = 0,
  jo = 0,
  Fo = 0,
  Wo = 0,
  Uo = 0;
Yr((e) => {
  ((eo = e), Ts(e || document.hidden), e ? es() : qn());
});
document.addEventListener("visibilitychange", () => {
  (Ts(document.hidden || eo), document.hidden && (saveGame(), ss()));
});

// src/loop.js
function frame(e) {
  const n = Math.min((e - qo) / 1e3, 1);
  if (((qo = e), !eo)) {
    if (
      (pn(incomePerSecond() * n) > 0 &&
        state.piggy >= Ue() * 0.999 &&
        !Bn &&
        ((Bn = !0), E("piggy_full"), Tt(g.piggyBtn, 10)),
      (Ho += n) >= _r && ((Ho = 0), placeItem(1) && x.pull()),
      (Uo += n) >= 10 && incomePerSecond() > 0 && ((Uo = 0), x.coin()),
      (Fo += n) >=
        Sr * (isHolidaySeason() ? 0.65 : 1) * (0.8 + Math.random() * 0.4) &&
        state.welcomed &&
        !lt &&
        !nr() &&
        ((Fo = 0), Bi()),
      we > 0)
    ) {
      const o = Math.min(we, Math.max(je * n, 1));
      ((we -= o), (state.coins += o), we <= 0 && (je = 0));
    }
    if (
      ((Io += n) >= va && state.merges >= 10 && !lt && ((Io = 0), Zs(Gn)),
      (Do += n) >= 240 && state.merges >= 4)
    ) {
      Do = 0;
      const o = Aa();
      ((Tn = (getLanguage() === "ru" ? "Болтик: " : "Bolty: ") + o.text),
        (An = e + 9e3),
        g.bolty.classList.add("talk"),
        setTimeout(() => g.bolty.classList.remove("talk"), 3e3),
        o.key === "bolt_8" && En(10),
        g.modal.hidden && !I && E(o.key));
    }
    ((Oo += n) >= 420 &&
      state.merges >= 10 &&
      state.welcomed &&
      ((Oo = 0),
      Nt(),
      (cn() || state.quests.claimed.some((o) => !o)) &&
        ((Tn =
          getLanguage() === "ru"
            ? "Болтик: загляни в 📋 задания дня — там ждут детали для корабля!"
            : "Bolty: check 📋 daily quests — parts for the ship are waiting!"),
        (An = e + 1e4),
        En(10),
        g.modal.hidden &&
          !I &&
          E(
            cn()
              ? "quests_remind_3"
              : `quests_remind_${1 + Math.floor(Math.random() * 2)}`,
          ))),
      state.shop.automerge && !I && (Wo += n) >= xr && ((Wo = 0), Di()),
      (Go += n) >= 0.2 && ((Go = 0), refreshUI()),
      (jo += n) >= 5 && ((jo = 0), saveGame()));
  }
  (ri(e), requestAnimationFrame(frame));
}
let ur = !1;

// src/start.js
async function startGame() {
  (setLanguage(await initPlatform()),
    await loadGame(),
    Nt(),
    It(),
    us(),
    ia(() => z("ad")),
    state.grid.some((o) => o) || (placeItem(1), placeItem(1)),
    Object.assign(audioSettings, state.settings),
    kn(),
    Ps(state.launches),
    ln(state.noAds),
    (ur = await zr()),
    (zn = await ea()),
    Qs(),
    !state.noAds && (await Jr()) && ((state.noAds = !0), ln(!0), saveGame()));
  const e = Math.min(
      (Date.now() - state.lastSeen) / 1e3,
      state.shop.offline ? $r : Cr,
    ),
    n = Math.floor(baseIncome() * e * Tr);
  if (
    (resizeCanvas(),
    refreshUI(),
    Xr(),
    qn(),
    requestAnimationFrame(frame),
    !state.welcomed)
  ) {
    F("welcome_card");
    const o = rr();
    (o.classList.add("small"),
      await showModal(
        translate("welcome"),
        [[`▶  ${translate("play")}`, () => !0, "play"]],
        o,
      ),
      (state.welcomed = !0),
      saveGame(),
      (Cn = ""),
      refreshUI());
  }
  if (e > 60 && n > 0) {
    const o = Xa(n),
      s = getLanguage() === "ru",
      a = o.wallet < n;
    F(a ? "welcome_back_piggy" : "welcome_back");
    const r = a
      ? `
${s ? `Трюм полон: в трюм 🪙 ${D(o.wallet)}, в копилку 🐷 ${D(o.piggy)}` : `Hold is full: 🪙 ${D(o.wallet)} to the hold, 🐷 ${D(o.piggy)} to the piggy bank`}`
      : "";
    (await showModal(translate("offline", D(n)) + r, [
      [
        translate("takeX2"),
        async () => {
          const i = await We();
          return (pn(n * (i ? 2 : 1)), !0);
        },
      ],
      [translate("take"), () => (pn(n), !0)],
    ]),
      saveGame());
  }
  (trackEvent("session", {
    merges: state.merges,
    launches: state.launches,
    day: state.daily.day,
  }),
    await Ai());
}
startGame();

export { preload as _ };