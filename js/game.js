/* Командный эфир «Назад в 90-е». Медиа не скачиваются: треки идут
   официальным плеером Яндекс Музыки, ролики — плеером Rutube. */

const CATS = [
  { id: "tv", title: "ТЕЛЕЯЩИК" },
  { id: "money", title: "ЛАРЁК" },
  { id: "street", title: "КИНО И УЛИЦА" },
  { id: "net", title: "СВЯЗЬ" }
];

const BOARD = [
  {
    id: "tv-100", cat: "tv", value: 100, seconds: 30,
    q: "«Поле чудес» впервые вышло 25 октября 1990 года. Первые выпуски вёл не Якубович. Кто?",
    a: "Владислав Листьев",
    any: ["листьев"],
    note: "Якубович принял передачу 1 ноября 1991 года. Название взяли из «Золотого ключика»: поле чудес в Стране дураков. Это русский «Колесо фортуны» телекомпании ВИD."
  },
  {
    id: "tv-200", cat: "tv", value: 200, seconds: 30,
    q: "Игрок «Угадай мелодию» рисковал и говорил фразу, которая до сих пор жива: «Я угадаю эту мелодию с … нот». С скольких?",
    a: "С трёх нот",
    any: ["трех", "три нот", "3 нот"],
    note: "Передачу вёл Валдис Пельш. Идея была последним проектом Владислава Листьева: он успел найти ведущего, премьеру 3 апреля 1995 года уже не увидел. В студии играл живой оркестр."
  },
  {
    id: "tv-300", cat: "tv", value: 300, seconds: 35,
    q: "Валдис Пельш проверял в ней «музыкальную грамотность по курсу Центробанка». В каком году «Угадай мелодию» впервые вышла на ОРТ?",
    a: "1995 год. Премьера — 3 апреля",
    year: "1995",
    note: "Первый канал тогда только стал ОРТ: общественное российское телевидение заработало 1 апреля 1995-го, передача вышла через два дня. До 1999 года её делала телекомпания ВИD."
  },
  {
    id: "money-100", cat: "money", value: 100, seconds: 25,
    q: "Лёня Голубков смотрит в камеру и говорит: «Я не халявщик, я …». Продолжите.",
    a: "Партнёр",
    any: ["партнер"],
    note: "Реклама АО «МММ» 1994 года. Акции номиналом 1000 рублей начали продавать 1 февраля 1994-го. Вкладчиков, по разным оценкам, было от 2 до 15 миллионов."
  },
  {
    id: "money-200", cat: "money", value: 200, seconds: 30,
    q: "1 января 1998 года в кошельках убрали нули. Сколько старых рублей меняли на один новый?",
    a: "1000 старых рублей = 1 новый",
    denom: true,
    note: "Указ Бориса Ельцина вышел 4 августа 1997 года. Старые и новые купюры ходили параллельно весь 1998-й, обмен неденоминированных денег тянулся до 2003 года. На новых монетах — Георгий Победоносец и двуглавый орёл."
  },
  {
    id: "money-300", cat: "money", value: 300, seconds: 40,
    q: "Три буквы, которые в 1994-м были на каждой тумбе. Аббревиатура — фамилии учредителей: два брата и Ольга Мельникова. Назовите фамилии.",
    a: "Мавроди, Мавроди и Мельникова",
    groups: [["мавроди"], ["мельников"]],
    note: "Сергей Мавроди, его брат Вячеслав и Ольга Мельникова. Компания существовала с 1989 года как кооператив, а финансовой пирамидой стала в 1994-м. Банкротом АООТ «МММ» признали в 1997-м."
  },
  {
    id: "street-100", cat: "street", value: 100, seconds: 30,
    q: "Он снял «Брата» и «Брата 2». Фамилия режиссёра?",
    a: "Алексей Балабанов",
    any: ["балабанов"],
    note: "«Брат» вышел в 1997-м, «Брат 2» — в 2000-м. Данилу Багрова сыграл Сергей Бодров-младший. Любимая группа героя — «Наутилус Помпилиус»: в фильме звучат «Крылья»."
  },
  {
    id: "street-200", cat: "street", value: 200, seconds: 30,
    q: "«Вот скажи мне, американец, в чём сила?» В каком фильме это говорят?",
    a: "«Брат 2»",
    brat2: true,
    note: "Ответ Данилы — «сила в правде». Это уже продолжение 2000 года, не первый «Брат». Съёмки были и в Москве, и в Америке, а фраза уехала в речь так же прочно, как «не брат ты мне»."
  },
  {
    id: "street-300", cat: "street", value: 300, seconds: 40,
    q: "31 января 1990 года здесь с рассвета стояли тысячи людей. За день обслужили больше 30 тысяч гостей — тогдашний мировой рекорд сети. Что открылось и на какой площади?",
    a: "«Макдоналдс» на Пушкинской площади",
    groups: [["макдон", "макдак", "mcdonald"], ["пушкин"], ["1990"]],
    note: "Совместное предприятие с канадской компанией договорились создать ещё в 1988-м. Внутри было 700–900 мест. Предыдущий рекорд первого дня принадлежал Будапешту: около 9 тысяч гостей."
  },
  {
    id: "net-100", cat: "net", value: 100, seconds: 25,
    q: "Зелёный цветочек, звук «оу-оу» и номер UIN. Как в России звали этот мессенджер?",
    a: "Аська",
    any: ["аськ", "icq"],
    note: "ICQ сделала израильская Mirabilis в 1996 году. Пока городской телефон был занят модемом, на аську писали ночами: дневной трафик стоил дороже. Зелёный цветок значил «я в сети»."
  },
  {
    id: "net-200", cat: "net", value: 200, seconds: 30,
    q: "Рамблер открылся раньше, в 1996-м. Этот поисковик показали 23 сентября 1997 года на выставке Softool и обещали, что «найдётся всё». В каком году это было?",
    a: "1997",
    year: "1997",
    note: "Имена, из которых вырос Яндекс, — Аркадий Волож и Илья Сегалович. Само слово Yandex сначала носила программа поиска по жёсткому диску, в интернет её вывели в 1997-м."
  },
  {
    id: "net-300", cat: "net", value: 300, seconds: 35,
    q: "Слонёнок, слоган «Денди — играют все!» и цена на старте около 39 000 рублей. В каком году приставка поступила в продажу?",
    a: "1992 год, 17 декабря",
    year: "1992",
    note: "Dendy — клон Famicom, который в России раскручивала компания Steepler. Слонёнка нарисовал аниматор Иван Максимов. Музыку ролика заказали группе «Несчастный случай», слоган придумал Андрей Гуваков. Продажи стартовали 17 декабря 1992-го."
  }
];

const MUSIC = [
  {
    id: "m0", value: 200, seconds: 35,
    title: "Кассета 1",
    q: "Чья это кассета? Хватит названия группы.",
    lyric: "Крошка моя, я по тебе скучаю.\nЯ от тебя письма не получаю.",
    a: "«Руки вверх!»",
    any: ["руки вверх", "рукивверх", "руки в верх"],
    track: "111054057", album: "24757385",
    note: "Сергей Жуков и Алексей Потехин. «Крошка моя» вышла в 1998-м на альбоме «Сделай ещё громче!» и звучала из каждого ларька, где продавали кассеты."
  },
  {
    id: "m1", value: 200, seconds: 35,
    title: "Кассета 2",
    q: "Хит 1996 года. Кто поёт?",
    lyric: "Да и на небе тучи, а тучи, тучи.\nА тучи, как люди, они одиноки.",
    a: "«Иванушки International»",
    any: ["ивануш"],
    track: "2216394", album: "220108",
    note: "Песню «Тучи» написал Игорь Матвиенко на стихи Александра Шаганова. В первой записи ещё поёт Игорь Сорин: он ушёл из группы и погиб в 1998 году. Продюсер едва не распустил трио после неудачной «Вселенной» — «Тучи» его спасли."
  },
  {
    id: "m2", value: 200, seconds: 35,
    title: "Кассета 3",
    q: "Альбом «200 по встречной», 2001 год. Кто исполняет?",
    lyric: "Небо уронит ночь на ладони.\nНас не догонят, нас не догонят.",
    a: "t.A.T.u.",
    any: ["тату", "tatu", "t a t u", "та ту"],
    track: "59079", album: "6980330",
    note: "Лена Катина и Юлия Волкова, продюсер Иван Шаповалов. Название группы читали как «Та любит ту». Английская версия Not Gonna Get Us разъехалась далеко за пределы «Русского радио»."
  },
  {
    id: "m3", value: 200, seconds: 40,
    title: "Кассета 4",
    q: "Дебютный альбом 1999 года, Уфа. Кто поёт?",
    lyric: "Я искала тебя годами долгими,\nдворами тёмными…\nГде я рисовала тебя гуашью.",
    a: "Земфира",
    any: ["земфир"],
    track: "732401", album: "81431",
    note: "«Искала» — с первого альбома Земфиры, который вышел в 1999-м. Строчка про гуашь узнаётся с двух слов: так в нулевые спорили, чей это альбом лежит в дисководе."
  }
];

const VIDEOS = [
  {
    id: "v0", value: 250, seconds: 45,
    title: "Ролик с тумбы",
    q: "Перед вами реклама 1994 года. Как зовут старшего брата Лёни Голубкова?",
    a: "Иван",
    any: ["иван", "ваня"],
    video: "bfb0417ac4be09cb0feb5596e13f9097",
    note: "Иван Голубков называет брата халявщиком, Лёня отвечает, что он партнёр. Ролик крутили так часто, что фамилия Голубков на время стала нарицательной."
  },
  {
    id: "v1", value: 250, seconds: 40,
    title: "Клип, который любит Данила",
    q: "Герой Сергея Бодрова-младшего слушает эту группу почти как радиоточку. Как называется фильм 1997 года?",
    a: "«Брат»",
    brat1: true,
    video: "c01c39276cff23dbf664b05b1fe228cd",
    note: "Это «Крылья» «Наутилуса Помпилиуса». В «Брате» Балабанова кассета Бутусова — характер Данилы: спокойный, упрямый и немного не от мира ларьков."
  },
  {
    id: "v2", value: 250, seconds: 40,
    title: "Перед сном",
    q: "Назовите поросёнка, зайца и ворону из этой передачи.",
    a: "Хрюша, Степашка и Каркуша",
    groups: [["хрюш"], ["степаш"], ["каркуш"]],
    video: "c66e0e6c84b41dd71defbd773a50fe77",
    note: "Четвёртый постоянный сосед — пёс Филя. «Спокойной ночи, малыши» пережили и советский эфир, и девяностые: для очень многих это был единственный спокойный кадр дня."
  }
];

const FINAL = {
  q: "В новогоднем обращении Борис Ельцин говорит, что уходит. Назовите точную дату обращения и фамилию того, кто становится и.о. президента.",
  a: "31 декабря 1999 года. Владимир Путин",
  note: "Речь запомнилась формулой «Я устал, я ухожу». Путин исполнял обязанности президента с этой ночи, выборы прошли 26 марта 2000 года.",
  check(raw) {
    const n = norm(raw);
    const digits = String(raw).replace(/\D/g, "");
    const date = digits.includes("31121999") || (n.includes("31") && n.includes("1999") && n.includes("декабр"));
    return date && n.includes("путин");
  }
};

const PALETTE = ["#ff2bd6", "#39fff2", "#d6ff4a", "#ffe14a", "#ff7a18"];
const PRESETS = ["Малиновые", "Челноки", "Аська", "Денди", "Партнёры"];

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
  const line = " ★ ДОБРО ПОЖАЛОВАТЬ В РУНЕТ ★ САМЫЙ ЧЕСТНЫЙ ЛАРЁК ЗНАНИЙ ★ БЕЗ ВАУЧЕРОВ, НО С ПЕЙДЖЕРОМ ★ ДОБАВЬТЕ САЙТ В ИЗБРАННОЕ ★ ЛУЧШЕ ВСЕГО СМОТРЕТЬ НА ПЕНТИУМЕ И НА ДУШЕ ★ ";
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
        <p class="sub">Командная своя игра про ларьки, пейджер, «Брата», МММ и кассеты. Один экран на всех, эфир на 20–30 минут.</p>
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
          <p class="radio-note">Пока собираетесь: «Владивосток 2000», «Мумий Тролль», альбом «Морская», 1997. На вопрос эта песня не загадана — можно не зажимать уши.</p>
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
          <li>Своя игра — 12 вопросов. Потом 4 кассеты, 3 ролика и суперигра со ставкой. Вместе около 25 минут, если не спорить дольше таймера.</li>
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
      [100, 200, 300].map((value) => CATS.map((c) => {
        const item = BOARD.find((q) => q.cat === c.id && q.value === value);
        const done = state.used[item.id];
        return `<button class="cell${done ? " done" : ""}" data-act="open" data-id="${item.id}" ${done ? "disabled" : ""}>${done ? "СЫГРАНО" : value}</button>`;
      }).join("")).join("");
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
        <p class="sub">${winners.length > 1 ? "Ничья. Делите малиновый пиджак по-братски." : "Забирайте малиновый пиджак и право первым выбирать кассету."}</p>
      </div>
      <div class="air" id="air"></div>
    </header>
    <div class="final-grid">${rows}</div>
    <section class="win" style="margin-top:14px">
      <div class="titlebar"><span>На чём держатся факты</span></div>
      <div class="win-body sources">
        <p>Деноминация 1000:1 с 1 января 1998 — указ президента от 4 августа 1997 года № 822. «Поле чудес»: первый эфир 25 октября 1990, Листьев, с 1 ноября 1991 Якубович — Первый канал. «Угадай мелодию»: премьера 3 апреля 1995, Валдис Пельш, проект Листьева. «Макдоналдс» на Пушкинской — 31 января 1990, больше 30 тысяч гостей в первый день (РИА Новости). Яндекс публично показали 23 сентября 1997 на Softool. Dendy поступила в продажу 17 декабря 1992, слоган «Денди — играют все». МММ: Сергей и Вячеслав Мавроди, Ольга Мельникова, пирамида с 1994 года. Алсу на «Евровидении-2000» в этой игре не спрашивается, но если спор зайдёт не туда: песня Solo, 2 место. Треки крутит Яндекс Музыка, ролики — Rutube.</p>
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
