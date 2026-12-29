/* =========================================================
   Device Wrapped 2026 — Interactive Story Experience
   Built from real Android `usagestats` data:
   - HUAWEI Y6s (JAT-L29): 2025-12-18 → 2026-12-29 (376 days)
   ========================================================= */

(() => {
  const RAW = window.DEVICES_DATA;
  const PC = window.PC_DATA;

  // Friendly Arabic/English app labels + categories + emojis
  const APP_META = {
    "com.instagram.android": { name: "Instagram", emoji: "📸", cat: "video" },
    "com.zhiliaoapp.musically": { name: "TikTok", emoji: "🎵", cat: "video" },
    "com.google.android.youtube": { name: "YouTube", emoji: "▶️", cat: "video" },
    "com.twitter.android": { name: "X (Twitter)", emoji: "𝕏", cat: "social" },
    "com.facebook.katana": { name: "Facebook", emoji: "📘", cat: "social" },
    "com.whatsapp": { name: "WhatsApp", emoji: "💬", cat: "messaging" },
    "com.facebook.orca": { name: "Messenger", emoji: "💙", cat: "messaging" },
    "org.telegram.messenger": { name: "Telegram", emoji: "✈️", cat: "messaging" },
    "com.discord": { name: "Discord", emoji: "🎧", cat: "messaging" },
    "com.android.incallui": { name: "المكالمات", emoji: "📞", cat: "messaging" },
    "com.android.contacts": { name: "جهات الاتصال", emoji: "👤", cat: "messaging" },
    "com.google.android.apps.messaging": { name: "الرسائل", emoji: "✉️", cat: "messaging" },
    "com.truecaller": { name: "Truecaller", emoji: "🛡️", cat: "messaging" },
    "com.android.chrome": { name: "Chrome", emoji: "🌐", cat: "browser" },
    "com.hsv.freeadblockerbrowser": { name: "Free Adblocker Browser", emoji: "🧭", cat: "browser" },
    "net.quetta.browser": { name: "Quetta Browser", emoji: "🌍", cat: "browser" },
    "com.google.android.googlequicksearchbox": { name: "Google", emoji: "🔎", cat: "browser" },
    "com.roblox.client": { name: "Roblox", emoji: "🎮", cat: "gaming" },
    "com.microdose.balljam": { name: "Ball Jam", emoji: "⚽", cat: "gaming" },
    "com.fc.goods.sort.matching.puzzle.triplemaster": { name: "Goods Sort", emoji: "🧩", cat: "gaming" },
    "com.shootergamesonline.blockstrike": { name: "Block Strike", emoji: "🔫", cat: "gaming" },
    "com.rocket.hit": { name: "Rocket Hit", emoji: "🚀", cat: "gaming" },
    "com.wood.bolt.wordle.screw.nuts.puzzle": { name: "Screw Nuts Puzzle", emoji: "🔩", cat: "gaming" },
    "com.fggame.app.goodsort": { name: "Good Sort", emoji: "🎯", cat: "gaming" },
    "com.oakever.arrows": { name: "Arrows Puzzle", emoji: "🏹", cat: "gaming" },
    "com.JindoBlu.TwoPlayerGamesChallenge": { name: "Two Player Games", emoji: "🕹️", cat: "gaming" },
    "com.game.sushi.parade": { name: "Sushi Parade", emoji: "🍣", cat: "gaming" },
    "com.openai.chatgpt": { name: "ChatGPT", emoji: "🤖", cat: "ai" },
    "com.deepseek.chat": { name: "DeepSeek", emoji: "🐋", cat: "ai" },
    "com.anthropic.claude": { name: "Claude", emoji: "✨", cat: "ai" },
    "com.qoder.mobile": { name: "Qoder Mobile", emoji: "💻", cat: "ai" },
    "com.logicedge.opencodemobile": { name: "OpenCode Mobile", emoji: "⌨️", cat: "ai" },
    "com.google.android.apps.labs.language.tailwind": { name: "NotebookLM", emoji: "📓", cat: "ai" },
    "com.nitg.aic.englishlearning": { name: "English Learning", emoji: "📚", cat: "ai" },
    "com.isysway.free.alquran": { name: "القرآن الكريم", emoji: "📖", cat: "faith" },
    "com.android.settings": { name: "الإعدادات", emoji: "⚙️", cat: "tools" },
    "com.android.vending": { name: "Play Store", emoji: "🛍️", cat: "tools" },
    "com.huawei.camera": { name: "الكاميرا", emoji: "📷", cat: "tools" },
    "com.sec.android.app.camera": { name: "الكاميرا", emoji: "📷", cat: "tools" },
    "com.android.gallery3d": { name: "المعرض", emoji: "🖼️", cat: "tools" },
    "com.sec.android.gallery3d": { name: "المعرض", emoji: "🖼️", cat: "tools" },
    "com.android.deskclock": { name: "الساعة", emoji: "⏰", cat: "tools" },
    "com.android.calculator2": { name: "الآلة الحاسبة", emoji: "🧮", cat: "tools" },
    "com.samsung.android.calendar": { name: "التقويم", emoji: "📅", cat: "tools" },
    "com.google.android.gm": { name: "Gmail", emoji: "📧", cat: "tools" },
    "com.ucare.we": { name: "My WE", emoji: "📡", cat: "tools" },
    "com.bybit.app": { name: "Bybit", emoji: "📈", cat: "tools" },
    "com.free.vpn.super.hotspot.open": { name: "SuperVPN", emoji: "🔒", cat: "tools" },
    "tech.butterfly.app": { name: "Butterfly", emoji: "🦋", cat: "other" },
    "com.huawei.himovie.overseas": { name: "Huawei Video", emoji: "🎬", cat: "video" },
    "com.tdm.manager": { name: "TDM Manager", emoji: "📂", cat: "tools" },
    "top.receivesms.app": { name: "Receive SMS", emoji: "📲", cat: "tools" },
    "com.pullclip.pro": { name: "PullClip Pro", emoji: "✂️", cat: "tools" },
    "com.samsung.android.lool": { name: "Device Care", emoji: "🧹", cat: "tools" },
    "com.google.android.apps.subscriptions.red": { name: "Google One", emoji: "☁️", cat: "tools" },
    "com.topjohnwu.magisk": { name: "Magisk", emoji: "🧩", cat: "tools" },
    "bin.mt.plus": { name: "MT Manager", emoji: "🗂️", cat: "tools" }
  };

  const CATEGORIES = {
    video: { label: "فيديو وريلز", color: "#fe2c55" },
    messaging: { label: "تواصل ومكالمات", color: "#25f4ee" },
    gaming: { label: "ألعاب", color: "#b388ff" },
    browser: { label: "تصفح وبحث", color: "#60a5fa" },
    ai: { label: "ذكاء اصطناعي وتعليم", color: "#34d399" },
    social: { label: "سوشيال ميديا", color: "#f472b6" },
    faith: { label: "القرآن الكريم", color: "#fbbf24" },
    tools: { label: "أدوات ونظام", color: "#94a3b8" },
    other: { label: "تطبيقات أخرى", color: "#a78bfa" }
  };

  function prettyPkgName(pkg) {
    if (APP_META[pkg]) return APP_META[pkg].name;
    const parts = pkg.split(".").filter(p => !["com","org","net","android","sec","huawei","samsung","google","apps","app","mobile","free","client"].includes(p));
    const raw = parts[parts.length - 1] || pkg.split(".").pop();
    return raw.charAt(0).toUpperCase() + raw.slice(1).replace(/[_-]/g, " ");
  }

  function guessMeta(pkg) {
    if (APP_META[pkg]) return APP_META[pkg];
    const p = pkg.toLowerCase();
    let cat = "other";
    let emoji = "📱";
    if (p.includes("game") || p.includes("puzzle") || p.includes("play") || p.includes("clash") || p.includes("ball")) {
      cat = "gaming"; emoji = "🎮";
    } else if (p.includes("browser") || p.includes("search")) {
      cat = "browser"; emoji = "🌐";
    } else if (p.includes("video") || p.includes("music") || p.includes("tube") || p.includes("media")) {
      cat = "video"; emoji = "🎬";
    } else if (p.includes("chat") || p.includes("sms") || p.includes("call") || p.includes("mail")) {
      cat = "messaging"; emoji = "💬";
    } else if (p.includes("quran") || p.includes("islam") || p.includes("pray")) {
      cat = "faith"; emoji = "📖";
    } else if (p.includes("system") || p.includes("setting") || p.includes("provider") || p.includes("service") || p.includes("launcher") || p.includes("install") || p.includes("permission") || p.includes("manager")) {
      cat = "tools"; emoji = "⚙️";
    }
    return { name: prettyPkgName(pkg), emoji, cat };
  }

  function computeStats(mode = "active") {
    const hApps = RAW.huawei.apps.filter(a => a.pkg !== RAW.huawei.launcherPkg);
    const hLauncher = RAW.huawei.apps.find(a => a.pkg === RAW.huawei.launcherPkg) || { seconds: 0, launches: 0 };

    const list = hApps.map(a => ({ ...a, device: "HUAWEI Y6s" }));
    const days = RAW.huawei.days;
    const launcherSec = hLauncher.seconds;
    const launcherLaunches = hLauncher.launches;

    const apps = list.map(a => {
      const m = guessMeta(a.pkg);
      return { ...a, ...m };
    }).sort((a, b) => b.seconds - a.seconds);

    const mobileSec = apps.reduce((s, a) => s + a.seconds, 0);
    const mobileHours = mobileSec / 3600;
    const pcBrowseSec = Math.round(PC.totalBrowseHours * 3600);
    const pcOnSec = Math.round(PC.totalOnHours * 3600);

    let extraSec = 0;
    let label = "HUAWEI Y6s";
    let modeNote = "إحصائيات الموبايل بس (376 يوم)";
    let periodLabel = "18 ديسمبر 2025 ← 29 ديسمبر 2026 (376 يوم)";
    if (mode === "active") {
      extraSec = pcBrowseSec;
      label = "الموبايل + تصفح PC";
      modeNote = "الموبايل (376 يوم) + التصفح النشط على Chrome وBrave (آخر 3 شهور)";
    } else if (mode === "full") {
      extraSec = pcOnSec;
      label = "الموبايل + تشغيل PC كله";
      modeNote = "الموبايل (376 يوم) + كل ساعات تشغيل الويندوز (آخر 5.5 شهور — بيشمل الخمول)";
    }

    const totalSec = mobileSec + extraSec;
    const totalHours = totalSec / 3600;
    const totalMinutes = totalSec / 60;
    const totalDays = totalSec / 86400;
    const totalLaunches = apps.reduce((s, a) => s + a.launches, 0);

    // Category totals (mobile apps + PC browsing bucket if active/full)
    const catMap = {};
    Object.keys(CATEGORIES).forEach(k => catMap[k] = 0);
    apps.forEach(a => {
      catMap[a.cat] = (catMap[a.cat] || 0) + a.seconds;
    });
    if (extraSec > 0) {
      catMap.browser = (catMap.browser || 0) + extraSec;
    }
    const catList = Object.entries(catMap)
      .filter(([, sec]) => sec > 0)
      .map(([key, sec]) => ({
        key,
        ...CATEGORIES[key],
        seconds: sec,
        hours: sec / 3600,
        pct: totalSec ? (sec / totalSec) * 100 : 0
      }))
      .sort((a, b) => b.seconds - a.seconds);

    const getSec = pkg => (apps.find(a => a.pkg === pkg)?.seconds || 0);
    const igSec = getSec("com.instagram.android");
    const ttSec = getSec("com.zhiliaoapp.musically");
    const ytSec = getSec("com.google.android.youtube");
    const videoFeedsSec = igSec + ttSec + ytSec;
    const shortScrollSec = igSec + ttSec;

    const aiSec = apps.filter(a => a.cat === "ai").reduce((s, a) => s + a.seconds, 0);
    const faithSec = apps.filter(a => a.cat === "faith").reduce((s, a) => s + a.seconds, 0);
    const productiveSec = aiSec + faithSec;

    const shortClipsEst = Math.round(shortScrollSec / 20); // ~20s avg reel/tiktok
    const thumbKm = (shortClipsEst * 0.09) / 1000; // ~9 cm swipe per clip

    return {
      mode, label, modeNote, periodLabel, days, apps,
      mobileSec, mobileHours, extraSec,
      totalSec, totalHours, totalMinutes, totalDays,
      totalLaunches, launcherSec, launcherLaunches,
      dailyAvgHours: totalHours / days,
      awakeSharePct: (totalHours / (days * 16)) * 100,
      calSharePct: (totalDays / days) * 100,
      catList,
      igSec, ttSec, ytSec, videoFeedsSec, shortScrollSec,
      aiSec, faithSec, productiveSec,
      shortClipsEst, thumbKm
    };
  }

  // Formatting helpers
  const fmtInt = n => Math.round(n).toLocaleString("en-US");
  const fmtDec = (n, d = 1) => Number(n).toFixed(d);
  function fmtHM(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h === 0) return `${m} دقيقة`;
    if (m === 0) return `${h} ساعة`;
    return `${h}س ${m}د`;
  }
  function fmtArHours(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h === 0) return `${m} دقيقة`;
    if (m === 0) return `${h} ساعة`;
    return `${fmtInt(h)} ساعة و${m} دقيقة`;
  }

  // Subtle Web Audio effects
  let soundOn = false;
  let audioCtx = null;
  function playTone(freq = 520, dur = 0.09, type = "sine", vol = 0.04) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  // State
  let calcMode = "active"; // "active" | "mobile" | "full"
  let currentSlide = 0;
  let reclaimPct = 50;
  let landmarkIdx = 0;
  let explorerQuery = "";
  let explorerCat = "all";
  let selectedCombos = new Set(["py", "en", "gym", "quran"]);
  let selectedCodeIdx = 0;
  let codeViewMode = "single"; // "single" | "combos"
  let selectedLangIdx = 0;
  let langViewMode = "single"; // "single" | "combos"
  let selectedFreeIdx = 0;
  let freeViewMode = "single"; // "single" | "combos"
  let stats = computeStats(calcMode);

  const COMBO_OPTIONS = [
    { id: "py", emoji: "🐍", title: "Python للشغل", hrs: 150 },
    { id: "cs50", emoji: "🎓", title: "كورس CS50 كامل", hrs: 100 },
    { id: "web", emoji: "🌐", title: "Full-Stack Web", hrs: 500 },
    { id: "flutter", emoji: "📱", title: "تطبيقات Flutter", hrs: 300 },
    { id: "en", emoji: "🗣️", title: "إنجليزي + ممارسة", hrs: 400 },
    { id: "de", emoji: "🇩🇪", title: "ألماني مستوى B1", hrs: 350 },
    { id: "edit", emoji: "🎬", title: "مونتاج فيديو", hrs: 180 },
    { id: "uiux", emoji: "🎨", title: "UI/UX على Figma", hrs: 200 },
    { id: "quran", emoji: "📖", title: "10 ختمات قرآن", hrs: 120 },
    { id: "books", emoji: "📚", title: "50 كتاب كامل", hrs: 300 },
    { id: "gym", emoji: "🏋️", title: "جيم سنة كاملة", hrs: 250 },
    { id: "ai", emoji: "🤖", title: "10 مشاريع AI", hrs: 200 }
  ];

  // DOM refs
  const body = document.body;
  const viewport = document.getElementById("slidesViewport");
  const segmentsEl = document.getElementById("progressSegments");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const prevTopBtn = document.getElementById("prevTopBtn");
  const actionPillBtn = document.getElementById("actionPillBtn");
  const soundBtn = document.getElementById("soundBtn");
  const soundOffIcon = document.getElementById("soundOffIcon");
  const soundOnIcon = document.getElementById("soundOnIcon");
  const menuBtn = document.getElementById("menuBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerGrid = document.getElementById("drawerGrid");
  const brandText = document.getElementById("brandText");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Count-up animation helper
  function animateCount(el, target, decimals = 0, suffix = "", prefix = "", duration = 700) {
    if (!el) return;
    const formatVal = v => prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US")) + suffix;
    const start = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - start) / duration);
      if (p >= 1) {
        el.textContent = formatVal(target);
        return;
      }
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatVal(target * eased);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Landmark comparisons for thumb swipe distance
  function getLandmarks(km) {
    const safeKm = Math.max(0.1, km);
    return [
      { title: `${fmtDec(safeKm * 1000 / 828, 1)}× برج خليفة`, sub: `لو فردت المسافة بالطول، صابعك طلع ونزل برج خليفة (828م) كل ده!` },
      { title: `${fmtDec(safeKm * 1000 / 139, 1)}× الهرم الأكبر`, sub: `ارتفاع هرم خوفو 139 متر — تخيّل صابعك طلع القمة كل المرات دي!` },
      { title: `${fmtDec(safeKm / 1.2, 1)} لفة حوالين ستاد القاهرة`, sub: `تقريبًا مشوار مشي كامل بيساوي ${fmtDec(safeKm * 1300, 0)} خطوة بس بصابعك!` },
      { title: `${fmtDec(safeKm * 1000 / 553, 1)}× برج CN في تورونتو`, sub: `وده من غير ما نحسب تقليب شاتات واتساب ولا لف كروم!` }
    ];
  }

  // Slide definitions (15 creative slides)
  const SLIDES = [
    {
      id: "intro",
      label: "البداية",
      icon: "✨",
      accent: "cyan",
      brand: "device-wrapped-2026",
      render(s) {
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:6%;right:6%;--r:-14deg;">📱</span>
            <span class="sticker sm" style="top:7%;left:6%;--r:16deg;animation-delay:0.8s;">🔥</span>
            <span class="sticker sm" style="bottom:11%;right:7%;--r:12deg;animation-delay:1.4s;">⏱️</span>
            <span class="sticker sm" style="bottom:13%;left:7%;--r:-10deg;animation-delay:0.4s;">⚡</span>
          </div>
          <div class="slide-content">
            <span class="eyebrow">✦ ملخص سنتك على الموبايل 2026</span>
            <h1 class="sub-title" style="font-size:31px;line-height:1.28">
              سنتك على <span class="accent-text">${s.label}</span><br/>طلعت الفضايح كلها 😅
            </h1>
            <p class="context-line">
              دي أرقام <strong>حقيقية 100%</strong> مسحوبة من تليفونك والكمبيوتر مباشرة.<br/>
              <span class="accent-text">${s.modeNote}</span>
            </p>
            <div class="device-chips">
              <div class="device-chip"><strong>📱 HUAWEI Y6s</strong>${fmtInt(s.mobileHours)} ساعة · ${s.apps.length} تطبيق</div>
              ${s.mode !== "mobile" ? `<div class="device-chip"><strong>💻 الكمبيوتر</strong>${s.mode === "active" ? `${fmtInt(PC.totalBrowseHours)}س تصفح نشط` : `${fmtInt(PC.totalOnHours)}س تشغيل`}</div>` : ""}
            </div>
            <button class="cta-white" id="startBtn">
              يلا بينا نشوف
              <span>←</span>
            </button>
          </div>
        `;
      },
      mount(root) {
        root.querySelector("#startBtn")?.addEventListener("click", () => goTo(1));
      }
    },
    {
      id: "hero-hours",
      label: "إجمالي الساعات",
      icon: "⏰",
      accent: "pink",
      brand: "total-screen-time",
      render(s) {
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:11%;left:9%;--r:14deg;">😳</span>
            <span class="sticker sm" style="bottom:18%;right:8%;--r:-12deg;animation-delay:1s;">⏳</span>
          </div>
          <div class="slide-content">
            <div class="kicker">طول الفترة دي، فضلت باصص للشاشة...</div>
            <div class="hero-number" data-count="${Math.round(s.totalHours)}">0</div>
            <div class="hero-unit">ساعة بحالهم!</div>
            <p class="context-line">
              يعني <strong>${fmtInt(s.totalMinutes)} دقيقة</strong> — وده يعمل<br/>
              <span class="accent-text" style="font-size:18px;">${fmtDec(s.totalDays, 1)} يوم كامل</span> متواصل من غير نوم!<br/>
              ${s.mode === "active"
                ? `📱 <strong>${fmtInt(s.mobileHours)}س</strong> موبايل + 💻 <strong>${fmtInt(PC.totalBrowseHours)}س</strong> تصفح نشط على الكمبيوتر!`
                : s.mode === "full"
                  ? `📱 <strong>${fmtInt(s.mobileHours)}س</strong> موبايل + 💻 <strong>${fmtInt(PC.totalOnHours)}س</strong> تشغيل ويندوز كله!`
                  : `يعني حوالي <strong>${fmtDec(s.dailyAvgHours, 1)} ساعة كل يوم</strong> (بدون الشاشة الرئيسية).`}
            </p>
          </div>
        `;
      },
      mount(root, s) {
        const el = root.querySelector("[data-count]");
        animateCount(el, Math.round(s.totalHours), 0, "", "", 1050);
      }
    },
    {
      id: "days-calendar",
      label: "أيامك على الشاشة",
      icon: "📅",
      accent: "lavender",
      brand: "calendar-impact",
      render(s) {
        const totalDots = s.days > 120 ? 180 : 75;
        const litDots = Math.max(1, Math.round((s.totalDays / s.days) * totalDots));
        let dots = "";
        for (let i = 0; i < totalDots; i++) {
          const isLit = i < litDots;
          dots += `<div class="day-dot ${isLit ? "lit" : ""}" style="${isLit ? `animation-delay:${(i * 12)}ms` : ""}"></div>`;
        }
        return `
          <div class="slide-content">
            <div class="kicker">${fmtDec(s.totalDays, 1)} يوم دول قد إيه من عمرك؟</div>
            <div class="hero-number medium" data-count="${fmtDec(s.awakeSharePct, 1)}" data-dec="1" data-suffix="%">0%</div>
            <p class="context-line" style="margin-top:-8px">
              من <strong>وقتك وأنت صاحي</strong> (على أساس إنك بتنام 8 ساعات)<br/>
              و<strong>${fmtDec(s.calSharePct, 1)}%</strong> من الـ ${s.days} يوم كلهم ليل ونهار!
            </p>
            <div class="calendar-matrix" style="grid-template-columns:repeat(${totalDots > 100 ? 18 : 15}, 1fr)">
              ${dots}
            </div>
            <div class="matrix-legend">
              <span><i class="dot-swatch on"></i> أيام ضاعت على الشاشة</span>
              <span><i class="dot-swatch"></i> باقي الأيام</span>
            </div>
          </div>
        `;
      },
      mount(root, s) {
        const el = root.querySelector("[data-count]");
        animateCount(el, s.awakeSharePct, 1, "%", "", 950);
      }
    },
    {
      id: "launches",
      label: "مرات فتح التطبيقات",
      icon: "👆",
      accent: "cyan",
      brand: "app-launches",
      render(s) {
        const perDay = Math.round(s.totalLaunches / s.days);
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:14%;right:7%;--r:-15deg;">📲</span>
            <span class="sticker sm" style="top:24%;left:10%;--r:18deg;animation-delay:0.6s;">🔁</span>
            <span class="sticker lg" style="bottom:14%;left:8%;--r:-10deg;animation-delay:1.2s;">👆</span>
          </div>
          <div class="slide-content">
            <div class="kicker">فتحت التطبيقات...</div>
            <div class="hero-number" data-count="${s.totalLaunches}">0</div>
            <div class="hero-unit">مرة!</div>
            <p class="context-line">
              يعني حوالي <span class="accent-text">${fmtInt(perDay)} مرة في اليوم</span><br/>
              ورجعت للشاشة الرئيسية لوحدها <strong>${fmtInt(s.launcherLaunches)} مرة</strong>!<br/>
              تخيّل كل مرة تفتح فيها الموبايل، تركيزك بيفصل ويرجع يبدأ من الأول.
            </p>
          </div>
        `;
      },
      mount(root, s) {
        animateCount(root.querySelector("[data-count]"), s.totalLaunches, 0, "", "", 1000);
      }
    },
    {
      id: "video-trap",
      label: "فخ الفيديوهات",
      icon: "🎬",
      accent: "pink",
      brand: "video-feeds",
      render(s) {
        const vidHrs = s.videoFeedsSec / 3600;
        const vidDays = s.videoFeedsSec / 86400;
        const vidPct = s.totalSec ? (s.videoFeedsSec / s.totalSec) * 100 : 0;
        const igPct = s.totalSec ? (s.igSec / s.totalSec) * 100 : 0;
        const ttPct = s.totalSec ? (s.ttSec / s.totalSec) * 100 : 0;
        const ytPct = s.totalSec ? (s.ytSec / s.totalSec) * 100 : 0;
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:12%;right:8%;--r:12deg;">🎬</span>
            <span class="sticker sm" style="bottom:18%;left:9%;--r:-14deg;animation-delay:0.7s;">😵‍💫</span>
          </div>
          <div class="slide-content">
            <span class="eyebrow">إنستجرام + تيك توك + يوتيوب</span>
            <div class="kicker">الفيديوهات والريلز لوحدها سحبت...</div>
            <div class="hero-number" data-count="${Math.round(vidHrs)}">0</div>
            <div class="hero-unit">ساعة (${fmtDec(vidDays, 1)} يوم ورا بعض)</div>
            <div class="stacked-bar">
              <div class="stacked-seg" data-w="${igPct}" style="width:0%;background:#e1306c"></div>
              <div class="stacked-seg" data-w="${ttPct}" style="width:0%;background:#25f4ee"></div>
              <div class="stacked-seg" data-w="${ytPct}" style="width:0%;background:#ff0033"></div>
            </div>
            <div class="mini-stats-row">
              <div class="mini-stat">
                <div class="val" style="color:#ff5e91">${fmtInt(s.igSec/3600)}س</div>
                <div class="lbl">Instagram</div>
              </div>
              <div class="mini-stat">
                <div class="val" style="color:#25f4ee">${fmtInt(s.ttSec/3600)}س</div>
                <div class="lbl">TikTok</div>
              </div>
              <div class="mini-stat">
                <div class="val" style="color:#ff4d4d">${fmtInt(s.ytSec/3600)}س</div>
                <div class="lbl">YouTube</div>
              </div>
            </div>
            <p class="context-line">
              دول لوحدهم واخدين <span class="accent-text">${fmtDec(vidPct, 1)}%</span> من إجمالي الحسبة الحالية (${fmtInt(s.totalHours)} ساعة)!
            </p>
          </div>
        `;
      },
      mount(root, s) {
        animateCount(root.querySelector("[data-count]"), Math.round(s.videoFeedsSec / 3600), 0, "", "", 950);
        setTimeout(() => {
          root.querySelectorAll(".stacked-seg").forEach(el => {
            el.style.width = el.dataset.w + "%";
          });
        }, 120);
      }
    },
    {
      id: "top-champ",
      label: "التطبيق رقم 1",
      icon: "👑",
      accent: "pink",
      brand: "top-app-2026",
      render(s) {
        const top = s.apps[0];
        const share = s.mobileSec ? (top.seconds / s.mobileSec) * 100 : 0;
        return `
          <div class="stickers-layer">
            <span class="sticker lg" style="top:13%;left:9%;--r:-16deg;">👑</span>
            <span class="sticker" style="top:18%;right:9%;--r:14deg;animation-delay:0.6s;">${top.emoji}</span>
            <span class="sticker sm" style="bottom:17%;right:10%;--r:-10deg;animation-delay:1.1s;">🔥</span>
            <span class="sticker sm" style="bottom:20%;left:9%;--r:15deg;animation-delay:0.3s;">💀</span>
          </div>
          <div class="slide-content">
            <span class="eyebrow">المعلم الكبير #1</span>
            <div class="sub-title" style="font-size:34px;color:var(--accent)">${top.name}</div>
            <div class="hero-number" data-count="${Math.round(top.seconds/3600)}">0</div>
            <div class="hero-unit">ساعة (${fmtDec(top.seconds/86400, 1)} يوم بحالهم)</div>
            <p class="context-line">
              لوحده بلع <span class="accent-text">${fmtDec(share, 1)}%</span> من وقتك كله!<br/>
              وفتحته <strong>${fmtInt(top.launches)} مرة</strong> — يعني حوالي <strong>${fmtDec(top.launches/s.days, 1)} مرة كل يوم</strong>!
            </p>
          </div>
        `;
      },
      mount(root, s) {
        animateCount(root.querySelector("[data-count]"), Math.round(s.apps[0].seconds / 3600), 0, "", "", 950);
      }
    },
    {
      id: "top-5",
      label: "التوب 5 تطبيقات",
      icon: "🏆",
      accent: "cyan",
      brand: "top-5-apps",
      render(s) {
        const top5 = s.apps.slice(0, 5);
        const maxSec = top5[0]?.seconds || 1;
        return `
          <div class="slide-content">
            <span class="eyebrow">الـ 5 الكبار</span>
            <h2 class="sub-title">أكتر 5 تطبيقات ضيّعت وقتك</h2>
            <div class="bar-list">
              ${top5.map((a, i) => `
                <div class="bar-row">
                  <div class="bar-meta">
                    <span class="bar-name">
                      <span class="rank-badge">${i + 1}</span>
                      <span>${a.emoji} ${a.name}</span>
                    </span>
                    <span class="bar-val">${fmtHM(a.seconds)} · ${fmtInt(a.launches)} فتح</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill" data-w="${(a.seconds / maxSec) * 100}"></div>
                  </div>
                </div>
              `).join("")}
            </div>
            <p class="context-line" style="font-size:12.5px">
              الـ 5 تطبيقات دول لوحدهم واخدين <span class="accent-text">${fmtDec((top5.reduce((x,a)=>x+a.seconds,0)/s.mobileSec)*100, 1)}%</span> من وقت الموبايل!
            </p>
          </div>
        `;
      },
      mount(root) {
        setTimeout(() => {
          root.querySelectorAll(".bar-fill").forEach((el, idx) => {
            setTimeout(() => { el.style.width = el.dataset.w + "%"; }, idx * 90);
          });
        }, 80);
      }
    },
    {
      id: "categories",
      label: "توزيع وقتك",
      icon: "🍩",
      accent: "lavender",
      brand: "life-categories",
      render(s) {
        const topCats = s.catList.slice(0, 6);
        const radius = 76;
        const circ = 2 * Math.PI * radius;
        let offset = 0;
        const rings = s.catList.map(c => {
          const len = (c.pct / 100) * circ;
          const svg = `<circle cx="92" cy="92" r="${radius}" fill="none" stroke="${c.color}" stroke-width="18"
            stroke-dasharray="${len} ${circ}" stroke-dashoffset="${-offset}" />`;
          offset += len;
          return svg;
        }).join("");

        return `
          <div class="slide-content">
            <span class="eyebrow">خريطة وقتك</span>
            <h2 class="sub-title">وقتك راح فين بالظبط؟</h2>
            <div class="donut-wrap">
              <svg class="donut-svg" viewBox="0 0 184 184">
                <circle cx="92" cy="92" r="${radius}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="18"/>
                ${rings}
              </svg>
              <div class="donut-center">
                <strong>${fmtInt(s.totalHours)}س</strong>
                <span>${s.apps.length} تطبيق</span>
              </div>
            </div>
            <div class="cat-legend">
              ${topCats.map(c => `
                <div class="cat-item">
                  <div class="cat-left">
                    <span class="cat-dot" style="background:${c.color}"></span>
                    <span class="cat-label">${c.label}</span>
                  </div>
                  <span class="cat-pct">${fmtDec(c.pct, 0)}%</span>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }
    },
    {
      id: "scroll-distance",
      label: "مسافة السكرول",
      icon: "📏",
      accent: "lavender",
      brand: "thumb-distance",
      render(s) {
        const hasShort = s.shortScrollSec > 0;
        const km = hasShort ? s.thumbKm : (s.totalLaunches * 0.0005);
        const lm = getLandmarks(km)[landmarkIdx % 4];
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:13%;left:9%;--r:-14deg;">👍</span>
            <span class="sticker sm" style="bottom:18%;right:9%;--r:16deg;animation-delay:0.8s;">🏔️</span>
          </div>
          <div class="slide-content">
            <div class="kicker">${hasShort ? "صابعك لف ع الشاشة تقريبًا..." : "مشوار صابعك ع الشاشة..."}</div>
            <div class="hero-number" data-count="${fmtDec(km, 1)}" data-dec="1" data-suffix=" كم">0</div>
            <p class="context-line" style="margin-top:-6px">
              ${hasShort
                ? `حوالي ~<strong>${fmtInt(s.shortClipsEst)} ريلز وتيك توك</strong> (بمتوسط 20 ثانية للفيديو) × 9 سم لكل سحبة!`
                : `على أساس <strong>${fmtInt(s.totalLaunches)}</strong> مرة فتح وتقليب جوه الجهاز.`}
            </p>
            <div class="compare-box" id="landmarkBox">
              <div class="compare-big" id="lmTitle">${lm.title}</div>
              <div class="compare-sub" id="lmSub">${lm.sub}</div>
            </div>
            <button class="cta-white" id="cycleLmBtn" style="padding:10px 22px;font-size:13.5px">
              ورّيني مقارنة تانية 🔄
            </button>
          </div>
        `;
      },
      mount(root, s) {
        const km = s.shortScrollSec > 0 ? s.thumbKm : (s.totalLaunches * 0.0005);
        animateCount(root.querySelector("[data-count]"), km, 1, " كم", "", 950);
        const btn = root.querySelector("#cycleLmBtn");
        btn?.addEventListener("click", () => {
          playTone(620, 0.07);
          landmarkIdx = (landmarkIdx + 1) % 4;
          const lm = getLandmarks(km)[landmarkIdx];
          root.querySelector("#lmTitle").textContent = lm.title;
          root.querySelector("#lmSub").textContent = lm.sub;
        });
      }
    },
    {
      id: "ai-vs-video",
      label: "الذكاء مقابل الترفيه",
      icon: "🧠",
      accent: "emerald",
      brand: "brain-vs-scroll",
      render(s) {
        const goodHrs = s.productiveSec / 3600;
        const vidHrs = s.videoFeedsSec / 3600;
        const maxH = Math.max(goodHrs, vidHrs, 1);
        const ratio = goodHrs > 0 ? (vidHrs / goodHrs) : 0;
        return `
          <div class="stickers-layer">
            <span class="sticker" style="top:12%;right:9%;--r:10deg;">🤖</span>
            <span class="sticker sm" style="bottom:16%;left:9%;--r:-12deg;animation-delay:0.9s;">📖</span>
          </div>
          <div class="slide-content">
            <span class="eyebrow">الحتة الحلوة بقى</span>
            <h2 class="sub-title">دماغك شغالة مش نايمة! 💪</h2>
            <div class="vs-bars">
              <div class="vs-card good">
                <div class="vs-head">
                  <span>🧠 ذكاء اصطناعي وتعليم وقرآن</span>
                  <span style="color:var(--emerald)">${fmtDec(goodHrs, 1)} ساعة</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" data-w="${(goodHrs / maxH) * 100}" style="background:var(--emerald);box-shadow:0 0 12px rgba(52,211,153,0.5)"></div>
                </div>
                <div class="vs-detail">
                  ChatGPT · DeepSeek · Claude · Qoder · OpenCode · القرآن الكريم
                </div>
              </div>

              <div class="vs-card bad">
                <div class="vs-head">
                  <span>🎬 فيديو وترفيه وسكرول</span>
                  <span style="color:var(--pink)">${fmtDec(vidHrs, 1)} ساعة</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" data-w="${(vidHrs / maxH) * 100}" style="background:var(--pink);box-shadow:0 0 12px rgba(254,44,85,0.5)"></div>
                </div>
                <div class="vs-detail">
                  Instagram · TikTok · YouTube
                </div>
              </div>
            </div>
            <p class="context-line">
              ${goodHrs > 0
                ? `قعدت <span class="accent-text">${fmtDec(goodHrs, 1)} ساعة</span> بتفيد نفسك — يعني النسبة <strong>${fmtDec(ratio, 1)} : 1</strong> لصالح الفيديو. تخيّل لو قلبتها في 2027! 🚀`
                : `تقدر تبدأ تستغل جزء من ساعات تليفونك دي في المذاكرة والذكاء الاصطناعي!`}
            </p>
          </div>
        `;
      },
      mount(root) {
        setTimeout(() => {
          root.querySelectorAll(".bar-fill").forEach(el => {
            el.style.width = el.dataset.w + "%";
          });
        }, 120);
      }
    },
    {
      id: "pc-uptime",
      label: "فضيحة الكمبيوتر",
      icon: "💻",
      accent: "cyan",
      brand: "pc-uptime-2026",
      render() {
        const maxH = Math.max(...PC.monthly.map(m => m.hours));
        const totalDays = PC.totalOnHours / 24;
        return `
          <div class="slide-content" style="gap:11px">
            <span class="eyebrow">💻 الكمبيوتر (آخر 5.5 شهور فقط!)</span>
            <div class="kicker">الجهاز ده فضل شغّال...</div>
            <div class="hero-number" data-count="${Math.round(PC.totalOnHours)}">0</div>
            <div class="hero-unit">ساعة (${fmtDec(totalDays, 1)} يوم كامل!)</div>
            <div class="month-chart">
              ${PC.monthly.map(m => `
                <div class="m-col ${m.hours === maxH ? "peak" : ""}">
                  <span class="m-val">${Math.round(m.hours)}</span>
                  <div class="m-bar" data-h="${Math.max(10, Math.round((m.hours / maxH) * 90))}"></div>
                  <span class="m-lbl">${m.label}</span>
                </div>
              `).join("")}
            </div>
            <p class="context-line" style="font-size:12.5px">
              متوسط <strong>${PC.avgSessionHours} ساعة</strong> في الجلسة عبر <strong>${PC.cleanSessions} جلسة</strong> تشغيل (ذروة أغسطس: <span class="accent-text">707 ساعة</span> — يعني كان شغال تقريبًا 24/7!).<br/>
              <span style="font-size:11px;opacity:.8">*ملاحظة: دي ساعات تشغيل الويندوز نفسه مش كلها قعدة متواصلة.</span>
            </p>
          </div>
        `;
      },
      mount(root) {
        animateCount(root.querySelector("[data-count]"), Math.round(PC.totalOnHours), 0, "", "", 950);
        setTimeout(() => {
          root.querySelectorAll(".m-bar").forEach((el, i) => {
            setTimeout(() => { el.style.height = el.dataset.h + "px"; }, i * 80);
          });
        }, 120);
      }
    },
    {
      id: "pc-browser",
      label: "المتصفح واليوتيوب ع الـ PC",
      icon: "🌐",
      accent: "pink",
      brand: "pc-browser-stats",
      render() {
        const totalVids = PC.ytWatch + PC.ytShorts + PC.igReels + PC.ttVideos;
        return `
          <div class="slide-content" style="gap:10px">
            <span class="eyebrow">Chrome + Brave (آخر 3 شهور بس!)</span>
            <h2 class="sub-title" style="font-size:21px">تصفحت <span class="accent-text">${fmtInt(PC.totalBrowseHours)} ساعة</span> فعلية!</h2>
            <div class="mini-stats-row">
              <div class="mini-stat">
                <div class="val" style="color:var(--cyan)">${fmtInt(PC.totalVisits)}</div>
                <div class="lbl">زيارة</div>
              </div>
              <div class="mini-stat">
                <div class="val" style="color:var(--pink)">${fmtInt(totalVids)}</div>
                <div class="lbl">مقطع فيديو</div>
              </div>
              <div class="mini-stat">
                <div class="val" style="color:var(--emerald)">${fmtDec(PC.totalBrowseHours / 24, 1)} يوم</div>
                <div class="lbl">تصفح نشط</div>
              </div>
            </div>
            <div class="site-chips">
              ${PC.topSites.map(st => `
                <div class="site-chip">
                  <span class="site-left"><span>${st.ico}</span><span>${st.name}</span></span>
                  <span class="site-visits">${fmtInt(st.visits)}</span>
                </div>
              `).join("")}
            </div>
            <p class="context-line" style="font-size:11.5px">
              منهم <strong>${PC.ytWatch} فيديو يوتيوب</strong> + <strong>${PC.ytShorts} Shorts</strong> + <strong>${PC.igReels} Reel</strong>.<br/>
              وأحدث استخدام للتطبيقات: ${PC.desktopApps.map(a => `<strong>${a.name}</strong> (${a.hours}س)`).join(" · ")}.
            </p>
          </div>
        `;
      }
    },
    {
      id: "could-coding",
      label: "لو اتعلمت برمجة",
      icon: "💻",
      accent: "cyan",
      brand: "coding-level-map",
      render(s) {
        const h = Math.round(s.totalHours);
        const langs = [
          {
            ico: "🐍", name: "Python", rank: "Senior", lvl: "وحش أتمتة وAI", bars: 5, color: "#38bdf8",
            short: "تخلص الأساسيات + مشاريع + APIs + AI",
            path: "150س أساسيات ← 450س Django/FastAPI ← 900س AI وAutomation ← 1,300س جاهز لشغل Senior!"
          },
          {
            ico: "⚡", name: "JavaScript", rank: "Mid-Senior", lvl: "Full-Stack جاهز", bars: 5, color: "#facc15",
            short: "React + Node + مواقع كاملة تبيعها",
            path: "200س أساسيات ← 550س React ← 950س Node/DB ← 1,300س تبني SaaS كامل لوحدك!"
          },
          {
            ico: "📱", name: "Dart / Flutter", rank: "Senior", lvl: "تطبيقات ع المتجر", bars: 5, color: "#25f4ee",
            short: "تبني 3–4 تطبيقات Android وiOS كاملة",
            path: "150س Dart ← 400س UI/State ← 850س Firebase/APIs ← 1,300س تنشر تطبيقاتك وتشتغل فريلانس!"
          },
          {
            ico: "⚙️", name: "C++", rank: "Advanced", lvl: "قوة أداء وخوارزميات", bars: 4, color: "#a78bfa",
            short: "Data Structures وحل مسائل قوية جدًا",
            path: "250س لغة وMemory ← 600س DSA/OOP ← 1,000س Problem Solving ← 1,300س جاهز لمسابقات وشركات كبيرة!"
          },
          {
            ico: "☕", name: "Java / Kotlin", rank: "Mid-Senior", lvl: "Backend أو Android", bars: 4, color: "#fb923c",
            short: "تطبيقات أندرويد نيتيف أو Spring Boot",
            path: "200س OOP ← 550س Android/Spring ← 950س مشاريع حقيقية ← 1,300س مؤهل لوظيفة رسمية!"
          },
          {
            ico: "🗄️", name: "SQL + Git", rank: "Expert", lvl: "أعلى من الشغل بكتير", bars: 5, color: "#34d399",
            short: "تحليل بيانات + قواعد بيانات متقدمة",
            path: "80س أساسيات ← 250س Joins/Indexing ← 600س Optimization ← 1,300س DBA / Data Analyst محترف!"
          }
        ];
        const sel = langs[selectedCodeIdx] || langs[0];
        const codeCombos = [
          {
            title: "كومبو الـ Full-Stack الكامل",
            count: "4 مهارات للشغل",
            pills: [
              { flag: "🌐", name: "JS/Web", lvl: "300س", c: "#facc15", w: 23 },
              { flag: "⚛️", name: "React", lvl: "300س", c: "#38bdf8", w: 23 },
              { flag: "🟢", name: "Node API", lvl: "350س", c: "#4ade80", w: 27 },
              { flag: "🗄️", name: "SQL/Git", lvl: "350س", c: "#a78bfa", w: 27 }
            ]
          },
          {
            title: "كومبو الموبايل والـ AI",
            count: "3 مسارات قوية",
            pills: [
              { flag: "🐍", name: "Python AI", lvl: "500س", c: "#38bdf8", w: 38 },
              { flag: "📱", name: "Flutter", lvl: "500س", c: "#25f4ee", w: 38 },
              { flag: "🔥", name: "Firebase", lvl: "300س", c: "#fb923c", w: 24 }
            ]
          },
          {
            title: "كومبو التأسيس الكامل في سنة",
            count: "5 مهارات!",
            pills: [
              { flag: "🎓", name: "CS50", lvl: "100س", c: "#f472b6", w: 8 },
              { flag: "🐍", name: "Python", lvl: "300س", c: "#38bdf8", w: 23 },
              { flag: "⚡", name: "JavaScript", lvl: "300س", c: "#facc15", w: 23 },
              { flag: "⚙️", name: "C++ / DSA", lvl: "350س", c: "#a78bfa", w: 27 },
              { flag: "🗄️", name: "SQL + Git", lvl: "250س", c: "#34d399", w: 19 }
            ]
          }
        ];
        return `
          <div class="slide-content" style="gap:9px">
            <div class="inner-toggle" role="tablist">
              <button class="inner-tab ${codeViewMode === "single" ? "active" : ""}" data-cmode="single">لغة واحدة بقوة</button>
              <button class="inner-tab ${codeViewMode === "combos" ? "active" : ""}" data-cmode="combos">كان ممكن كام لغة؟</button>
            </div>
            <h2 class="sub-title" style="font-size:19.5px">
              ${codeViewMode === "single"
                ? `كنت هتوصل لـ <span class="accent-text">أي مستوى</span> في البرمجة؟`
                : `ممكن تلمّ <span class="accent-text">3 لـ 5 مهارات</span> في سنة!`}
            </h2>
            ${codeViewMode === "single" ? `
              <div class="bento-grid">
                ${langs.map((l, i) => `
                  <button class="bento-card ${i === selectedCodeIdx ? "selected" : ""}" data-code="${i}" style="--tile-c:${l.color}">
                    <div class="bento-head">
                      <span class="bento-ico">${l.ico}</span>
                      <span class="bento-rank">${l.rank}</span>
                    </div>
                    <div class="bento-name">${l.name}</div>
                    <div class="bento-lvl-text">${l.lvl}</div>
                    <div class="xp-bar">
                      ${[1,2,3,4,5].map(n => `<i class="xp-seg ${n <= l.bars ? "on" : ""}"></i>`).join("")}
                    </div>
                    <div class="bento-desc">${l.short}</div>
                  </button>
                `).join("")}
              </div>
              <div class="spotlight-strip" id="codeSpot">
                <div class="spotlight-title" id="codeSpotT">${sel.ico} رحلتك في ${sel.name} (اضغط على أي كارت):</div>
                <div class="spotlight-body" id="codeSpotB">${sel.path}</div>
              </div>
            ` : `
            <div class="combo-pack-list">
              ${codeCombos.map(c => `
                <div class="pack-card">
                  <div class="pack-head">
                    <span class="pack-title">${c.title}</span>
                    <span class="pack-count">${c.count}</span>
                  </div>
                  <div class="pack-bar">
                    ${c.pills.map(p => `<span style="width:${p.w}%;background:${p.c}"></span>`).join("")}
                  </div>
                  <div class="pack-pills">
                    ${c.pills.map(p => `<span class="pack-pill">${p.flag} ${p.name} <b>${fmtInt(h * p.w / 100)}س</b></span>`).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
              <div class="spotlight-strip">
                <div class="spotlight-title">💡 الخلاصة بالبرمجة:</div>
                <div class="spotlight-body">في <strong>${fmtInt(h)} ساعة</strong> تقدر تبقى <strong>Senior</strong> في لغة واحدة، أو تطلع بـ <strong>3–5 مهارات كاملة</strong> تعمل بيهم مواقع وتطبيقات وAI!</div>
              </div>
            `}
          </div>
        `;
      },
      mount(root) {
        const paths = [
          { t: "🐍 رحلتك في Python (اضغط على أي كارت):", b: "150س أساسيات ← 450س Django/FastAPI ← 900س AI وAutomation ← 1,300س جاهز لشغل Senior!" },
          { t: "⚡ رحلتك في JavaScript (اضغط على أي كارت):", b: "200س أساسيات ← 550س React ← 950س Node/DB ← 1,300س تبني SaaS كامل لوحدك!" },
          { t: "📱 رحلتك في Dart / Flutter:", b: "150س Dart ← 400س UI/State ← 850س Firebase/APIs ← 1,300س تنشر تطبيقاتك وتشتغل فريلانس!" },
          { t: "⚙️ رحلتك في C++:", b: "250س لغة وMemory ← 600س DSA/OOP ← 1,000س Problem Solving ← 1,300س جاهز لمسابقات وشركات كبيرة!" },
          { t: "☕ رحلتك في Java / Kotlin:", b: "200س OOP ← 550س Android/Spring ← 950س مشاريع حقيقية ← 1,300س مؤهل لوظيفة رسمية!" },
          { t: "🗄️ رحلتك في SQL + Git:", b: "80س أساسيات ← 250س Joins/Indexing ← 600س Optimization ← 1,300س DBA / Data Analyst محترف!" }
        ];
        root.querySelectorAll("[data-cmode]").forEach(btn => {
          btn.addEventListener("click", () => {
            codeViewMode = btn.dataset.cmode;
            playTone(540, 0.06);
            renderCurrent();
          });
        });
        root.querySelectorAll("[data-code]").forEach(btn => {
          btn.addEventListener("click", () => {
            selectedCodeIdx = Number(btn.dataset.code);
            root.querySelectorAll("[data-code]").forEach(b => b.classList.toggle("selected", b === btn));
            root.querySelector("#codeSpotT").textContent = paths[selectedCodeIdx].t;
            root.querySelector("#codeSpotB").textContent = paths[selectedCodeIdx].b;
            playTone(580, 0.06);
          });
        });
      }
    },
    {
      id: "could-languages",
      label: "مستواك في اللغات",
      icon: "🗣️",
      accent: "lavender",
      brand: "cefr-language-levels",
      render(s) {
        const h = Math.round(s.totalHours);
        const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];
        const spoken = [
          { ico: "🇬🇧", name: "إنجليزي", rank: "C1+", lvl: "طلاقة وشغل عالمي", n: 5, color: "#38bdf8", short: "اجتماعات وأفلام من غير ترجمة", detail: "لو بدأت من الصفر ← توصل C1 كامل وتشتغل مع شركات بره بثقة!" },
          { ico: "🇪🇸", name: "إسباني / إيطالي", rank: "C2", lvl: "زي أهل البلد تقريبًا!", n: 6, color: "#fbbf24", short: "أسهل لغات العالم في الإتقان", detail: "لأنك محتاج ~600س بس لـ B2، الـ 1,300 ساعة يودّوك لطلاقة عالية جدًا!" },
          { ico: "🇫🇷", name: "فرنسي", rank: "C1", lvl: "دراسة وسفر وشغل", n: 5, color: "#f472b6", short: "نطق وقراية ومحادثة نضيفة", detail: "1,300 ساعة كافية توصل C1 في الفرنسي بممارسة استماع يومية!" },
          { ico: "🇩🇪", name: "ألماني", rank: "B2+/C1", lvl: "جامعة وشغل في ألمانيا", n: 5, color: "#34d399", short: "أصعب شوية بس توصل مستوى شغل", detail: "تقدر تجتاز امتحان Goethe B2 وتبدأ تتأهل لـ C1!" },
          { ico: "🇹🇷", name: "تركي", rank: "B2+", lvl: "محادثة يومية سريعة", n: 4, color: "#fb923c", short: "مسلسلات وكلام طبيعي براحة", detail: "تتكلم بطلاقة حلوة وتفهم أغلب الحوارات اليومية بسهولة!" },
          { ico: "🇯🇵", name: "ياباني / كوري", rank: "B1-B2", lvl: "أنمي وكلام من غير ترجمة", n: 4, color: "#c084fc", short: "أصعب فئة لكن قطع مشوار ضخم!", detail: "اللغات الآسيوية بتاخد ~2,200س للطلاقة، فإنت هتعدّي أكتر من النص!" }
        ];
        const sel = spoken[selectedLangIdx] || spoken[0];

        const combos = [
          {
            title: "كومبو الكارير والشغل بره",
            count: "لغتين (C1/B2)",
            pills: [
              { flag: "🇬🇧", name: "إنجليزي", lvl: "C1 · 650س", c: "#38bdf8", w: 50 },
              { flag: "🇩🇪", name: "ألماني", lvl: "B2 · 650س", c: "#34d399", w: 50 }
            ]
          },
          {
            title: "كومبو السفر والسياحة",
            count: "3 لغات (B2)",
            pills: [
              { flag: "🇪🇸", name: "إسباني", lvl: "B2 · 450س", c: "#fbbf24", w: 35 },
              { flag: "🇮🇹", name: "إيطالي", lvl: "B2 · 420س", c: "#f472b6", w: 32 },
              { flag: "🇫🇷", name: "فرنسي", lvl: "B2 · 430س", c: "#a78bfa", w: 33 }
            ]
          },
          {
            title: "كومبو التعدد (محادثة يومية)",
            count: "4 لغات (B1+)",
            pills: [
              { flag: "🇬🇧", name: "إنجليزي", lvl: "B2 · 350س", c: "#38bdf8", w: 27 },
              { flag: "🇩🇪", name: "ألماني", lvl: "B1+ · 350س", c: "#34d399", w: 27 },
              { flag: "🇪🇸", name: "إسباني", lvl: "B1+ · 300س", c: "#fbbf24", w: 23 },
              { flag: "🇹🇷", name: "تركي", lvl: "B1+ · 300س", c: "#fb923c", w: 23 }
            ]
          }
        ];

        return `
          <div class="slide-content" style="gap:9px">
            <div class="inner-toggle" role="tablist">
              <button class="inner-tab ${langViewMode === "single" ? "active" : ""}" data-lmode="single">لغة واحدة بقوة</button>
              <button class="inner-tab ${langViewMode === "combos" ? "active" : ""}" data-lmode="combos">كان ممكن كام لغة؟</button>
            </div>
            <h2 class="sub-title" style="font-size:19.5px">
              ${langViewMode === "single"
                ? `في <span class="accent-text">${fmtInt(h)} ساعة</span> هتوصل لأي مستوى؟`
                : `ممكن تقسّمهم على <span class="accent-text">2 لـ 4 لغات!</span>`}
            </h2>
            ${langViewMode === "single" ? `
              <div class="bento-grid">
                ${spoken.map((l, i) => `
                  <button class="bento-card ${i === selectedLangIdx ? "selected" : ""}" data-lang="${i}" style="--tile-c:${l.color}">
                    <div class="bento-head">
                      <span class="bento-ico">${l.ico}</span>
                      <span class="bento-rank">${l.rank}</span>
                    </div>
                    <div class="bento-name">${l.name}</div>
                    <div class="bento-lvl-text">${l.lvl}</div>
                    <div class="cefr-bar">
                      ${cefrLevels.map((lv, idx) => `<i class="cefr-seg ${idx < l.n ? "on" : ""}">${lv}</i>`).join("")}
                    </div>
                    <div class="bento-desc">${l.short}</div>
                  </button>
                `).join("")}
              </div>
              <div class="spotlight-strip">
                <div class="spotlight-title" id="langSpotT">${sel.ico} ${sel.name} — مستوى ${sel.rank}:</div>
                <div class="spotlight-body" id="langSpotB">${sel.detail}</div>
              </div>
            ` : `
              <div class="combo-pack-list">
                ${combos.map(c => `
                  <div class="pack-card">
                    <div class="pack-head">
                      <span class="pack-title">${c.title}</span>
                      <span class="pack-count">${c.count}</span>
                    </div>
                    <div class="pack-bar">
                      ${c.pills.map(p => `<span style="width:${p.w}%;background:${p.c}"></span>`).join("")}
                    </div>
                    <div class="pack-pills">
                      ${c.pills.map(p => `<span class="pack-pill">${p.flag} ${p.name} <b>${fmtInt(h * p.w / 100)}س</b></span>`).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
              <div class="spotlight-strip">
                <div class="spotlight-title">💡 الخلاصة بالارقام:</div>
                <div class="spotlight-body">في <strong>${fmtInt(h)} ساعة</strong> تقدر تبقى طليق في <strong>لغة أو لغتين</strong>، أو تتكلم <strong>3–4 لغات</strong> في السفر والحياة اليومية وتتمرّس عليهم كل يوم!</div>
              </div>
            `}
          </div>
        `;
      },
      mount(root) {
        const details = [
          { t: "🇬🇧 إنجليزي — مستوى C1+:", b: "لو بدأت من الصفر ← توصل C1 كامل وتشتغل مع شركات بره بثقة!" },
          { t: "🇪🇸 إسباني / إيطالي — مستوى C2:", b: "لأنك محتاج ~600س بس لـ B2، الـ 1,300 ساعة يودّوك لطلاقة عالية جدًا!" },
          { t: "🇫🇷 فرنسي — مستوى C1:", b: "1,300 ساعة كافية توصل C1 في الفرنسي بممارسة استماع يومية!" },
          { t: "🇩🇪 ألماني — مستوى B2+/C1:", b: "تقدر تجتاز امتحان Goethe B2 وتبدأ تتأهل لـ C1!" },
          { t: "🇹🇷 تركي — مستوى B2+:", b: "تتكلم بطلاقة حلوة وتفهم أغلب الحوارات اليومية بسهولة!" },
          { t: "🇯🇵 ياباني / كوري — مستوى B1-B2:", b: "اللغات الآسيوية بتاخد ~2,200س للطلاقة، فإنت هتعدّي أكتر من النص!" }
        ];
        root.querySelectorAll("[data-lmode]").forEach(btn => {
          btn.addEventListener("click", () => {
            langViewMode = btn.dataset.lmode;
            playTone(540, 0.06);
            renderCurrent();
          });
        });
        root.querySelectorAll("[data-lang]").forEach(btn => {
          btn.addEventListener("click", () => {
            selectedLangIdx = Number(btn.dataset.lang);
            root.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("selected", b === btn));
            root.querySelector("#langSpotT").textContent = details[selectedLangIdx].t;
            root.querySelector("#langSpotB").textContent = details[selectedLangIdx].b;
            playTone(620, 0.06);
          });
        });
      }
    },
    {
      id: "could-freelance",
      label: "العمل الحر",
      icon: "💸",
      accent: "amber",
      brand: "freelance-skill-combos",
      render(s) {
        const h = s.totalHours;
        const cards = [
          {
            ico: "🎬", name: "مونتاج فيديو", rank: "Senior", lvl: "يوتيوبرز وإعلانات", bars: 5, color: "#fb7185",
            short: "Premiere + After Effects",
            path: "200س مونتاج سريع ← 550س موشن وجرافيك ← 950س عملاء يوتيوب ← 1,300س تشتغل مع براندات كبيرة!"
          },
          {
            ico: "🖌️", name: "جرافيك ديزاين", rank: "Senior", lvl: "هوية وبراندنج", bars: 5, color: "#fbbf24",
            short: "Photoshop + Illustrator",
            path: "200س تصميم سوشيال ← 550س لوجوهات وهويات ← 1,000س بورتفوليو Behance ← 1,300س Art Director!"
          },
          {
            ico: "🎨", name: "UI/UX (Figma)", rank: "Senior", lvl: "تصميم تطبيقات", bars: 5, color: "#c084fc",
            short: "مواقع وموبايل جاهزين",
            path: "180س Figma ← 500س Wireframes/Prototypes ← 900س UX Research ← 1,300س مشاريع شركات بره!"
          },
          {
            ico: "📈", name: "ميديا باينج وSEO", rank: "Expert", lvl: "تسويق وإعلانات", bars: 5, color: "#34d399",
            short: "حملات ومتاجر أونلاين",
            path: "150س إعلانات ميتا وتيك توك ← 500س تحليلات/SEO ← 900س إدارة ميزانيات ← 1,300س تبني وكالة مصغّرة!"
          },
          {
            ico: "🧊", name: "3D · Blender", rank: "Mid-Sr", lvl: "أنيميشن وموديلز", bars: 4, color: "#38bdf8",
            short: "مشاهد وألعاب كاملة",
            path: "250س موديلنج وإضاءة ← 650س خامات وحركة ← 1,000س رندر وإعلانات 3D ← 1,300س فنان 3D جاهز!"
          },
          {
            ico: "💵", name: "فريلانس ($10/س)", rank: "Cash", lvl: `$${fmtInt(h * 10)}`, bars: 5, color: "#4ade80",
            short: `أو ~${fmtInt(h * 100)} ج.م بـ 100ج/س`,
            path: `لو اشتغلت الـ ${fmtInt(h)} ساعة دول بس بـ $10/ساعة = $${fmtInt(h * 10)} كاش صافي!`
          }
        ];
        const sel = cards[selectedFreeIdx] || cards[0];

        const freeCombos = [
          {
            title: "كومبو صانع المحتوى الكامل",
            count: "3 مهارات مع بعض",
            pills: [
              { flag: "🎬", name: "Premiere", lvl: "450س", c: "#fb7185", w: 35 },
              { flag: "✨", name: "After Effects", lvl: "400س", c: "#c084fc", w: 30 },
              { flag: "🖼️", name: "Thumbnails", lvl: "450س", c: "#fbbf24", w: 35 }
            ]
          },
          {
            title: "كومبو الديزاينر المطلوب",
            count: "4 مهارات بدون كود",
            pills: [
              { flag: "🖌️", name: "Graphic", lvl: "350س", c: "#fbbf24", w: 27 },
              { flag: "🎨", name: "UI/UX Figma", lvl: "400س", c: "#c084fc", w: 31 },
              { flag: "🧱", name: "Webflow", lvl: "300س", c: "#38bdf8", w: 23 },
              { flag: "🤝", name: "عملاء", lvl: "250س", c: "#34d399", w: 19 }
            ]
          },
          {
            title: "كومبو البيزنس والتسويق",
            count: "5 مهارات تجيب كاش!",
            pills: [
              { flag: "📈", name: "ميديا باينج", lvl: "300س", c: "#34d399", w: 23 },
              { flag: "🔎", name: "SEO ومحتوى", lvl: "250س", c: "#38bdf8", w: 19 },
              { flag: "🖌️", name: "تصميم إعلانات", lvl: "250س", c: "#fbbf24", w: 19 },
              { flag: "🎬", name: "مونتاج ريلز", lvl: "250س", c: "#fb7185", w: 19 },
              { flag: "💼", name: "مبيعات وعملاء", lvl: "250س", c: "#a78bfa", w: 20 }
            ]
          }
        ];

        return `
          <div class="slide-content" style="gap:9px">
            <div class="inner-toggle" role="tablist">
              <button class="inner-tab ${freeViewMode === "single" ? "active" : ""}" data-fmode="single">مهارة واحدة بعمق</button>
              <button class="inner-tab ${freeViewMode === "combos" ? "active" : ""}" data-fmode="combos">كان ممكن كام مهارة؟</button>
            </div>
            <h2 class="sub-title" style="font-size:19.5px">
              ${freeViewMode === "single"
                ? `كنت هتوصل لفين في <span class="accent-text">الشغل الحر</span>؟`
                : `ممكن تطلع بـ <span class="accent-text">3 لـ 5 مهارات</span> تجيب فلوس!`}
            </h2>
            ${freeViewMode === "single" ? `
              <div class="bento-grid">
                ${cards.map((c, i) => `
                  <button class="bento-card ${i === selectedFreeIdx ? "selected" : ""}" data-free="${i}" style="--tile-c:${c.color}">
                    <div class="bento-head">
                      <span class="bento-ico">${c.ico}</span>
                      <span class="bento-rank">${c.rank}</span>
                    </div>
                    <div class="bento-name">${c.name}</div>
                    <div class="bento-lvl-text">${c.lvl}</div>
                    <div class="xp-bar">
                      ${[1,2,3,4,5].map(n => `<i class="xp-seg ${n <= c.bars ? "on" : ""}"></i>`).join("")}
                    </div>
                    <div class="bento-desc">${c.short}</div>
                  </button>
                `).join("")}
              </div>
              <div class="spotlight-strip">
                <div class="spotlight-title" id="freeSpotT">${sel.ico} رحلتك في ${sel.name} (اضغط على أي كارت):</div>
                <div class="spotlight-body" id="freeSpotB">${sel.path}</div>
              </div>
            ` : `
              <div class="combo-pack-list">
                ${freeCombos.map(c => `
                  <div class="pack-card">
                    <div class="pack-head">
                      <span class="pack-title">${c.title}</span>
                      <span class="pack-count">${c.count}</span>
                    </div>
                    <div class="pack-bar">
                      ${c.pills.map(p => `<span style="width:${p.w}%;background:${p.c}"></span>`).join("")}
                    </div>
                    <div class="pack-pills">
                      ${c.pills.map(p => `<span class="pack-pill">${p.flag} ${p.name} <b>${fmtInt(h * p.w / 100)}س</b></span>`).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
              <div class="spotlight-strip">
                <div class="spotlight-title">💰 الخلاصة في العمل الحر:</div>
                <div class="spotlight-body">تقديريًا، <strong>${fmtInt(h)} ساعة</strong> كفاية تتقن باقة كاملة تبيعها لعميل واحد كـ "باكدج" بسعر أعلى بكتير من مهارة واحدة!</div>
              </div>
            `}
          </div>
        `;
      },
      mount(root, s) {
        const h = s.totalHours;
        const details = [
          { t: "🎬 رحلتك في مونتاج فيديو (اضغط على أي كارت):", b: "200س مونتاج سريع ← 550س موشن وجرافيك ← 950س عملاء يوتيوب ← 1,300س تشتغل مع براندات كبيرة!" },
          { t: "🖌️ رحلتك في جرافيك ديزاين:", b: "200س تصميم سوشيال ← 550س لوجوهات وهويات ← 1,000س بورتفوليو Behance ← 1,300س Art Director!" },
          { t: "🎨 رحلتك في UI/UX (Figma):", b: "180س Figma ← 500س Wireframes/Prototypes ← 900س UX Research ← 1,300س مشاريع شركات بره!" },
          { t: "📈 رحلتك في ميديا باينج وSEO:", b: "150س إعلانات ميتا وتيك توك ← 500س تحليلات/SEO ← 900س إدارة ميزانيات ← 1,300س تبني وكالة مصغّرة!" },
          { t: "🧊 رحلتك في 3D · Blender:", b: "250س موديلنج وإضاءة ← 650س خامات وحركة ← 1,000س رندر وإعلانات 3D ← 1,300س فنان 3D جاهز!" },
          { t: "💵 حسبة الفريلانس ($10/ساعة):", b: `لو اشتغلت الـ ${fmtInt(h)} ساعة دول بس بـ $10/ساعة = $${fmtInt(h * 10)} كاش صافي!` }
        ];
        root.querySelectorAll("[data-fmode]").forEach(btn => {
          btn.addEventListener("click", () => {
            freeViewMode = btn.dataset.fmode;
            playTone(540, 0.06);
            renderCurrent();
          });
        });
        root.querySelectorAll("[data-free]").forEach(btn => {
          btn.addEventListener("click", () => {
            selectedFreeIdx = Number(btn.dataset.free);
            root.querySelectorAll("[data-free]").forEach(b => b.classList.toggle("selected", b === btn));
            root.querySelector("#freeSpotT").textContent = details[selectedFreeIdx].t;
            root.querySelector("#freeSpotB").textContent = details[selectedFreeIdx].b;
            playTone(620, 0.06);
          });
        });
      }
    },
    {
      id: "could-life",
      label: "في العالم الحقيقي",
      icon: "🌍",
      accent: "emerald",
      brand: "real-life-equivalent",
      render(s) {
        const h = s.totalHours;
        return `
          <div class="slide-content" style="gap:11px">
            <span class="eyebrow">حياة حقيقية ومزاج وعبادة</span>
            <h2 class="sub-title" style="font-size:21px">وبعيد عن الشغل والكود كمان...</h2>
            <div class="could-grid">
              <div class="could-card">
                <div class="could-emoji">📚</div>
                <div class="could-num">${fmtInt(h / 6)}</div>
                <div class="could-title">كتاب كامل</div>
                <div class="could-desc">مكتبة بيت كاملة (6 ساعات/كتاب)</div>
              </div>
              <div class="could-card">
                <div class="could-emoji">📖</div>
                <div class="could-num">${fmtInt(h / 12)}</div>
                <div class="could-title">ختمة قرآن</div>
                <div class="could-desc">بتأنّي وتركيز (~12 ساعة/ختمة)</div>
              </div>
              <div class="could-card">
                <div class="could-emoji">🏋️</div>
                <div class="could-num">${fmtInt(h)}</div>
                <div class="could-title">تمرينة جيم</div>
                <div class="could-desc">ساعة/يوم لمدة <strong>${fmtDec(h / 365, 1)} سنة</strong>!</div>
              </div>
              <div class="could-card">
                <div class="could-emoji">🚶</div>
                <div class="could-num">${fmtInt(h * 5)} كم</div>
                <div class="could-title">مشي وجري</div>
                <div class="could-desc">يعني من القاهرة <strong>لأوروبا وآسيا</strong>!</div>
              </div>
              <div class="could-card">
                <div class="could-emoji">👨‍🍳</div>
                <div class="could-num">${fmtInt(h / 1.5)}</div>
                <div class="could-title">وصفة أكل جديدة</div>
                <div class="could-desc">كنت تفتح مطعم لوحدك 😅</div>
              </div>
              <div class="could-card">
                <div class="could-emoji">✈️</div>
                <div class="could-num">${fmtInt(h / 7)}</div>
                <div class="could-title">سفرية لدبي</div>
                <div class="could-desc">رايح جاي بالطيارة (~7 ساعات جو)</div>
              </div>
            </div>
          </div>
        `;
      }
    },
    {
      id: "combo-builder",
      label: "كوّن خطة 2027",
      icon: "🧩",
      accent: "pink",
      brand: "build-your-year",
      render(s) {
        const budget = Math.round(s.totalHours);
        const used = COMBO_OPTIONS.filter(o => selectedCombos.has(o.id)).reduce((sum, o) => sum + o.hrs, 0);
        const pct = Math.min(100, (used / budget) * 100);
        const over = used > budget;
        const msg = over
          ? `عدّيت الميزانية بـ ${fmtInt(used - budget)} ساعة — شيل حاجة أو سيب الريلز بدري 😂`
          : used === 0
            ? `اختار الحاجات اللي نفسك تعملها في الـ ${fmtInt(budget)} ساعة!`
            : `فاضلك ${fmtInt(budget - used)} ساعة كمان فاضيين — لسه معاك براح! 🔥`;
        return `
          <div class="slide-content" style="gap:9px">
            <span class="eyebrow">اصرف وقتك صح</span>
            <h2 class="sub-title" style="font-size:19px">لو رجعنا لك ${fmtInt(budget)} ساعة هتختار إيه؟</h2>
            <div class="budget-bar-box">
              <div class="budget-head">
                <span id="comboUsedLbl">${fmtInt(used)} / ${fmtInt(budget)} ساعة</span>
                <span id="comboPctLbl" style="color:${over ? "var(--pink)" : "var(--emerald)"}">${fmtDec((used / budget) * 100, 0)}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" id="comboBar" style="width:${pct}%;background:${over ? "var(--pink)" : "var(--emerald)"};box-shadow:none"></div>
              </div>
              <div class="budget-msg" id="comboMsg">${msg}</div>
            </div>
            <div class="combo-grid">
              ${COMBO_OPTIONS.map(o => `
                <button class="combo-chip ${selectedCombos.has(o.id) ? "selected" : ""}" data-id="${o.id}">
                  <div class="c-top">
                    <span>${o.emoji} ${o.title}</span>
                  </div>
                  <div class="c-hrs">${o.hrs} ساعة</div>
                </button>
              `).join("")}
            </div>
          </div>
        `;
      },
      mount(root, s) {
        const budget = Math.round(s.totalHours);
        const update = () => {
          const used = COMBO_OPTIONS.filter(o => selectedCombos.has(o.id)).reduce((sum, o) => sum + o.hrs, 0);
          const pct = Math.min(100, (used / budget) * 100);
          const over = used > budget;
          root.querySelector("#comboUsedLbl").textContent = `${fmtInt(used)} / ${fmtInt(budget)} ساعة`;
          const pctEl = root.querySelector("#comboPctLbl");
          pctEl.textContent = `${fmtDec((used / budget) * 100, 0)}%`;
          pctEl.style.color = over ? "var(--pink)" : "var(--emerald)";
          const bar = root.querySelector("#comboBar");
          bar.style.width = `${pct}%`;
          bar.style.background = over ? "var(--pink)" : "var(--emerald)";
          root.querySelector("#comboMsg").textContent = over
            ? `عدّيت الميزانية بـ ${fmtInt(used - budget)} ساعة — شيل حاجة أو سيب الريلز بدري 😂`
            : used === 0
              ? `اختار الحاجات اللي نفسك تعملها في الـ ${fmtInt(budget)} ساعة!`
              : `فاضلك ${fmtInt(budget - used)} ساعة كمان فاضيين — لسه معاك براح! 🔥`;
        };
        root.querySelectorAll(".combo-chip").forEach(btn => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            if (selectedCombos.has(id)) selectedCombos.delete(id);
            else selectedCombos.add(id);
            btn.classList.toggle("selected");
            playTone(selectedCombos.has(id) ? 620 : 380, 0.06);
            update();
          });
        });
      }
    },
    {
      id: "reclaim-slider",
      label: "حاسبة 2027",
      icon: "🎚️",
      accent: "cyan",
      brand: "reclaim-your-time",
      render(s) {
        const hrs = (s.totalHours * reclaimPct) / 100;
        return `
          <div class="slide-content">
            <span class="eyebrow">جرّبها بنفسك</span>
            <h2 class="sub-title">لو وفّرت شوية من وقتك في 2027...</h2>
            <div class="slider-box">
              <div class="slider-top">
                <span>النسبة اللي هتلمّها</span>
                <span class="slider-pct" id="pctOut">${reclaimPct}%</span>
              </div>
              <input class="range-input" id="reclaimRange" type="range" min="10" max="100" step="5" value="${reclaimPct}" />
              <div style="font-size:11.5px;color:var(--muted);margin-top:8px">
                يعني هتكسب <strong id="savedHrsText" style="color:var(--text)">${fmtInt(hrs)} ساعة</strong> (<span id="savedDaysText">${fmtDec(hrs/24, 1)}</span> يوم كامل)
              </div>
            </div>
            <div class="reclaim-grid">
              <div class="reclaim-item"><div class="r-val" id="rBooks">${fmtInt(hrs / 6)}</div><div class="r-lbl">📚 كتاب تخلّصه</div></div>
              <div class="reclaim-item"><div class="r-val" id="rQuran">${fmtInt(hrs / 12)}</div><div class="r-lbl">📖 ختمة قرآن</div></div>
              <div class="reclaim-item"><div class="r-val" id="rGym">${fmtInt(hrs)}</div><div class="r-lbl">🏋️ تمرينة جيم</div></div>
              <div class="reclaim-item"><div class="r-val" id="rMoney">${fmtInt(hrs * 100)}</div><div class="r-lbl">💵 جنيه شغل زيادة</div></div>
            </div>
            <p class="context-line" style="font-size:12px">
              اسحب المؤشر وشوف لو قللت <strong>25% أو 30% بس</strong> هتعمل بيهم إيه!
            </p>
          </div>
        `;
      },
      mount(root, s) {
        const range = root.querySelector("#reclaimRange");
        const update = () => {
          reclaimPct = Number(range.value);
          const hrs = (s.totalHours * reclaimPct) / 100;
          root.querySelector("#pctOut").textContent = `${reclaimPct}%`;
          root.querySelector("#savedHrsText").textContent = `${fmtInt(hrs)} ساعة`;
          root.querySelector("#savedDaysText").textContent = fmtDec(hrs / 24, 1);
          root.querySelector("#rBooks").textContent = fmtInt(hrs / 6);
          root.querySelector("#rQuran").textContent = fmtInt(hrs / 12);
          root.querySelector("#rGym").textContent = fmtInt(hrs);
          root.querySelector("#rMoney").textContent = fmtInt(hrs * 100);
        };
        range.addEventListener("input", update);
      }
    },
    {
      id: "explorer",
      label: "كل التطبيقات",
      icon: "🔎",
      accent: "lavender",
      brand: "all-apps-explorer",
      alignTop: true,
      render(s) {
        const filters = [
          { k: "all", l: `الكل (${s.apps.length})` },
          { k: "video", l: "فيديو" },
          { k: "gaming", l: "ألعاب" },
          { k: "messaging", l: "تواصل" },
          { k: "ai", l: "ذكاء وتعليم" },
          { k: "browser", l: "تصفح" },
          { k: "social", l: "سوشيال" },
          { k: "tools", l: "أدوات" }
        ];
        return `
          <div class="slide-content" style="gap:10px;width:100%">
            <div class="explorer-controls">
              <div style="display:flex;justify-content:space-between;align-items:center;width:100%">
                <h2 class="sub-title" style="font-size:18px">كل تطبيقاتك بالتفصيل</h2>
                <span style="font-size:11.5px;color:var(--accent);font-weight:800" id="appsCountLbl">${s.apps.length} تطبيق</span>
              </div>
              <input class="search-input" id="appSearch" type="search" placeholder="دوّر باسم التطبيق (مثلاً Instagram, TikTok, ChatGPT)..." value="${explorerQuery}" />
              <div class="cat-filter-strip">
                ${filters.map(f => `<button class="filter-chip ${explorerCat === f.k ? "active" : ""}" data-cat="${f.k}">${f.l}</button>`).join("")}
              </div>
            </div>
            <div class="apps-list" id="appsList"></div>
          </div>
        `;
      },
      mount(root, s) {
        const listEl = root.querySelector("#appsList");
        const countLbl = root.querySelector("#appsCountLbl");
        const searchEl = root.querySelector("#appSearch");

        const renderRows = () => {
          const q = explorerQuery.trim().toLowerCase();
          const filtered = s.apps.filter(a => {
            if (explorerCat !== "all" && a.cat !== explorerCat) return false;
            if (!q) return true;
            return a.name.toLowerCase().includes(q) || a.pkg.toLowerCase().includes(q);
          });
          countLbl.textContent = `${filtered.length} تطبيق`;
          listEl.innerHTML = filtered.slice(0, 120).map(a => `
            <div class="app-row">
              <div class="app-row-left">
                <div class="app-emoji">${a.emoji}</div>
                <div class="app-meta">
                  <div class="app-name">${a.name}</div>
                  <div class="app-sub">${a.device} · ${CATEGORIES[a.cat]?.label || ""}</div>
                </div>
              </div>
              <div class="app-right">
                <div class="app-time">${fmtHM(a.seconds)}</div>
                <div class="app-launches">${fmtInt(a.launches)} فتح</div>
              </div>
            </div>
          `).join("") || `<div style="padding:28px;color:var(--muted);font-size:13px">ملقيناش تطبيق بالاسم ده 😅</div>`;
        };

        renderRows();
        searchEl.addEventListener("input", e => {
          explorerQuery = e.target.value;
          renderRows();
        });
        root.querySelectorAll(".filter-chip").forEach(btn => {
          btn.addEventListener("click", () => {
            explorerCat = btn.dataset.cat;
            root.querySelectorAll(".filter-chip").forEach(b => b.classList.toggle("active", b === btn));
            renderRows();
          });
        });
      }
    },
    {
      id: "outro",
      label: "البطاقة النهائية",
      icon: "🎴",
      accent: "pink",
      brand: "share-your-2026",
      render(s) {
        const top5 = s.apps.slice(0, 5);
        return `
          <div class="slide-content" style="gap:12px">
            <span class="eyebrow">جاهز للمشاركة</span>
            <div class="poster-preview-card">
              <div class="poster-top">
                <span>WRAPPED 2026</span>
                <span>${s.label}</span>
              </div>
              <div class="poster-big"><span>${fmtDec(s.totalDays, 1)}</span> يوم</div>
              <div style="font-size:12.5px;color:var(--muted);margin-top:-6px">
                ${fmtInt(s.totalHours)} ساعة · ${fmtInt(s.totalLaunches)} فتح للتطبيقات
              </div>
              <div class="poster-list">
                ${top5.map((a, i) => `
                  <div class="poster-list-row">
                    <span>${i + 1}. ${a.emoji} ${a.name}</span>
                    <span>${fmtHM(a.seconds)}</span>
                  </div>
                `).join("")}
              </div>
              <div class="poster-foot">
                📱 الموبايل: ${fmtInt(s.totalHours)}س · 💻 الكمبيوتر: ${fmtInt(PC.totalBrowseHours)}س تصفح نشط (${fmtInt(PC.totalOnHours)}س شغّال!)
              </div>
            </div>
            <div style="display:flex;gap:8px;width:100%">
              <button class="cta-white" id="downloadPosterBtn" style="flex:1;justify-content:center;padding:11px 16px;font-size:13.5px">
                نزّلها كصورة PNG 📥
              </button>
              <button class="nav-pill" id="restartBtn" style="padding:11px 16px">من الأول ↻</button>
            </div>
          </div>
        `;
      },
      mount(root) {
        root.querySelector("#downloadPosterBtn")?.addEventListener("click", downloadStoryPoster);
        root.querySelector("#restartBtn")?.addEventListener("click", () => goTo(0));
      }
    }
  ];

  // Build progress segments & drawer once
  function buildNav() {
    segmentsEl.innerHTML = SLIDES.map((sl, i) =>
      `<button class="seg" data-i="${i}" title="${sl.label}" aria-label="شريحة ${i + 1}: ${sl.label}"></button>`
    ).join("");
    segmentsEl.querySelectorAll(".seg").forEach(btn => {
      btn.addEventListener("click", () => goTo(Number(btn.dataset.i)));
    });

    drawerGrid.innerHTML = SLIDES.map((sl, i) =>
      `<button class="drawer-item" data-i="${i}"><span>${sl.icon}</span><span>${i + 1}. ${sl.label}</span></button>`
    ).join("");
    drawerGrid.querySelectorAll(".drawer-item").forEach(btn => {
      btn.addEventListener("click", () => {
        closeDrawer();
        goTo(Number(btn.dataset.i));
      });
    });
  }

  function renderCurrent() {
    const sl = SLIDES[currentSlide];
    body.setAttribute("data-accent", sl.accent);
    brandText.textContent = sl.brand;

    const slideEl = document.createElement("div");
    slideEl.className = "slide" + (sl.alignTop ? " align-top" : "");
    slideEl.innerHTML = sl.render(stats);
    viewport.innerHTML = "";
    viewport.appendChild(slideEl);

    if (typeof sl.mount === "function") {
      sl.mount(slideEl, stats);
    }

    // Update controls
    prevBtn.disabled = currentSlide === 0;
    prevTopBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === SLIDES.length - 1;
    nextBtn.querySelector("span").textContent = currentSlide === SLIDES.length - 1 ? "خلصنا" : "اللي بعده";

    segmentsEl.querySelectorAll(".seg").forEach((el, i) => {
      el.classList.toggle("done", i < currentSlide);
      el.classList.toggle("active", i === currentSlide);
    });
    drawerGrid.querySelectorAll(".drawer-item").forEach((el, i) => {
      el.classList.toggle("current", i === currentSlide);
    });

    const explorerIdx = SLIDES.findIndex(sl => sl.id === "explorer");
    const outroIdx = SLIDES.findIndex(sl => sl.id === "outro");
    actionPillBtn.textContent = currentSlide === explorerIdx ? "البطاقة النهائية" : (currentSlide === outroIdx ? "كل التطبيقات 🔎" : "نزّل صورة الاستوري");
  }

  function goTo(idx) {
    if (idx < 0 || idx >= SLIDES.length) return;
    currentSlide = idx;
    playTone(460 + idx * 18, 0.08, "triangle", 0.035);
    renderCurrent();
  }

  // Export 1080x1920 Story Poster PNG
  function downloadStoryPoster() {
    const canvas = document.getElementById("posterCanvas");
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1920;
    const s = stats;

    // Background
    ctx.fillStyle = "#08080c";
    ctx.fillRect(0, 0, W, H);

    // Glows
    const g1 = ctx.createRadialGradient(880, 260, 40, 880, 260, 620);
    g1.addColorStop(0, "rgba(254, 44, 85, 0.36)");
    g1.addColorStop(1, "rgba(8, 8, 12, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(180, 1600, 40, 180, 1600, 560);
    g2.addColorStop(0, "rgba(37, 244, 238, 0.28)");
    g2.addColorStop(1, "rgba(8, 8, 12, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Border frame
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 4;
    roundRect(ctx, 56, 56, W - 112, H - 112, 54);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#25f4ee";
    ctx.font = "800 36px Alexandria, Cairo, sans-serif";
    ctx.fillText(`WRAPPED 2026 · ${s.label}`, W / 2, 190);

    ctx.fillStyle = "#a1a1b5";
    ctx.font = "600 28px Alexandria, Cairo, sans-serif";
    ctx.fillText(s.periodLabel, W / 2, 248);

    // Big days hero
    ctx.fillStyle = "#fe2c55";
    ctx.font = "900 185px Alexandria, Cairo, sans-serif";
    ctx.fillText(`${fmtDec(s.totalDays, 1)}`, W / 2, 490);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 66px Alexandria, Cairo, sans-serif";
    ctx.fillText("يوم كامل على الشاشة", W / 2, 575);

    ctx.fillStyle = "#b5b5c9";
    ctx.font = "700 36px Alexandria, Cairo, sans-serif";
    ctx.fillText(`${fmtInt(s.totalHours)} ساعة · ${fmtInt(s.totalLaunches)} فتح للتطبيقات`, W / 2, 650);

    // Top 5 box
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    roundRect(ctx, 100, 740, W - 200, 560, 40);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#25f4ee";
    ctx.font = "800 38px Alexandria, Cairo, sans-serif";
    ctx.fillText("أكتر 5 تطبيقات استخدامًا", W / 2, 825);

    const top5 = s.apps.slice(0, 5);
    top5.forEach((a, i) => {
      const y = 920 + i * 82;
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 40px Alexandria, Cairo, sans-serif";
      ctx.fillText(`${i + 1}. ${a.name}`, W - 150, y);

      ctx.textAlign = "left";
      ctx.fillStyle = i === 0 ? "#fe2c55" : "#25f4ee";
      ctx.font = "800 38px Alexandria, Cairo, sans-serif";
      ctx.fillText(fmtHM(a.seconds), 150, y);
    });

    // What you could have done section
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffb74d";
    ctx.font = "800 38px Alexandria, Cairo, sans-serif";
    ctx.fillText("في الوقت ده كنت تقدر...", W / 2, 1410);

    const items = [
      `📚 تخلّص ${fmtInt(s.totalHours / 6)} كتاب`,
      `📖 تختم القرآن ${fmtInt(s.totalHours / 12)} مرة`,
      `🗣️ تتكلم ${fmtDec(s.totalHours / 600, 1)} لغة جديدة`,
      `💰 تلمّ ${fmtInt(s.totalHours * 100)} جنيه (لو الساعة بـ100ج)`
    ];
    ctx.fillStyle = "#f4f4fa";
    ctx.font = "700 40px Alexandria, Cairo, sans-serif";
    items.forEach((txt, i) => {
      ctx.fillText(txt, W / 2, 1500 + i * 74);
    });

    ctx.fillStyle = "#6e6e85";
    ctx.font = "600 26px Alexandria, Cairo, sans-serif";
    ctx.fillText("Generated locally from Android usagestats · Zero data uploaded", W / 2, 1825);

    const link = document.createElement("a");
    link.download = `device-wrapped-2026-${s.mode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    playTone(720, 0.14, "sine", 0.05);
    showToast("الصورة نزلت يا معلم 🎉");
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function openDrawer() { drawerBackdrop.classList.add("open"); }
  function closeDrawer() { drawerBackdrop.classList.remove("open"); }

  // Event bindings
  prevBtn.addEventListener("click", () => goTo(currentSlide - 1));
  prevTopBtn.addEventListener("click", () => goTo(currentSlide - 1));
  nextBtn.addEventListener("click", () => goTo(currentSlide + 1));

  actionPillBtn.addEventListener("click", () => {
    const explorerIdx = SLIDES.findIndex(sl => sl.id === "explorer");
    const outroIdx = SLIDES.findIndex(sl => sl.id === "outro");
    if (currentSlide === explorerIdx) goTo(outroIdx);
    else if (currentSlide === outroIdx) goTo(explorerIdx);
    else downloadStoryPoster();
  });

  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundOffIcon.style.display = soundOn ? "none" : "block";
    soundOnIcon.style.display = soundOn ? "block" : "none";
    showToast(soundOn ? "الصوت شغال 🔊" : "كتمنا الصوت 🔇");
    if (soundOn) playTone(560, 0.1);
  });

  menuBtn.addEventListener("click", openDrawer);
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", e => {
    if (e.target === drawerBackdrop) closeDrawer();
  });

  // Calculation mode switcher (Mobile + PC Active / Mobile only / Mobile + Full PC Uptime)
  document.querySelectorAll("[data-calc]").forEach(btn => {
    btn.addEventListener("click", () => {
      calcMode = btn.dataset.calc;
      document.querySelectorAll("[data-calc]").forEach(b => b.classList.toggle("active", b === btn));
      stats = computeStats(calcMode);
      playTone(580, 0.08);
      renderCurrent();
      showToast(`${stats.label}: ${fmtInt(stats.totalHours)} ساعة (${fmtDec(stats.totalDays, 1)} يوم)`);
    });
  });

  // Keyboard navigation (RTL: ArrowLeft = Next, ArrowRight = Prev)
  window.addEventListener("keydown", e => {
    if (document.activeElement?.tagName === "INPUT") return;
    if (e.key === "ArrowLeft" || e.key === " ") {
      e.preventDefault();
      goTo(currentSlide + 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(currentSlide - 1);
    } else if (e.key === "Escape") {
      closeDrawer();
    }
  });

  // Touch swipe navigation on slides viewport (skip explorer/slider)
  let touchStartX = 0;
  viewport.addEventListener("touchstart", e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  viewport.addEventListener("touchend", e => {
    const id = SLIDES[currentSlide].id;
    if (id === "reclaim-slider" || id === "explorer") return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 65) {
      // RTL swipe: swiping right advances to next
      if (dx > 0) goTo(currentSlide + 1);
      else goTo(currentSlide - 1);
    }
  }, { passive: true });

  // Init
  buildNav();
  renderCurrent();
})();
