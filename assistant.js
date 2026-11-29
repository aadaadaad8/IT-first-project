/* =========================================================
   Book Assistant — indirect-question quiz
   The visitor answers a few lifestyle-style questions (none of them
   asks directly for a genre). Every answer adds weight to hidden
   "reading themes"; books in data.js are then scored against them.
   Works in Persian (default) and English.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menuButton");
  if (window.innerWidth < 900) document.body.classList.add("rail-hidden");
  if (menuButton) {
    menuButton.addEventListener("click", () => {
      document.body.classList.toggle("rail-hidden");
    });
  }

  const root = document.getElementById("quizRoot");
  if (!root || typeof books === "undefined") return;

const EXTRA_TAGS = [
    ["book", "Bermuda Triangle", "paranormal, mystery, non-fiction"],
    ["book", "Horse Whisperer", "romance, novel"],
    ["book", "The Outsiders", "young adult, coming-of-age, novel"],
    ["book", "Guess How Much I Love You", "children's picture book"],
    ["authors", "Clavell", "historical novel, adventure"],
    ["book", "Poky Little Puppy", "children's picture book"],
    ["book", "Perfume", "crime novel, historical novel"],
    ["book", "Grapes of Wrath", "novel, classic"],
    ["book", "Shadow of the Wind", "mystery, gothic, novel"],
    ["book", "Interpreter of Maladies", "short stories, fiction"],
    ["authors", "Michelle Obama", "memoir, autobiography"],
    ["book", "Tuesdays with Morrie", "memoir, inspirational, non-fiction"],
    ["book", "God's Little Acre", "novel, classic"],
    ["book", "Follow Your Heart", "novel, inspirational"],
    ["book", "A Wrinkle in Time", "science fantasy, fantasy, science fiction, children's, young adult"],
    ["book", "Long Walk to Freedom", "autobiography, memoir, political, history"],
    ["book", "Old Man and the Sea", "novella, classic, adventure"],
    ["book", "Life After Life", "non-fiction, spiritual"],
    ["book", "Peyton Place", "novel, drama"],
    ["book", "Me Before You", "romance, novel"],
    ["book", "Norwegian Wood", "novel, romance, coming-of-age"],
    ["book", "The Plague", "philosophical novel, classic, novel"],
    ["book", "No Longer Human", "novel, psychological"],
    ["book", "Man's Search for Meaning", "memoir, psychology, philosophy, war"],
    ["book", "Divine Comedy", "epic poem, classic, spiritual"],
    ["book", "The Prophet", "philosophy, spiritual"],
    ["book", "Striped Pyjamas", "historical novel, war, young adult"],
    ["book", "The Gruffalo", "children's picture book"],
    ["book", "Tobacco Road", "novel, classic"],
    ["book", "Ronia", "children's fantasy, adventure, children's novel"],
    ["book", "Cat in the Hat", "children's picture book"],
    ["book", "Diana: Her True Story", "biography, non-fiction"],
    ["book", "The Help", "historical novel, fiction"],
    ["book", "Catch-22", "satire, war, novel, classic"],
    ["book", "The Stranger", "philosophical novel, classic, novel"],
    ["book", "Eye of the Needle", "thriller, war, spy"],
    ["book", "Lovely Bones", "novel, mystery"],
    ["book", "Wild Swans", "autobiography, memoir, history, family saga"],
    ["book", "Santa Evita", "novel, historical novel"],
    ["book", "Un di Velt", "memoir, autobiography, war, history"],
    ["book", "Confucius from the Heart", "philosophy, self-help"],
    ["book", "The Total Woman", "self-help, relationships, marriage"],
    ["book", "Knowledge-value Revolution", "economics, business, non-fiction"],
    ["book", "Problems in China", "economics, non-fiction"],
    ["book", "What Color Is Your Parachute", "career, self-help, business, non-fiction"],
    ["book", "Dukan Diet", "diet, health, non-fiction"],
    ["book", "Joy of Sex", "sexology, manual, relationships"],
    ["book", "Gospel According to Peanuts", "religion, christian"],
    ["book", "Subtle Art of Not Giving", "self-help, non-fiction"],
    ["book", "Life of Pi", "adventure, philosophical novel, novel"],
    ["book", "The Front Runner", "romance, novel"],
    ["book", "The Goal", "business, business fable, management"],
    ["book", "Fahrenheit 451", "dystopian, science fiction, novel"],
    ["book", "Angela's Ashes", "memoir, autobiography"],
    ["book", "Experiments with Truth", "autobiography, memoir, political, spiritual"],
    ["book", "Bridget Jones", "romance, humor, comedy, novel"]
  ];
  /* ---------- 1. Hidden reading themes ---------- */
  // Each theme is detected in a book's genre text (+ EXTRA_TAGS above).
  const THEMES = {
    fantasy:    { re: /fantasy|magic realism/,                                       fa: "فانتزی و جادو",          en: "fantasy & magic" },
    scifi:      { re: /science fiction|science fantasy|sci-?fi/,                     fa: "علمی‌تخیلی",              en: "science fiction" },
    dystopia:   { re: /dystopi/,                                                     fa: "دیستوپیا",                en: "dystopia" },
    mystery:    { re: /mystery|crime|detective/,                                     fa: "معمایی و جنایی",          en: "mystery & crime" },
    thriller:   { re: /thriller|spy|horror|gothic/,                                  fa: "هیجانی و تعلیقی",         en: "suspense" },
    romance:    { re: /romanc/,                                                      fa: "عاشقانه",                 en: "romance" },
    historical: { re: /histor|\bwar\b|epic/,                                         fa: "تاریخی و جنگ",            en: "history & war" },
    adventure:  { re: /adventure|robinsonade|travel/,                                fa: "ماجراجویی",               en: "adventure" },
    children:   { re: /child|picture book/,                                          fa: "کودکانه",                 en: "children's" },
    ya:         { re: /young adult|coming-of-age|coming of age|bildungsroman/,       fa: "نوجوانانه و دوران رشد",   en: "coming-of-age" },
    family:     { re: /family|saga/,                                                 fa: "داستان خانوادگی",         en: "family stories" },
    memoir:     { re: /memoir|autobiograph|biograph/,                                fa: "خاطرات و زندگینامه",      en: "memoir & biography" },
    selfhelp:   { re: /self-help|motivational|inspirational|career|business|management|leadership|parable/, fa: "رشد فردی و انگیزشی", en: "self-growth" },
    psychology: { re: /psycholog/,                                                   fa: "روانشناسی",               en: "psychology" },
    science:    { re: /popular science|astrophys|cosmolog|anthropolog|social science(?! fiction)/, fa: "علم و کیهان", en: "science & cosmos" },
    philosophy: { re: /philosoph|spiritual|new-age|religio|christian/,               fa: "فلسفه و معنویت",          en: "philosophy & spirit" },
    satire:     { re: /satir|humor|comedy|political/,                                fa: "طنز و نگاه انتقادی",      en: "satire & humour" },
    story:      { test: (m) => /novel|novella|short stories/.test(m) || (/fiction/.test(m) && !/non-fiction|nonfiction/.test(m)),
                                                                                     fa: "رمان و داستان",           en: "narrative fiction" }
  };

  const ERA_LABEL = {
    classic: { fa: "کلاسیک (قبل از ۱۹۵۰)", en: "classic era" },
    mid:     { fa: "نیمه‌ی دوم قرن بیستم", en: "mid-century" },
    modern:  { fa: "دوران جدید",           en: "modern era" }
  };

  const REGION_LABEL = {
    east:    { fa: "شرق آسیا",              en: "East Asia" },
    europe:  { fa: "اروپا",                 en: "Europe" },
    english: { fa: "دنیای انگلیسی‌زبان",    en: "English-speaking world" }
  };

  const REGION_LANGS = {
    east: ["japanese", "chinese"],
    europe: ["french", "german", "russian", "italian", "spanish", "swedish", "norwegian", "dutch", "czech", "portuguese", "yiddish"],
    english: ["english"]
  };

  /* ---------- 2. The questions ---------- */
  // w = theme weights, era / region = optional bonus category.
  const QUESTIONS = [
    {
      fa: "یه روز کاملاً بی‌برنامه جلوته. اول از همه کدوم بیشتر وسوسه‌ت می‌کنه؟",
      en: "You wake up to a day with absolutely no plans. What pulls you in first?",
      options: [
        { fa: "برم جایی که تا حالا ندیدم رو کشف کنم", en: "Head out and explore somewhere I've never been", w: { adventure: 3, science: 1 } },
        { fa: "تو خونه بمونم و یه معما یا مستند پرونده‌های حل‌نشده ببینم", en: "Stay in with a puzzle or a documentary about an unsolved case", w: { mystery: 3, thriller: 2 } },
        { fa: "یه پیاده‌روی طولانی تنها و فکر کردن به همه‌چیز", en: "Take a long walk alone and think about everything", w: { philosophy: 3, psychology: 2, story: 1 } },
        { fa: "دور یه سفره‌ی بزرگ جمع کردن آدم‌هایی که دوستشون دارم", en: "Gather the people I love around one big table", w: { family: 3, romance: 1, satire: 1 } }
      ]
    },
    {
      fa: "فردا صبح قراره تو یه جای جدید چشم باز کنی. کدوم رو انتخاب می‌کنی؟",
      en: "Tomorrow you'll wake up somewhere new. Which place do you pick?",
      options: [
        { fa: "یه قلعه‌ی سنگی بالای مه", en: "A stone castle above the mist", w: { fantasy: 3, historical: 1, thriller: 1 } },
        { fa: "یه ایستگاه تحقیقاتی ساکت که دور یه سیاره‌ی دوردست می‌چرخه", en: "A quiet research station orbiting a distant planet", w: { scifi: 3, science: 2, dystopia: 1 } },
        { fa: "یه کوچه‌ی باریک تو یه شهر قدیمی و شلوغ", en: "A narrow street in an old, busy city", w: { story: 2, romance: 1, historical: 1, family: 1 } },
        { fa: "یه کلبه‌ی چوبی لب دریا", en: "A wooden cabin at the edge of the sea", w: { philosophy: 2, memoir: 2, adventure: 1 } }
      ]
    },
    {
      fa: "دوستت یه مشکل جدی داره. معمولاً چطور کمکش می‌کنی؟",
      en: "A close friend is in trouble. How do you usually help?",
      options: [
        { fa: "باهاش یه برنامه‌ی قدم‌به‌قدم می‌چینم", en: "Build a step-by-step plan with them", w: { selfhelp: 3 } },
        { fa: "خوب گوش می‌دم تا بفهمم ته ماجرا چیه", en: "Listen closely to understand what's really underneath", w: { psychology: 3, family: 1, memoir: 1 } },
        { fa: "با یه شوخی حال‌وهواش رو عوض می‌کنم", en: "Lighten the mood with a joke", w: { satire: 3, ya: 1 } },
        { fa: "فوراً دست به کار می‌شم و کاری می‌کنم", en: "Jump in and do something right away", w: { adventure: 2, thriller: 2, historical: 1 } }
      ]
    },
    {
      fa: "شب فیلم‌دیدنه. کدوم رو می‌ذاری؟",
      en: "It's movie night. Which one do you put on?",
      options: [
        { fa: "فیلمی که آخرش یه پیچ غیرمنتظره داره", en: "One with a twist you never see coming", w: { mystery: 3, thriller: 2 } },
        { fa: "یه حماسه‌ی بزرگ که تو یه دوره‌ی دیگه می‌گذره", en: "A sweeping epic set in another era", w: { historical: 3, adventure: 1 } },
        { fa: "یه عاشقانه‌ای که آدم رو به گریه بندازه", en: "A love story that makes you tear up", w: { romance: 3, ya: 1 } },
        { fa: "یه انیمیشن ماجراجویانه که همه‌ی خانواده بتونن ببینن", en: "An animated adventure the whole family can enjoy", w: { children: 3, fantasy: 2 } }
      ]
    },
    {
      fa: "بعد از تموم شدن یه داستان، دوست داری چی باهات بمونه؟",
      en: "When a story ends, what do you want to carry with you?",
      options: [
        { fa: "یه نگاه تازه به اینکه دنیا چطور کار می‌کنه", en: "A fresh way of seeing how the world works", w: { science: 2, philosophy: 2, selfhelp: 1 } },
        { fa: "حس اینکه زندگی یکی دیگه رو زندگی کردم", en: "The feeling of having lived someone else's life", w: { memoir: 2, story: 2, family: 1 } },
        { fa: "قلبی که تا آخرین صفحه تند می‌زد", en: "A heart that raced until the very last page", w: { thriller: 3, mystery: 1, adventure: 1 } },
        { fa: "یه حس گرم و آرامش‌بخش", en: "A warm, comforting feeling", w: { children: 2, family: 2, romance: 1 } }
      ]
    },
    {
      fa: "ریتم دلخواهت موقع خوندن چطوره؟",
      en: "What's your ideal reading rhythm?",
      options: [
        { fa: "نمی‌تونم زمینش بذارم؛ یه شبه تمومش می‌کنم", en: "I can't put it down — I'd finish it in one night", w: { thriller: 2, mystery: 2, adventure: 1 } },
        { fa: "آروم و با مزه‌مزه کردن هر جمله", en: "Slow, savouring every sentence", w: { story: 2, philosophy: 2, memoir: 1 } },
        { fa: "تکه‌تکه و هر بار چند صفحه", en: "In small pieces, a few pages at a time", w: { selfhelp: 2, children: 1, satire: 1 } }
      ]
    },
    {
      fa: "تو یه مغازه‌ی عتیقه‌فروشی فقط می‌تونی یه چیز برداری. کدوم؟",
      en: "In an antique shop you can take only one thing home. Which?",
      options: [
        { fa: "یه نامه‌ی زردشده‌ی بیشتر از صد ساله", en: "A yellowed letter more than a century old", era: "classic" },
        { fa: "یه صفحه‌ی گرامافون از دهه‌ی هفتاد", en: "A vinyl record from the 1970s", era: "mid" },
        { fa: "یه وسیله‌ی کاملاً نو که تازه اومده", en: "A brand-new gadget that just came out", era: "modern" },
        { fa: "فرقی نداره؛ فقط قصه‌ش مهمه", en: "I don't care about age — only the story behind it", w: { story: 1 } }
      ]
    },
    {
      fa: "یه غریبه حاضره از هرجای دنیا برات قصه بگه. از کجا می‌خوای؟",
      en: "A stranger offers to tell you a story from anywhere. Where from?",
      options: [
        { fa: "شرق آسیا؛ ژاپن یا چین", en: "East Asia — Japan or China", region: "east" },
        { fa: "اروپای قدیمی؛ فرانسه، روسیه، آلمان، ایتالیا...", en: "Old Europe — France, Russia, Germany, Italy…", region: "europe" },
        { fa: "دنیای انگلیسی‌زبان", en: "The English-speaking world", region: "english" },
        { fa: "غافلگیرم کن", en: "Surprise me", w: { adventure: 1 } }
      ]
    },
    {
      fa: "احتمالاً اولین نفری که کتابی رو که انتخاب می‌کنم می‌خونه کیه؟",
      en: "Who will most likely read the book you pick first?",
      options: [
        { fa: "فقط خودم", en: "Just me", w: {} },
        { fa: "یه بچه‌ی عزیز تو زندگیم", en: "A child I care about", w: { children: 4 } },
        { fa: "یه نوجوون دوست‌داشتنی", en: "A teenager I care about", w: { ya: 4, fantasy: 1 } },
        { fa: "یه دوستی که عاشق بحث و گفتگوئه", en: "A friend who loves a good debate", w: { philosophy: 1, satire: 2, science: 1 } }
      ]
    }
  ];

  /* ---------- 3. UI text ---------- */
  const TEXT = {
    introTitle: { fa: "کتابِ مناسبِ تو کدومه؟", en: "Which book fits you?" },
    introText: {
      fa: "به چند سؤال ساده جواب بده؛ هیچ‌کدوم مستقیم درباره‌ی ژانر نیست. از روی انتخاب‌هات، از بین کتاب‌های لیست مناسب‌ترین‌ها رو پیشنهاد می‌دم.",
      en: "Answer a few easy questions — none of them asks about genres directly. From your choices, I'll pick the best matches from the book list."
    },
    start: { fa: "شروع کنیم", en: "Let's start" },
    question: { fa: "سؤال", en: "Question" },
    of: { fa: "از", en: "of" },
    back: { fa: "قبلی", en: "Back" },
    resultTitle: { fa: "پیشنهادهای مخصوص تو", en: "Your picks" },
    profile: { fa: "حال‌وهوای خوندنِ تو:", en: "Your reading mood:" },
    match: { fa: "مناسب برای تو چون:", en: "Fits you because:" },
    topSeller: { fa: "از پرفروش‌ترین‌های لیست", en: "One of the best-selling books in the list" },
    more: { fa: "۳ پیشنهاد دیگه", en: "Show 3 more" },
    retake: { fa: "دوباره امتحان کن", en: "Retake the quiz" },
    list: { fa: "نمایش در فهرست", en: "Show in Book List" },
    details: { fa: "جزئیات کتاب", en: "View details" },
    copies: { fa: (n) => `حدود ${n} میلیون نسخه`, en: (n) => `about ${n}M copies sold` }
  };

  /* ---------- 4. Book features ---------- */
  const entries = books.map((book) => {
    let tags = "";
    EXTRA_TAGS.forEach(([field, find, extra]) => {
      const src = String(book[field === "book" ? "book" : "authors"] ?? "").toLowerCase();
      if (src.includes(find.toLowerCase())) tags += (tags ? ", " : "") + extra;
    });
    const meta = (String(book.genre ?? "") + " " + tags).toLowerCase();

    const themes = new Set();
    Object.keys(THEMES).forEach((id) => {
      const t = THEMES[id];
      if (t.test ? t.test(meta) : t.re.test(meta)) themes.add(id);
    });

    const year = Number(book.firstPublished) || 0;
    const era = year < 1950 ? "classic" : year < 1990 ? "mid" : "modern";
    const lang = String(book.originalLanguage ?? "").toLowerCase();
    let region = "other";
    Object.keys(REGION_LANGS).forEach((r) => { if (REGION_LANGS[r].includes(lang)) region = r; });

    return { book, themes, era, region };
  });

  /* ---------- 5. Scoring ---------- */
  function buildProfile(answers) {
    const weights = {};
    let era = null;
    let region = null;

    answers.forEach((optionIndex, qIndex) => {
      if (optionIndex == null) return;
      const opt = QUESTIONS[qIndex].options[optionIndex];
      Object.keys(opt.w || {}).forEach((t) => { weights[t] = (weights[t] || 0) + opt.w[t]; });
      if (opt.era) era = opt.era;
      if (opt.region) region = opt.region;
    });

    return { weights, era, region };
  }

  function rank(profile) {
    const wantsChildren = (profile.weights.children || 0) > 0;

    return entries
      .map((entry) => {
        let score = 0;
        const reasons = [];

        entry.themes.forEach((t) => {
          const w = profile.weights[t] || 0;
          if (w > 0) { score += w; reasons.push({ id: t, w }); }
        });

        if (profile.era && entry.era === profile.era) {
          score += 2;
          reasons.push({ id: "era:" + entry.era, w: 2 });
        }
        if (profile.region && entry.region === profile.region) {
          score += 2.5;
          reasons.push({ id: "region:" + entry.region, w: 2.5 });
        }

        // Keep picture books out of results for people who never hinted at kids.
        if (entry.themes.has("children") && !wantsChildren) score -= 3;

        // Tiny tie-breaker: more popular books first.
        score += Math.min((entry.book.approximateSalesInMillions || 0) / 1000, 0.2);

        reasons.sort((a, b) => b.w - a.w);
        return { entry, score, reasons };
      })
      .filter((item) => item.score > 0 && item.reasons.length > 0)
      .sort((a, b) => b.score - a.score ||
        (b.entry.book.approximateSalesInMillions || 0) - (a.entry.book.approximateSalesInMillions || 0));
  }

  function pickDiverse(ranked, count, skip) {
    const picked = [];
    const authors = new Set(skip.map((i) => i.entry.book.authors));
    for (const item of ranked) {
      if (picked.length >= count) break;
      if (skip.includes(item)) continue;
      if (authors.has(item.entry.book.authors)) continue; // one book per author
      authors.add(item.entry.book.authors);
      picked.push(item);
    }
    return picked;
  }

  function topSellersFallback(count) {
    const sorted = entries.slice().sort(
      (a, b) => (b.book.approximateSalesInMillions || 0) - (a.book.approximateSalesInMillions || 0)
    );
    const out = [];
    const authors = new Set();
    sorted.forEach((entry) => {
      if (out.length >= count || authors.has(entry.book.authors)) return;
      authors.add(entry.book.authors);
      out.push({ entry, score: 0, reasons: [], fallback: true });
    });
    return out;
  }

  function labelFor(id, lang) {
    if (id.startsWith("era:")) return ERA_LABEL[id.slice(4)][lang];
    if (id.startsWith("region:")) return REGION_LABEL[id.slice(7)][lang];
    return THEMES[id][lang];
  }

  /* ---------- 6. Rendering ---------- */
  const state = { lang: "fa", step: -1, answers: [], shown: 3, picks: null, ranked: null };

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    Object.keys(props || {}).forEach((k) => {
      const v = props[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    });
    kids.flat().forEach((kid) => {
      if (kid == null || kid === false) return;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    });
    return el;
  }

  const t = (key) => TEXT[key][state.lang];

  function langToggle() {
    const make = (code, label) => h("button", {
      type: "button",
      class: "quiz-lang-btn" + (state.lang === code ? " is-active" : ""),
      "aria-pressed": String(state.lang === code),
      onclick: () => { state.lang = code; render(); }
    }, label);
    return h("div", { class: "quiz-lang", dir: "ltr" }, make("fa", "فارسی"), make("en", "English"));
  }

  function renderIntro() {
    return [
      h("div", { class: "quiz-intro" },
        h("h3", { class: "quiz-title" }, t("introTitle")),
        h("p", { class: "quiz-lead" }, t("introText")),
        h("button", { type: "button", class: "quiz-primary", onclick: () => { state.step = 0; render(); } }, t("start"))
      )
    ];
  }

  function renderQuestion() {
    const q = QUESTIONS[state.step];
    const total = QUESTIONS.length;
    const selected = state.answers[state.step];

    const options = q.options.map((opt, i) =>
      h("button", {
        type: "button",
        class: "quiz-option" + (selected === i ? " is-selected" : ""),
        onclick: () => {
          state.answers[state.step] = i;
          // Short pause so the selected state is visible before moving on.
          setTimeout(() => {
            if (state.step < total - 1) state.step += 1;
            else finish();
            render();
          }, 160);
          render();
        }
      },
        h("span", { class: "quiz-option-dot", "aria-hidden": "true" }),
        h("span", {}, opt[state.lang])
      )
    );

    return [
      h("div", { class: "quiz-progress-label" }, `${t("question")} ${state.step + 1} ${t("of")} ${total}`),
      h("div", { class: "quiz-progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(state.step + 1) },
        h("span", { style: `width:${((state.step + 1) / total) * 100}%` })),
      h("h3", { class: "quiz-question" }, q[state.lang]),
      h("div", { class: "quiz-options" }, options),
      h("div", { class: "quiz-nav" },
        state.step > 0
          ? h("button", { type: "button", class: "quiz-ghost", onclick: () => { state.step -= 1; render(); } }, t("back"))
          : null)
    ];
  }

  function finish() {
    const profile = buildProfile(state.answers);
    const ranked = rank(profile);
    state.profile = profile;
    state.ranked = ranked;
    state.shown = 3;
    state.picks = ranked.length ? pickDiverse(ranked, 3, []) : topSellersFallback(3);
    state.step = QUESTIONS.length;
  }

  function recCard(item) {
    const book = item.entry.book;
    const lang = state.lang;
    const sales = book.approximateSalesInMillions;

    let why;
    if (item.fallback || item.reasons.length === 0) {
      why = t("topSeller");
    } else {
      const labels = [];
      item.reasons.forEach((r) => {
        const label = labelFor(r.id, lang);
        if (!labels.includes(label)) labels.push(label);
      });
      why = t("match") + " " + labels.slice(0, 3).join(lang === "fa" ? "، " : ", ");
    }

    const searchText = String(book.book).replace(/\s*\(.*?\)\s*/g, " ").trim();

    return h("div", { class: "assistant-rec" },
      h("div", {},
        h("div", { class: "rec-title" }, book.book),
        h("div", { class: "rec-meta" }, `${book.authors} · ${book.firstPublished} · ${TEXT.copies[lang](sales)}`),
        h("div", { class: "rec-why" }, why)
      ),
      h("div", { class: "rec-actions" },
        h("a", { class: "rec-button", href: "index.html?search=" + encodeURIComponent(searchText) }, t("list")),
        h("a", { class: "rec-button secondary", href: "detail.html?title=" + encodeURIComponent(String(book.book).trim()) }, t("details"))
      )
    );
  }

  function renderResult() {
    const profile = state.profile;
    const moods = Object.keys(profile.weights)
      .filter((id) => profile.weights[id] > 0 && THEMES[id])
      .sort((a, b) => profile.weights[b] - profile.weights[a])
      .slice(0, 3)
      .map((id) => THEMES[id][state.lang]);
    if (profile.era) moods.push(ERA_LABEL[profile.era][state.lang]);
    if (profile.region) moods.push(REGION_LABEL[profile.region][state.lang]);

    const canShowMore = state.ranked.length > 0 &&
      pickDiverse(state.ranked, 1, state.picks).length > 0;

    return [
      h("h3", { class: "quiz-title" }, t("resultTitle")),
      moods.length
        ? h("div", { class: "quiz-profile" },
            h("span", { class: "quiz-profile-label" }, t("profile")),
            moods.map((m) => h("span", { class: "quiz-tag" }, m)))
        : null,
      h("div", { class: "assistant-recs" }, state.picks.map(recCard)),
      h("div", { class: "quiz-nav quiz-nav-end" },
        canShowMore
          ? h("button", { type: "button", class: "quiz-primary", onclick: () => {
              state.picks = state.picks.concat(pickDiverse(state.ranked, 3, state.picks));
              render();
            } }, t("more"))
          : null,
        h("button", { type: "button", class: "quiz-ghost", onclick: () => {
          state.step = -1; state.answers = []; state.picks = null; state.ranked = null; render();
        } }, t("retake")))
    ];
  }

  function render() {
    root.replaceChildren();
    root.dir = state.lang === "fa" ? "rtl" : "ltr";
    root.lang = state.lang;

    root.append(langToggle());
    const body = h("div", { class: "quiz-body" });
    let content;
    if (state.step < 0) content = renderIntro();
    else if (state.step >= QUESTIONS.length) content = renderResult();
    else content = renderQuestion();
    body.append(...content.filter(Boolean));
    root.append(body);
  }

  render();
});
