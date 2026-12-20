const CATS = [
  { id: "tv", title: "ТЕЛЕВИДЕНИЕ" },
  { id: "ads", title: "РЕКЛАМА И БРЕНДЫ" },
  { id: "cinema", title: "МИРОВОЕ КИНО" },
  { id: "tech", title: "ТЕХНИКА И ИГРЫ" },
];

const BOARD = [
  // ТЕЛЕВИДЕНИЕ
  {
    id: "tv-100", cat: "tv", value: 100, seconds: 20,
    q: "Кто был первым ведущим капитал-шоу «Поле чудес»?",
    a: "Владислав Листьев",
    any: false,
    note: ""
  },
  {
    id: "tv-200", cat: "tv", value: 200, seconds: 20,
    q: "Как называлась музыкальная телеигра, в которой участники угадывали песни по нескольким нотам?",
    a: "«Угадай мелодию»",
    any: false,
    note: ""
  },
  {
    id: "tv-300", cat: "tv", value: 300, seconds: 25,
    q: "В какой детской передаче соревновались команды «Хищники» и «Травоядные»?",
    a: "«Зов джунглей»",
    any: false,
    note: ""
  },
  {
    id: "tv-400", cat: "tv", value: 400, seconds: 25,
    q: "Как называлась передача, в которой показывали смешные домашние видеозаписи?",
    a: "«Сам себе режиссёр»",
    any: false,
    note: ""
  },
  {
    id: "tv-500", cat: "tv", value: 500, seconds: 30,
    q: "В какой передаче дети отвечали на вопросы и крутили игровое колесо, чтобы заработать очки?",
    a: "«Звёздный час»",
    any: false,
    note: ""
  },

  // РЕКЛАМА И БРЕНДЫ
  {
    id: "ads-100", cat: "ads", value: 100, seconds: 20,
    q: "Как назывался популярный порошковый напиток, который продавался в ярких пакетиках?",
    a: "Yupi (Юпи)",
    any: false,
    note: ""
  },
  {
    id: "ads-200", cat: "ads", value: 200, seconds: 20,
    q: "В рекламе какого стирального порошка звучала фраза «Тётя Ася приехала!»?",
    a: "Ariel",
    any: false,
    note: ""
  },
  {
    id: "ads-300", cat: "ads", value: 300, seconds: 25,
    q: "Продолжите рекламный слоган: «Не тормози — ...»",
    a: "Сникерсни!",
    any: false,
    note: ""
  },
  {
    id: "ads-400", cat: "ads", value: 400, seconds: 25,
    q: "Как называлась жевательная резинка с вкладышами-комиксами о любви?",
    a: "Love is...",
    any: false,
    note: ""
  },
  {
    id: "ads-500", cat: "ads", value: 500, seconds: 30,
    q: "Какой напиток рекламировали под слоганом «Не дай себе засохнуть!»?",
    a: "Sprite",
    any: false,
    note: ""
  },

  // МИРОВОЕ КИНО
  {
    id: "cinema-100", cat: "cinema", value: 100, seconds: 20,
    q: "Как назывался фильм Джеймса Кэмерона о любви Джека и Розы на борту знаменитого лайнера?",
    a: "«Титаник»",
    any: false,
    note: ""
  },
  {
    id: "cinema-200", cat: "cinema", value: 200, seconds: 20,
    q: "В каком фильме учёные создали парк с ожившими динозаврами?",
    a: "«Парк юрского периода»",
    any: false,
    note: ""
  },
  {
    id: "cinema-300", cat: "cinema", value: 300, seconds: 25,
    q: "В каком фильме Кевин случайно оказывается один в Нью-Йорке?",
    a: "«Один дома 2»",
    any: false,
    note: ""
  },
  {
    id: "cinema-400", cat: "cinema", value: 400, seconds: 25,
    q: "Как назывался фильм о секретной организации, которая следит за инопланетянами на Земле?",
    a: "«Люди в чёрном»",
    any: false,
    note: ""
  },
  {
    id: "cinema-500", cat: "cinema", value: 500, seconds: 30,
    q: "Как называется комедия с Джимом Керри, в которой герой находит загадочный атрибут, превращающую его в мультяшного персонажа?",
    a: "«Маска»",
    any: false,
    note: ""
  },

  // ТЕХНИКА И ИГРЫ
  {
    id: "tech-100", cat: "tech", value: 100, seconds: 20,
    q: "Как называлась популярная игровая приставка, на которой играли в «Танчики» и «Марио»?",
    a: "Dendy",
    any: false,
    note: ""
  },
  {
    id: "tech-200", cat: "tech", value: 200, seconds: 20,
    q: "Как назывался популярный интернет-мессенджер 90-х с цветком на логотипе?",
    a: "ICQ (Аська)",
    any: false,
    note: ""
  },
  {
    id: "tech-300", cat: "tech", value: 300, seconds: 25,
    q: "Как называлась электронная игрушка в форме яйца, за которой нужно было ухаживать и которую нужно было кормить?",
    a: "Тамагочи",
    any: false,
    note: ""
  },
  {
    id: "tech-400", cat: "tech", value: 400, seconds: 25,
    q: "Какая операционная система Microsoft вышла в 1995 году с кнопкой «Пуск»?",
    a: "Windows 95",
    any: false,
    note: ""
  },
  {
    id: "tech-500", cat: "tech", value: 500, seconds: 30,
    q: "Как называлась игровая приставка Sony, ставшая популярной во второй половине 90-х?",
    a: "PlayStation",
    any: false,
    note: ""
  },
];

const MUSIC = [
  {
    id: "m0", value: 200, seconds: 40,
    title: "Кассета 1",
    q: "Угадайте название песни и исполнителей по строчке: Синенькая юбочка, ленточка в косе-е Кто не знает Любочку? Любу знают все-е",
    a: "«Любочка» — группа «Маша и Медведи».",
    any: ["«Любочка» — группа «Маша и Медведи».","любочка маша и медведи"],
    manual: true,
    note: "Необычный и запоминающийся хит 90-х."
  },
  {
    id: "m1", value: 300, seconds: 40,
    title: "Кассета 2",
    q: "Угадайте название песни и исполнителей по строчке: Ты сейчас далеко, столько дней или лет? Ты сейчас далеко, дождь стучит мне в окно Это осень смывает твой след ",
    a: "«Мальчик мой» — Светлана Владимирская.",
    any: ["«Мальчик мой» — Светлана Владимирская.","владимирская мальчик мой"],
    manual: true,
    note: "Один из узнаваемых поп-хитов 90-х."
  },
  {
    id: "m2", value: 400, seconds: 40,
    title: "Кассета 3",
    q: "Угадайте название песни и исполнителей по строчке: Ты ходил давно к нам в гости, ты здоровался со мной,На меня тайком взгляд бросил и ушёл с моей сестрой.Ну зачем ты появился, ну зачем теперь ты с ней.",
    a: "«Старшая сестра» — Татьяна Буланова.",
    any: ["«Старшая сестра» — Татьяна Буланова.","буланова старшая сестра"],
    manual: true,
    note: "Лирический хит Татьяны Булановой."
  },
  {
    id: "m3", value: 500, seconds: 45,
    title: "Кассета 4",
    q: "Угадайте название песни и исполнителей по строчке: Сколько я искала тебя сквозь года В толпе прохожих? Думала, ты будешь со мной навсегдаНо ты уходишь",
    a: "«Позови меня с собой» — Алла Пугачёва.",
    any: ["«Позови меня с собой» — Алла Пугачёва.","пугачева позови меня с собой"],
    manual: true,
    note: "Знаменитая песня Аллы Пугачёвой."
  },
  {
    id: "m4", value: 500, seconds: 45,
    title: "Кассета 5",
    q: "Угадайте название песни и исполнителей по строчке: Когда устал новый день такой же как и всегда. Ты улетела так далеко. Когда пришел этот сон, возникший не обо мне. Ты позабыла все так легко",
    a: "«На сиреневой луне» — Леонид Агутин.",
    any: ["«На сиреневой луне» — Леонид Агутин.","агутин на сиреневой луне"],
    manual: true,
    note: "Хит Леонида Агутина конца 90-х."
  }
];

const VIDEOS = [
  {
    id: "v0", value: 200, seconds: 45,
    title: "Караоке № 1",
    q: "А теперь поём вместе с экраном!",
    a: "Андрей Губин — «Зима-холода»",
    any: [],
    video: "6b33aceb3de636b5eeb69da26116ef31",
    manual: true,
    note: "Караоке с текстом и фонограммой."
  },
  {
    id: "v1", value: 300, seconds: 45,
    title: "Караоке № 2",
    q: "Следующая песня! Кто знает слова — подпевайте!",
    a: "«Комбинация» — American Boy",
    any: [],
    video: "e0f618ef821c2e105cffca74db9a0070",
    manual: true,
    note: "Караоке-версия песни."
  },
  {
  id: "v2",
  title: "Караоке № 3",
  q: "Спойте песню Натали «Ветер с моря дул»!",
  video: "922e07cd830520b75e9ac8b4f8147ec3"
},
  {
    id: "v3", value: 400, seconds: 45,
    title: "Караоке № 4",
    q: "Новогоднее настроение! Поём всей командой!",
    a: "«Дискотека Авария» — «Новогодняя»",
    any: [],
    video: "19aa8ee4ed717477f60bad9fe814b868",
    manual: true,
    note: "Караоке EVOBOX."
  },
  {
    id: "v4", value: 500, seconds: 45,
    title: "Караоке № 5",
    q: "Финальная песня! Проверим, кто помнит слова наизусть!",
    a: "«Руки Вверх!» — «Крошка моя»",
    any: [],
    video: "f885ecd271f479cb4c2836d6aa1f0702",
    manual: true,
    note: "Караоке EVOBOX."
  }
];

const FINAL = {
  q: "В 1994 году в России обрушилась финансовая пирамида, которая за несколько месяцев привлекла миллионы вкладчиков обещаниями баснословных доходов. Её основатель в августе 1994-го был арестован за неуплату налогов, а в народе за ним закрепилось прозвище, связанное с популярным детским продуктом. Именно этот человек в 1997 году стал депутатом Госдумы, а позже фигурировал в громком политическом скандале. О какой организации?",
  a: "Это крупнейшая в истории России финансовая пирамида: с февраля 1994 года она привлекала миллионы людей обещаниями сверхвысоких доходов, а в июле–августе 1994-го рухнула. 4 августа 1994 года Мавроди арестовали по обвинению в уклонении от уплаты налогов (дело касалось фирмы «Инвест-Консалтинг»).",
  note: "",
  any: ["МММ "],
};

const PALETTE = ["#ff2bd6", "#39fff2", "#d6ff4a", "#ffe14a", "#ff7a18"];
const PRESETS = ["Видеосалон", "Кассеты", "Аська", "Денди", "Телеманы"];

const state = {
  screen: "boot",
  teams: [],
  used: {},
  round: "board",
  current: null,
  phase: "live",
  locked: {},
  buzz: null,
  left: 0,
  timer: 0,
  air: 0,
  startedAt: 0,
  visits: 0,
  finalPhase: "bet",
  bets: {},
  finalMarks: {},
  modem: 0
};

const app = document.getElementById("app");
const audio = {
  ctx: null,
  on() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === "suspended") this.ctx.resume();
  },
  tone(freq, dur, type, gain) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type || "square";
    o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.04, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t);
    o.stop(t + dur);
  }
};

function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  }

function yandex(track, album) {
  return `https://music.yandex.ru/iframe/#track/${track}/${album}`;
}

function isRight(item, raw) {
  if (item.check) return item.check(raw);
  if (item.denom) {
    const digits = String(raw).replace(/\D/g, "");
    const n = norm(raw);
    if (digits === "1000") return true;
    if (n.includes("1000")) return true;
    if (/тысяч/.test(n) && !/две|двух|2000|два/.test(n)) return true;
    return false;
  }
  if (item.year) return String(raw).replace(/\D/g, "").includes(item.year);
  if (item.brat2) {
    const n = norm(raw);
    return n.includes("брат") && (/2/.test(n) || n.includes("два") || n.includes("втор"));
  }
  if (item.brat1) {
    const n = norm(raw);
    return n.includes("брат") && !/2/.test(n) && !n.includes("два") && !n.includes("втор");
  }
  const n = norm(raw);
  if (!n) return false;
  if (item.groups && !item.groups.every((g) => g.some((k) => n.includes(norm(k))))) return false;
  if (item.any && !item.any.some((k) => n.includes(norm(k)))) return false;
  return Boolean(item.groups || item.any);
}

function leading() {
  return state.teams.reduce((best, t) => (t.score > best ? t.score : best), 0);
}

function airText() {
  if (!state.startedAt) return "ЭФИР НЕ НАЧАТ";
  const s = Math.floor((Date.now() - state.startedAt) / 1000);
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return `В ЭФИРЕ ${m}:${r}`;
}

function roundItems() {
  if (state.round === "board") return BOARD;
  if (state.round === "music") return MUSIC;
  if (state.round === "video") return VIDEOS;
  return [];
}

function roundLeft() {
  return roundItems().filter((item) => !state.used[item.id]).length;
}

function persist() {
  const data = {
    teams: state.teams,
    used: state.used,
    round: state.round,
    startedAt: state.startedAt,
    finalPhase: state.finalPhase,
    bets: state.bets,
    screen: ["board", "final", "results"].includes(state.screen) ? state.screen : "board"
  };
  sessionStorage.setItem("nazad90", JSON.stringify(data));
}

function paint() {
  app.innerHTML = template();
  const clock = document.getElementById("air");
  if (clock) clock.textContent = airText();
}

function template() {
  if (state.screen === "boot") return bootScreen();
  if (state.screen === "home") return homeScreen();
  if (state.screen === "teams") return teamScreen();
  if (state.screen === "rules") return rulesScreen();
  if (state.screen === "board") return boardScreen();
  if (state.screen === "question") return questionScreen();
  if (state.screen === "final") return finalScreen();
  return resultsScreen();
}

function ticker() {
  const line = " ★ ДОБРО ПОЖАЛОВАТЬ В 90-Е ★ МУЗЫКА, КИНО И ТЕЛЕВИДЕНИЕ ★ ВСПОМНИМ ВСЁ ★ КАССЕТЫ ПЕРЕМАТЫВАТЬ КАРАНДАШОМ ★ ";
  return `<div class="ticker"><div class="ticker-track"><b>${line}</b><b>${line}</b></div></div>`;
}

function bootScreen() {
  const pct = state.modem;
  return `${ticker()}
    <section class="win" style="margin-top:18px">
      <div class="titlebar"><span>Удалённый доступ к сети — Рунет</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
      <div class="win-body">
        <p class="eyebrow">модем на линии</p>
        <h1>НАЗАД<br>В 90-е</h1>
        <p class="sub">Идёт рукопожатие с провайдером. Не поднимайте трубку на параллельном телефоне.</p>
        <div style="height:22px;border:2px solid #333;background:#fff;margin:14px 0">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#39fff2,#ff2bd6)"></div>
        </div>
        <p id="modem-label">${pct < 100 ? "Соединение… " + pct + "%" : "ПОДКЛЮЧЕНО НА 56k"}</p>
        ${pct === 0 ? '<button class="btn primary" data-act="modem">Снять трубку и позвонить</button>' : ""}
        ${pct >= 100 ? '<button class="btn magenta" data-act="enter">Войти на сайт</button>' : ""}
      </div>
    </section>`;
}

function homeScreen() {
  const saved = sessionStorage.getItem("nazad90");
  return `${ticker()}
    <header class="topbar">
      <div class="brand">
        <p class="eyebrow">видеосалон «электрон» представляет</p>
        <h1>НАЗАД<br>В 90-е</h1>
        <p class="sub">Командная игра о телевидении, рекламе, музыке, кино и технологиях 90-х. Один экран на всех, эфир на 20–30 минут.</p>
      </div>
      <div class="badges">
        <div class="badge blink">ON AIR</div>
        <div class="counter">ГОСТЕЙ<br>${String(state.visits).padStart(6, "0")}</div>
        <div class="badge">800×600<br>Netscape</div>
      </div>
    </header>
    <div class="layout">
      <section class="win">
        <div class="titlebar"><span>index.html — гостевая</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
        <div class="win-body">
          <ul class="guest">
            <li><b>Вася_2001:</b> сайт огонь!!! поставьте миди на фон</li>
            <li><b>Лена:</b> а где счётчик и гостевая? уже нашла. привет из аськи</li>
            <li><b>SysOp:</b> вопросы собраны по открытым источникам, не по дворовой легенде</li>
          </ul>
          <div class="row">
            <button class="btn primary" data-act="teams">Начать эфир</button>
            ${saved ? '<button class="btn" data-act="resume">Продолжить прошлый</button>' : ""}
          </div>
          <p class="fine">2–5 команд. Кто первый нажал кнопку, тот и отвечает. Музыка — Яндекс Музыка, видео — Rutube, ничего качать не нужно.</p>
        </div>
      </section>
      <section class="win">
        <div class="titlebar"><span>Winamp — Радио «Ларёк»</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
        <div class="win-body">
          <p class="radio-note">Пока собираетесь: «Владивосток 2000», «Мумий Тролль», альбом «Морская», 1997. Настроение эфира — музыка, которую узнавали с первых секунд.</p>
          <div class="player">
            <iframe title="Мумий Тролль — Владивосток 2000" src="${yandex("2192826", "11805582")}" allow="autoplay; encrypted-media"></iframe>
          </div>
          <p class="fine">Если плеер молчит, откройте трек на <a href="https://music.yandex.ru/album/11805582/track/2192826" target="_blank" rel="noopener">Яндекс Музыке</a>.</p>
        </div>
      </section>
    </div>`;
}

function teamScreen() {
  const cards = PALETTE.map((color, i) => `
    <article class="team-card">
      <header><span>КОМАНДА ${i + 1}</span><i class="swatch" style="background:${color}"></i></header>
      <input data-team="${i}" maxlength="18" placeholder="${PRESETS[i]}" value="${i < 2 ? esc(PRESETS[i]) : ""}" aria-label="Название команды ${i + 1}">
    </article>`).join("");
  return `${ticker()}
    <section class="win" style="margin-top:14px">
      <div class="titlebar"><span>Регистрация команд — как на пейджер</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
      <div class="win-body">
        <p>Оставьте тех, кто реально сидит за столом. Пустое имя значит, что команды нет. Нужны минимум двое.</p>
        <div class="teams">${cards}</div>
        <p class="warn" id="team-warn" hidden>Нужны хотя бы две команды.</p>
        <div class="row">
          <button class="btn ghost" data-act="home">Назад</button>
          <button class="btn primary" data-act="rules">Дальше, к правилам</button>
        </div>
      </div>
    </section>`;
}

function rulesScreen() {
  return `${ticker()}
    <section class="win" style="margin-top:14px">
      <div class="titlebar"><span>Памятка ведущего.txt</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
      <div class="win-body">
        <ol class="rules">
          <li>Один ноутбук или телевизор на всех. Команда, которая первой крикнула, нажимает свою кнопку — или это делает ведущий.</li>
          <li>Ответ печатает тот, кто нажал. Верно: плюс номинал. Мимо: минус номинал, и могут ответить остальные.</li>
          <li>Если формулировка верная, а проверка придралась к падежу, ведущий жмёт «всё-таки верно».</li>
          <li>Своя игра — 12 вопросов в четырёх категориях. Потом 4 музыкальные кассеты, 3 видеозадания и суперигра со ставкой. Около 25 минут.</li>
          <li>Таймер можно не досматривать. Несыгранный раунд можно сдать досрочно.</li>
        </ol>
        <div class="row">
          <button class="btn ghost" data-act="teams">К названиям</button>
          <button class="btn magenta" data-act="start">В эфир</button>
        </div>
      </div>
    </section>`;
}
function scoreboard() {
  const bugs = state.teams.map((t) => `
    <div class="bug" style="--c:${t.color}">
      <b>${esc(t.name)}</b>
      <strong data-score="${t.id}">${t.score}</strong>
    </div>`).join("");
  return `<div class="scorebug">${bugs}<div class="air" id="air"></div></div>`;
}

function boardScreen() {
  let grid = "";
  let title = "";
  let next = "";
  let cols = "cols-4";
  if (state.round === "board") {
    title = "Раунд 1. Своя игра";
grid = CATS.map((c) => `<div class="cat">${c.title}</div>`).join("") +
  [100, 200, 300, 400, 500].map((value) =>
    CATS.map((c) => {
      const item = BOARD.find(
        (q) => q.cat === c.id && q.value === value
      );

      // Если в категории нет вопроса на эту сумму,
      // оставляем пустую ячейку.
      if (!item) {
        return `<div class="cell empty" aria-hidden="true"></div>`;
      }

      const done = state.used[item.id];

      return `<button
        class="cell${done ? " done" : ""}"
        data-act="open"
        data-id="${item.id}"
        ${done ? "disabled" : ""}
      >${done ? "СЫГРАНО" : value}</button>`;
    }).join("")
  ).join("");
    next = "На кассеты";
  } else if (state.round === "music") {
    title = "Раунд 2. Музыкальный автомат";
    cols = "cols-4";
    grid = MUSIC.map((item, i) => `
      <button class="cell special${state.used[item.id] ? " done" : ""}" data-act="open" data-id="${item.id}" ${state.used[item.id] ? "disabled" : ""}>
        ${state.used[item.id] ? "СЫГРАНО" : "КАССЕТА " + (i + 1)}
      </button>`).join("");
    next = "В видеосалон";
  } else {
    title = "Раунд 3. Видеосалон «Электрон»";
    cols = "cols-3";
    grid = VIDEOS.map((item) => `
      <button class="cell special${state.used[item.id] ? " done" : ""}" data-act="open" data-id="${item.id}" ${state.used[item.id] ? "disabled" : ""}>
        ${state.used[item.id] ? "СЫГРАНО" : esc(item.title)}
      </button>`).join("");
    next = "Суперигра";
  }
  return `${ticker()}
    <div style="margin:12px 0">${scoreboard()}</div>
    <section class="win">
      <div class="titlebar"><span>${title} — осталось ${roundLeft()}</span><div class="dots"><i>_</i><i>□</i><i>×</i></div></div>
      <div class="win-body">
        <div class="board ${cols}">${grid}</div>
        <div class="row">
          <button class="btn ghost" data-act="skip-round">${next}: сдать остаток</button>
          ${roundLeft() === 0 ? `<button class="btn primary" data-act="skip-round">${next}</button>` : ""}
        </div>
      </div>
    </section>`;
}

function findItem(id) {
  return BOARD.concat(MUSIC, VIDEOS).find((item) => item.id === id);
}

function questionScreen() {
  const q = state.current;
  const media = mediaBlock(q, state.phase === "reveal");
  return `${ticker()}
    <div style="margin:12px 0">${scoreboard()}</div>
    <section class="qcard">
      <div class="titlebar"><span>${esc(q.title || labelOf(q))} — ${q.value}</span>
        <b class="timer${state.left <= 10 ? " hot" : ""}" id="timer">${Math.max(0, Math.ceil(state.left))}</b>
      </div>
      <div class="pad">
        <div class="q-kicker"><span>${esc(kicker(q))}</span><span>номинал ${q.value}</span></div>
        <h2 class="question">${esc(q.q)}</h2>
        ${q.lyric ? `<pre class="lyric">${esc(q.lyric)}</pre>` : ""}
        ${media}
        <div id="dock">${dockHtml()}</div>
      </div>
    </section>`;
}

function labelOf(q) {
  if (q.cat) {
    const cat = CATS.find((c) => c.id === q.cat);
    return `${cat.title} / ${q.value}`;
  }
  return q.title || "Вопрос";
}

function kicker(q) {
  if (q.lyric) return "СНАЧАЛА СТРОЧКИ. КАССЕТУ МОЖНО КРУТАНУТЬ, НАЗВАНИЕ НА НЕЙ ЗАКЛЕЕНО";
  if (q.video) return "ВИДЕОСАЛОН. ВЕРХ ПЛЕЕРА ЗАКЛЕЕН, ЧТОБЫ НЕ ПОДСМАТРИВАТЬ ТИТР";
  return "КТО ПЕРВЫЙ НАЖАЛ — ТОТ ПЕЧАТАЕТ ОТВЕТ";
}

function mediaBlock(q, revealed) {
  if (q.video) {
    return `<div class="tv">
      <iframe title="Ролик Rutube" src="https://rutube.ru/play/embed/${q.video}?skinColor=ff2bd6" allow="clipboard-write; autoplay; fullscreen" allowfullscreen></iframe>
      <div class="tv-shade"></div>
    </div>
    <p class="fine">Если ролик не открылся, смотрите его на <a href="https://rutube.ru/video/${q.video}/" target="_blank" rel="noopener">Rutube</a>.</p>`;
  }
  if (q.track && !revealed) {
    return `<div class="blind-wrap">
      <div class="blind" title="Плеер закрыт так, чтобы не было видно названия">
        <iframe title="Фрагмент на Яндекс Музыке" src="${yandex(q.track, q.album)}" allow="autoplay; encrypted-media"></iframe>
      </div>
      <div>
        <div class="cassette" aria-hidden="true"></div>
        <p class="fine">Кнопка play спрятана на обложке. Если плеер показывает название, не смотрите вправо — там спойлер, его как раз закрыли.</p>
      </div>
    </div>`;
  }
  if (q.track && revealed) {
    return `<div class="player"><iframe title="Ответ на Яндекс Музыке" src="${yandex(q.track, q.album)}" allow="autoplay; encrypted-media"></iframe></div>
      <p class="fine"><a href="https://music.yandex.ru/album/${q.album}/track/${q.track}" target="_blank" rel="noopener">Открыть трек целиком</a></p>`;
  }
  return "";
}

function dockHtml() {
  if (state.phase === "reveal") {
    const q = state.current;
    return `<div class="answer-line"><b>Ответ:</b> ${esc(q.a)}</div>
      <p class="note">${esc(q.note)}</p>
      <div class="row"><button class="btn primary" data-act="close-q">Дальше</button></div>`;
  }
  if (state.phase === "type") {
    const team = state.teams.find((t) => t.id === state.buzz);
    return `<form data-act="answer" class="row" style="align-items:end">
      <div style="flex:1;min-width:220px">
        <label>Ответ команды «${esc(team.name)}»</label>
        <input id="answer-input" type="text" autocomplete="off" required>
      </div>
      <button class="btn primary" type="submit">Проверить</button>
      <button class="btn ghost" type="button" data-act="unbuzz">Отменить нажатие</button>
    </form>
    <p class="fine">Скажите ответ вслух и сразу печатайте. Карта ведущего откроется только если проверка засомневается.</p>`;
  }
  if (state.phase === "judge") {
    return `<p class="warn">Автопроверка не узнала ответ. Ведущий решает.</p>
      <div class="answer-line"><b>Так и задумано:</b> ${esc(state.current.a)}</div>
      <div class="row">
        <button class="btn good" data-act="force-yes">Всё-таки верно</button>
        <button class="btn bad" data-act="force-no">Мимо, отвечают другие</button>
      </div>`;
  }
  const buttons = state.teams.map((t) => `
    <button class="buzz" style="--c:${t.color}" data-act="buzz" data-team="${t.id}" ${state.locked[t.id] ? "disabled" : ""}>
      ${esc(t.name)}
      <small>${state.locked[t.id] ? "уже мимо" : "мы знаем"}</small>
    </button>`).join("");
  const alive = state.teams.some((t) => !state.locked[t.id]);
  return `<div class="buzzrow">${buttons}</div>
    <div class="row">
      ${alive ? "" : ""}
      <button class="btn ghost" data-act="giveup">Никто не взял — открыть ответ</button>
    </div>`;
}
function finalScreen() {
  if (state.finalPhase === "bet") {
    const fields = state.teams.map((t) => {
      const max = Math.max(0, t.score);
      return `<label class="team-card">«${esc(t.name)}» сейчас ${t.score}. Ставка 0–${max}
        <input data-bet="${t.id}" type="number" min="0" max="${max}" value="${max ? Math.min(100, max) : 0}">
      </label>`;
    }).join("");
    return `${ticker()}<div style="margin:12px 0">${scoreboard()}</div>
      <section class="win"><div class="titlebar"><span>Суперигра — ставки</span></div>
      <div class="win-body">
        <p>Ставка не больше того, что уже есть на табло. Ноль тоже можно: тогда вопрос идёт за честь двора.</p>
        <div class="final-grid">${fields}</div>
        <div class="row"><button class="btn primary" data-act="lock-bets">Ставки приняты</button></div>
      </div></section>`;
  }
  if (state.finalPhase === "paper") {
    const bets = state.teams.map((t) => `<div class="bug" style="--c:${t.color}"><b>${esc(t.name)}</b><strong>ставка ${state.bets[t.id]}</strong></div>`).join("");
    return `${ticker()}<div style="margin:12px 0">${scoreboard()}</div>
      <section class="qcard"><div class="titlebar"><span>Суперигра</span></div>
      <div class="pad">
        <h2 class="question">${esc(FINAL.q)}</h2>
        <p class="note">Запишите ответ на бумажке так, чтобы соседи не видели. Потом перенесём в компьютер.</p>
        <div class="scorebug">${bets}</div>
        <div class="row"><button class="btn magenta" data-act="final-type">Бумажки готовы</button></div>
      </div></section>`;
  }
  const inputs = state.teams.map((t) => `
    <label class="team-card">«${esc(t.name)}», ставка ${state.bets[t.id]}
      <input data-final="${t.id}" type="text" autocomplete="off">
    </label>`).join("");
  return `${ticker()}<div style="margin:12px 0">${scoreboard()}</div>
    <section class="win"><div class="titlebar"><span>Сдаём бумажки</span></div>
    <div class="win-body">
      <p>${esc(FINAL.q)}</p>
      <div class="final-grid">${inputs}</div>
      <div class="row"><button class="btn primary" data-act="grade-final">Проверить суперигру</button></div>
    </div></section>`;
}

function resultsScreen() {
  const ranked = [...state.teams].sort((a, b) => b.score - a.score);
  const top = ranked[0] ? ranked[0].score : 0;
  const winners = ranked.filter((t) => t.score === top);
  const rows = ranked.map((t, i) => `
    <article class="podium" style="border-top:8px solid ${t.color}">
      <div class="place">${i + 1} МЕСТО</div>
      <h3>${esc(t.name)}</h3>
      <p style="font-family:var(--display);font-size:36px;margin:0">${t.score}</p>
    </article>`).join("");
  return `${ticker()}
    <header class="topbar">
      <div>
        <p class="eyebrow">приз в студию</p>
        <h1>${winners.map((t) => esc(t.name)).join(" + ")}</h1>
        <p class="sub">${winners.length > 1 ? "Ничья. Делите главный приз по-братски." : "Забирайте звание главных знатоков 90-х и право первыми выбирать кассету."}</p>
      </div>
      <div class="air" id="air"></div>
    </header>
    <div class="final-grid">${rows}</div>
    <section class="win" style="margin-top:14px">
      <div class="titlebar"><span>На чём держатся факты</span></div>
      <div class="win-body sources">
        <p>Вопросы охватывают телевидение, рекламу, российское и зарубежное кино, видеоигры и первые интернет-сервисы 90-х. Музыкальные фрагменты воспроизводятся официальными плеерами Яндекс Музыки, видеозадания — плеером Rutube.</p>
        <div class="row">
          <button class="btn primary" data-act="again">Ещё один эфир</button>
          <button class="btn" data-act="home">На заставку</button>
        </div>
      </div>
    </section>
    <div class="player" style="margin-top:12px">
      <iframe title="Финальная кассета" src="${yandex("111054057", "24757385")}" allow="autoplay; encrypted-media"></iframe>
    </div>`;
}

function startTimer() {
  clearInterval(state.timer);
  if (state.screen !== "question" || state.phase === "reveal") return;
  state.timer = setInterval(() => {
    if (state.phase === "reveal" || state.phase === "judge") return;
    state.left -= 0.25;
    const el = document.getElementById("timer");
    if (el) {
      el.textContent = String(Math.max(0, Math.ceil(state.left)));
      el.classList.toggle("hot", state.left <= 10);
    }
    if (state.left <= 0) clearInterval(state.timer);
  }, 250);
}

function startAir() {
  clearInterval(state.air);
  state.air = setInterval(() => {
    const el = document.getElementById("air");
    if (el) el.textContent = airText();
  }, 1000);
}

function openQuestion(id) {
  const item = findItem(id);
  if (!item || state.used[item.id]) return;
  audio.tone(660, 0.08, "square", 0.03);
  state.current = item;
  state.phase = "live";
  state.locked = {};
  state.buzz = null;
  state.left = item.seconds;
  state.screen = "question";
  paint();
  startTimer();
}

function award(teamId, delta) {
  const team = state.teams.find((t) => t.id === teamId);
  team.score += delta;
  audio.tone(delta > 0 ? 880 : 140, delta > 0 ? 0.15 : 0.25, delta > 0 ? "square" : "sawtooth", 0.05);
}

function reveal() {
  state.phase = "reveal";
  clearInterval(state.timer);
  state.used[state.current.id] = true;
  persist();
  paint();
}

function allOut() {
  return state.teams.every((t) => state.locked[t.id]);
}

function goRound(round) {
  state.round = round;
  state.screen = round === "final" ? "final" : round === "results" ? "results" : "board";
  state.finalPhase = "bet";
  persist();
  paint();
}

function nextRound() {
  if (state.round === "board") goRound("music");
  else if (state.round === "music") goRound("video");
  else if (state.round === "video") goRound("final");
  else goRound("results");
}

function readTeams() {
  return [...app.querySelectorAll("[data-team]")].map((input, i) => {
    const name = input.value.trim();
    if (!name) return null;
    return { id: "t" + i, name, color: PALETTE[i], score: 0 };
  }).filter(Boolean);
}

function modemStep() {
  audio.on();
  const run = () => {
    state.modem = Math.min(100, state.modem + 4);
    audio.tone(300 + state.modem * 8, 0.05, "square", 0.02);
    paint();
    if (state.modem < 100) setTimeout(run, 70);
    else audio.tone(880, 0.2, "square", 0.04);
  };
  run();
}
app.addEventListener("click", (event) => {
  const el = event.target.closest("[data-act]");
  if (!el || el.tagName === "FORM") return;
  const act = el.dataset.act;
  if (act === "modem") modemStep();
  if (act === "enter" || act === "home") {
    state.screen = "home";
    paint();
  }
  if (act === "teams") {
    state.screen = "teams";
    paint();
  }
  if (act === "rules") {
    const teams = readTeams();
    const warn = document.getElementById("team-warn");
    if (teams.length < 2) {
      if (warn) warn.hidden = false;
      return;
    }
    state.teams = teams;
    state.screen = "rules";
    paint();
  }
  if (act === "start") {
    audio.on();
    state.used = {};
    state.round = "board";
    state.startedAt = Date.now();
    state.teams.forEach((t) => { t.score = 0; });
    startAir();
    goRound("board");
  }
  if (act === "resume") resume();
  if (act === "open") openQuestion(el.dataset.id);
  if (act === "buzz") {
    if (state.phase !== "live" || state.locked[el.dataset.team]) return;
    audio.on();
    audio.tone(520, 0.07, "square", 0.04);
    state.buzz = el.dataset.team;
    state.phase = "type";
    document.getElementById("dock").innerHTML = dockHtml();
    const input = document.getElementById("answer-input");
    if (input) input.focus();
  }
  if (act === "unbuzz") {
    state.phase = "live";
    state.buzz = null;
    document.getElementById("dock").innerHTML = dockHtml();
  }
  if (act === "giveup") reveal();
  if (act === "force-yes") {
    award(state.buzz, state.current.value);
    reveal();
  }
  if (act === "force-no") {
    award(state.buzz, -state.current.value);
    state.locked[state.buzz] = true;
    state.buzz = null;
    persist();
    if (allOut()) reveal();
    else {
      state.phase = "live";
      paintScores();
      document.getElementById("dock").innerHTML = dockHtml();
    }
  }
  if (act === "close-q") {
    state.current = null;
    state.screen = "board";
    if (roundLeft() === 0) nextRound();
    else {
      persist();
      paint();
    }
  }
  if (act === "skip-round") nextRound();
  if (act === "lock-bets") {
    state.teams.forEach((t) => {
      const input = app.querySelector(`[data-bet="${t.id}"]`);
      const max = Math.max(0, t.score);
      let bet = Number(input.value);
      if (!Number.isFinite(bet) || bet < 0) bet = 0;
      if (bet > max) bet = max;
      state.bets[t.id] = Math.round(bet);
    });
    state.finalPhase = "paper";
    paint();
  }
  if (act === "final-type") {
    state.finalPhase = "type";
    paint();
  }
  if (act === "grade-final") {
    state.teams.forEach((t) => {
      const input = app.querySelector(`[data-final="${t.id}"]`);
      const ok = isRight(FINAL, input.value);
      t.score += ok ? state.bets[t.id] : -state.bets[t.id];
      state.finalMarks[t.id] = ok;
    });
    audio.tone(990, 0.2, "square", 0.05);
    goRound("results");
  }
  if (act === "again") {
    sessionStorage.removeItem("nazad90");
    state.screen = "teams";
    paint();
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target.closest("form[data-act='answer']");
  if (!form) return;
  event.preventDefault();
  const raw = document.getElementById("answer-input").value;
  if (isRight(state.current, raw)) {
    award(state.buzz, state.current.value);
    reveal();
    return;
  }
  state.phase = "judge";
  audio.tone(180, 0.12, "sawtooth", 0.04);
  document.getElementById("dock").innerHTML = dockHtml();
});

function paintScores() {
  state.teams.forEach((t) => {
    const el = document.querySelector(`[data-score="${t.id}"]`);
    if (el) el.textContent = String(t.score);
  });
}

function resume() {
  try {
    const data = JSON.parse(sessionStorage.getItem("nazad90"));
    if (!data || !data.teams || data.teams.length < 2) return;
    state.teams = data.teams;
    state.used = data.used || {};
    state.round = data.round || "board";
    state.startedAt = data.startedAt || Date.now();
    state.bets = data.bets || {};
    state.finalPhase = data.finalPhase || "bet";
    state.screen = data.screen || "board";
    if (!["board", "final", "results"].includes(state.screen)) state.screen = "board";
    startAir();
    paint();
  } catch (err) {
    state.screen = "home";
    paint();
  }
}

function bootVisits() {
  const key = "nazad90-visits";
  const n = Number(localStorage.getItem(key) || "18420") + 1;
  localStorage.setItem(key, String(n));
  state.visits = n;
}

bootVisits();
paint();
startAir();
