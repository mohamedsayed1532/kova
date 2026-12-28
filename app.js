const RELEASE_API = "https://api.github.com/repos/mohamedsayed1532/kova/releases/latest";
const DEFAULT_APK_URL = "https://github.com/mohamedsayed1532/kova/releases/latest/download/Kova.apk";

const COPY = {
  en: {
    nav_screens: "Screens",
    nav_privacy: "Privacy",
    nav_features: "Features",
    nav_themes: "Themes",
    nav_install: "Install",
    nav_download: "Download",
    menu_label: "Menu",
    hero_title: "Private messaging built to feel calm on Android",
    hero_subtitle: "Direct chats, groups, voice notes, and a quiet space to message yourself. Every conversation stays end-to-end encrypted.",
    hero_cta: "Download for Android",
    hero_secondary: "Explore screens",
    hero_os: "Android 7.1+",
    demo_title: "Message Yourself",
    demo_encrypted: "Encrypted",
    demo_today: "Today 9:41 AM",
    demo_msg_1: "Save notes, voice memos, and photos privately",
    demo_msg_2: "Tap a reaction below or try sending a message",
    demo_placeholder: "Message",
    ws_chat: "Chat",
    ws_voice: "Voice",
    ws_note: "Note",
    scr_title: "Inside Kova",
    scr_desc: "Clean screens built to keep conversations quiet and easy to scan.",
    scr_login: "Sign in",
    scr_messages: "Messages",
    scr_newchat: "New message",
    bento_set_title: "Quiet controls that follow your theme",
    bento_set_desc: "Switch between System, Light, and Dark, manage blocked users, and save mobile data on photos.",
    bento_prof_title: "Your profile and encrypted key backup",
    bento_prof_desc: "Claim a unique username, link one phone number, and back up your encryption key with a passphrase.",
    sec_title: "Private by default",
    sec_desc: "Messages are encrypted on your device before they are sent, and people can reach you by username without seeing your phone number or email.",
    sec_1_title: "End-to-end encrypted",
    sec_1_desc: "Direct chats, groups, photos, and voice notes stay readable only to the people in the conversation.",
    sec_2_title: "Simple verification",
    sec_2_desc: "Open any conversation profile to verify the contact key with a QR code anytime.",
    sec_3_title: "You control your account",
    sec_3_desc: "Delete your account from Profile whenever you want to remove your username, phone link, and saved keys.",
    priv_title: "What people see in search",
    priv_desc: "Each account links at most one phone number. Finding someone by username never reveals their contact details.",
    priv_field: "Detail",
    priv_visible: "In search",
    priv_name: "Display name",
    priv_username: "@username",
    priv_phone: "Phone number",
    priv_email: "Email address",
    priv_yes: "Visible",
    priv_hidden: "Hidden",
    exp_title: "Made for everyday conversations",
    exp_desc: "The essentials you expect in a modern messenger, without crowded menus.",
    exp_1_title: "Direct, groups, and self-chat",
    exp_1_desc: "Pin favorite chats at the top, mute alerts per thread, and keep private notes in Message Yourself.",
    exp_2_title: "Quick message actions",
    exp_2_desc: "Press and hold any message to react, reply, star, copy, edit, or delete right in place.",
    exp_3_title: "Voice, camera, and files",
    exp_3_desc: "Send voice notes, take photos directly, dictate text with voice, or share files up to 20 MB.",
    exp_4_title: "Emoji, stickers, and avatars",
    exp_4_desc: "Browse categorized emoji and stickers, upload your own photo, or pick a custom avatar.",
    theme_title: "Switch the mood of any conversation",
    theme_desc: "Choose System, Light, or Dark across the app, and set a different background per chat.",
    theme_preview_msg: "Looks calm in any lighting",
    preset_classic: "Classic",
    preset_aurora: "Aurora",
    preset_ocean: "Ocean",
    preset_sunset: "Sunset",
    preset_midnight: "Midnight",
    preset_forest: "Forest",
    inst_title: "Install in three steps",
    inst_desc: "Works on Android 7.1 or newer.",
    inst_1_title: "Download the APK",
    inst_1_desc: "Tap Download to save the latest Kova installer to your phone.",
    inst_2_title: "Allow installation",
    inst_2_desc: "Open the file from your Downloads folder and confirm installation.",
    inst_3_title: "Create your profile",
    inst_3_desc: "Sign in with Google or email verification, pick your username, and start chatting.",
    rel_title: "Get Kova for Android",
    rel_desc: "Download the latest release directly to your device.",
    rel_cta: "Download Kova",
    rel_copy: "Copy link",
    rel_copied: "Copied",
    lang_switch: "عربي"
  },
  ar: {
    nav_screens: "الشاشات",
    nav_privacy: "الخصوصية",
    nav_features: "المزايا",
    nav_themes: "الخلفيات",
    nav_install: "التثبيت",
    nav_download: "تحميل",
    menu_label: "القائمة",
    hero_title: "مراسلة خاصة وهادئة على أندرويد",
    hero_subtitle: "محادثات فردية، جروبات، رسائل صوتية، ومساحة خاصة لرسايلك لنفسك. كل محادثة مشفّرة بين الطرفين",
    hero_cta: "تحميل لأندرويد",
    hero_secondary: "استعرض الشاشات",
    hero_os: "Android 7.1+",
    demo_title: "راسل نفسك",
    demo_encrypted: "مشفّر",
    demo_today: "اليوم 9:41 ص",
    demo_msg_1: "احفظ ملاحظاتك وصورك وفويساتك بخصوصية كاملة",
    demo_msg_2: "اختار تفاعل تحت أو جرّب تبعت رسالة",
    demo_placeholder: "رسالة",
    ws_chat: "شات",
    ws_voice: "صوت",
    ws_note: "ملاحظة",
    scr_title: "جوه Kova",
    scr_desc: "شاشات هادية وواضحة عشان محادثاتك تفضل مريحة وسريعة",
    scr_login: "تسجيل الدخول",
    scr_messages: "الرسائل",
    scr_newchat: "رسالة جديدة",
    bento_set_title: "إعدادات هادية بتتبع المظهر",
    bento_set_desc: "بدّل بين التلقائي والفاتح والغامق، وتحكم في المحظورين، ووفّر باقة الصور",
    bento_prof_title: "بروفايلك ونسخة المفاتيح المشفّرة",
    bento_prof_desc: "احجز اسم مستخدم مميز، واربط رقم موبايل واحد، واعمل نسخة احتياطية مشفّرة لمفتاحك بكلمة سر",
    sec_title: "خصوصية من البداية",
    sec_desc: "الرسايل بتتشفر على موبايلك قبل ما تتبعت، وأي حد يوصلك باليوزرنيم مش بيشوف رقم موبايلك أو إيميلك",
    sec_1_title: "تشفير بين الطرفين",
    sec_1_desc: "المحادثات الفردية والجروبات والصور والفويس نوتس مش بيقراها غير أطراف الشات فقط",
    sec_2_title: "تحقق سهل",
    sec_2_desc: "افتح بروفايل أي محادثة عشان تتحقق من مفتاح التواصل باستخدام رمز الاستجابة السريعة في أي وقت",
    sec_3_title: "تحكم كامل في حسابك",
    sec_3_desc: "تقدر تحذف حسابك من البروفايل في أي وقت لإزالة اليوزرنيم وربط الموبايل والمفاتيح المحفوظة",
    priv_title: "اللي بيظهر في البحث",
    priv_desc: "كل حساب يقدر يربط رقم موبايل واحد بس، والبحث باليوزرنيم مش بيكشف أي بيانات اتصال",
    priv_field: "البيان",
    priv_visible: "في البحث",
    priv_name: "الاسم",
    priv_username: "@username",
    priv_phone: "رقم الموبايل",
    priv_email: "الإيميل",
    priv_yes: "ظاهر",
    priv_hidden: "مخفي",
    exp_title: "مصمم للمحادثات اليومية",
    exp_desc: "كل الأساسيات اللي بتحتاجها في تطبيق شات عصري من غير قوايم مزدحمة",
    exp_1_title: "فردي، جروبات، وراسل نفسك",
    exp_1_desc: "ثبّت محادثاتك المهمة فوق، اكتم تنبيهات أي شات، واحفظ ملاحظاتك الخاصة في راسل نفسك",
    exp_2_title: "إجراءات سريعة على الرسايل",
    exp_2_desc: "دوس مطوّل على أي رسالة عشان تتفاعل أو ترد أو تميزها بنجمة أو تنسخها أو تعدلها أو تحذفها في مكانها",
    exp_3_title: "صوت، كاميرا، وملفات",
    exp_3_desc: "ابعت فويس نوتس، صوّر بالكاميرا مباشرة، حوّل الصوت لنص، أو شارك ملفات لحد 20 ميجا",
    exp_4_title: "إيموجي وستيكرز وأفاتار",
    exp_4_desc: "تصفّح إيموجي وستيكرز متقسمة، ارفع صورتك الخاصة، أو اختار أفاتار مناسب ليك",
    theme_title: "غيّر شكل أي محادثة",
    theme_desc: "اختار تلقائي أو فاتح أو غامق للتطبيق كله، وخصّص خلفية مختلفة لكل شات",
    theme_preview_msg: "شكل هادي ومريح في أي إضاءة",
    preset_classic: "كلاسيك",
    preset_aurora: "أورورا",
    preset_ocean: "محيط",
    preset_sunset: "غروب",
    preset_midnight: "منتصف الليل",
    preset_forest: "غابة",
    inst_title: "التثبيت في 3 خطوات",
    inst_desc: "بيشتغل على أندرويد 7.1 أو أحدث",
    inst_1_title: "حمّل التطبيق",
    inst_1_desc: "اضغط زر التحميل لحفظ أحدث نسخة من Kova على موبايلك",
    inst_2_title: "اسمح بالتثبيت",
    inst_2_desc: "افتح الملف من مجلد التنزيلات وأكّد التثبيت",
    inst_3_title: "اعمل حسابك",
    inst_3_desc: "سجّل بـ Google أو تأكيد الإيميل، اختار اسم مستخدم خاص بيك، وابدأ الشات",
    rel_title: "حمّل Kova لأندرويد",
    rel_desc: "نزّل أحدث إصدار مباشرة على موبايلك",
    rel_cta: "تحميل Kova",
    rel_copy: "نسخ الرابط",
    rel_copied: "اتنسخ",
    lang_switch: "EN"
  }
};

const WORKSPACE_MODES = {
  en: {
    chat: [
      { cls: "bubble-in", text: "Save notes, voice memos, and photos privately" },
      { cls: "bubble-out", text: "Tap a reaction below or try sending a message", react: true }
    ],
    voice: [
      { cls: "bubble-in", text: "Encrypted voice memo · 0:18", wave: true },
      { cls: "bubble-out", text: "Sounds clear — saved locally too" }
    ],
    note: [
      { cls: "bubble-out", text: "Trip checklist: charger, passport, offline maps" },
      { cls: "bubble-out", text: "Pinned inside Message Yourself", react: true }
    ]
  },
  ar: {
    chat: [
      { cls: "bubble-in", text: "احفظ ملاحظاتك وصورك وفويساتك بخصوصية كاملة" },
      { cls: "bubble-out", text: "اختار تفاعل تحت أو جرّب تبعت رسالة", react: true }
    ],
    voice: [
      { cls: "bubble-in", text: "رسالة صوتية مشفّرة · 0:18", wave: true },
      { cls: "bubble-out", text: "الصوت واضح جدًا ومتخزن عندك" }
    ],
    note: [
      { cls: "bubble-out", text: "قائمة السفر: الشاحن، الجواز، الخرايط" },
      { cls: "bubble-out", text: "مثبتة جوه راسل نفسك", react: true }
    ]
  }
};

const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const langBtn = document.getElementById("lang-toggle");
const demoPhone = document.getElementById("demo-phone");
const themePreviewCard = document.getElementById("theme-preview-card");
const demoMessages = document.getElementById("demo-messages");
const demoForm = document.getElementById("demo-form");
const demoInput = document.getElementById("demo-input");
const copyLinkBtn = document.getElementById("copy-link-btn");
const menuOpenBtn = document.getElementById("menu-open");
const menuCloseBtn = document.getElementById("menu-close");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerScrim = document.getElementById("drawer-scrim");
const heroTilt = document.getElementById("hero-tilt");

let currentLang = localStorage.getItem("kova_lang") === "ar" ? "ar" : "en";
let currentMode = "chat";
let currentReaction = "";
let activeApkUrl = DEFAULT_APK_URL;

function applyTheme(theme, disableTransitions = false) {
  if (disableTransitions) {
    root.setAttribute("data-theme-switching", "");
  }
  root.setAttribute("data-theme", theme);
  localStorage.setItem("kova_theme", theme);
  if (disableTransitions) {
    void document.body.offsetHeight;
    requestAnimationFrame(() => root.removeAttribute("data-theme-switching"));
  }
}

const savedTheme = localStorage.getItem("kova_theme");
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme, false);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
  applyTheme("light", false);
}

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next, true);
});

function renderWorkspace(mode) {
  currentMode = mode;
  const dividerText = COPY[currentLang].demo_today;
  const items = WORKSPACE_MODES[currentLang][mode] || WORKSPACE_MODES[currentLang].chat;
  demoMessages.innerHTML = "";

  const divider = document.createElement("div");
  divider.className = "demo-divider";
  divider.textContent = dividerText;
  demoMessages.appendChild(divider);

  items.forEach((item) => {
    const bubble = document.createElement("div");
    bubble.className = `bubble ${item.cls}`;
    if (item.wave) {
      const wave = document.createElement("div");
      wave.className = "voice-wave";
      [8, 16, 12, 20, 14, 22, 10, 18, 14, 8, 16, 10].forEach((h) => {
        const bar = document.createElement("span");
        bar.style.height = `${h}px`;
        wave.appendChild(bar);
      });
      bubble.appendChild(wave);
    }
    const label = document.createElement("span");
    label.textContent = item.text;
    bubble.appendChild(label);
    if (item.react) {
      const chip = document.createElement("span");
      chip.className = "reaction-chip";
      chip.id = "demo-reaction";
      if (currentReaction) {
        chip.textContent = currentReaction;
        chip.hidden = false;
      } else {
        chip.hidden = true;
      }
      bubble.appendChild(chip);
    }
    demoMessages.appendChild(bubble);
  });
}

function applyLang(lang) {
  currentLang = lang;
  const dict = COPY[lang];
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  localStorage.setItem("kova_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  langBtn.textContent = dict.lang_switch;
  renderWorkspace(currentMode);
}

applyLang(currentLang);

langBtn.addEventListener("click", () => {
  applyLang(currentLang === "en" ? "ar" : "en");
});

document.querySelectorAll(".ws-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const mode = tab.getAttribute("data-mode");
    document.querySelectorAll(".ws-tab").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderWorkspace(mode);
  });
});

document.querySelectorAll(".react-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const emoji = btn.getAttribute("data-emoji");
    const chip = document.getElementById("demo-reaction");
    if (!chip) return;
    if (currentReaction === emoji) {
      currentReaction = "";
      chip.hidden = true;
    } else {
      currentReaction = emoji;
      chip.textContent = emoji;
      chip.hidden = false;
      chip.style.animation = "none";
      void chip.offsetWidth;
      chip.style.animation = "";
    }
  });
});

demoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = demoInput.value.trim();
  if (!value) return;
  const bubble = document.createElement("div");
  bubble.className = "bubble bubble-out";
  bubble.textContent = value;
  demoMessages.appendChild(bubble);
  demoMessages.scrollTop = demoMessages.scrollHeight;
  demoInput.value = "";
});

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.getAttribute("data-preset");
    demoPhone.setAttribute("data-canvas", preset);
    if (themePreviewCard) themePreviewCard.setAttribute("data-canvas", preset);
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
  });
});

copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeApkUrl);
    const original = COPY[currentLang].rel_copy;
    copyLinkBtn.textContent = COPY[currentLang].rel_copied;
    setTimeout(() => {
      copyLinkBtn.textContent = original;
    }, 1800);
  } catch {
    window.prompt("Download URL", activeApkUrl);
  }
});

function openDrawer() {
  drawerScrim.hidden = false;
  mobileDrawer.hidden = false;
  menuOpenBtn.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => {
    drawerScrim.classList.add("is-open");
    mobileDrawer.classList.add("is-open");
  });
}

function closeDrawer() {
  drawerScrim.classList.remove("is-open");
  mobileDrawer.classList.remove("is-open");
  menuOpenBtn.setAttribute("aria-expanded", "false");
  setTimeout(() => {
    drawerScrim.hidden = true;
    mobileDrawer.hidden = true;
  }, 320);
}

menuOpenBtn.addEventListener("click", openDrawer);
menuCloseBtn.addEventListener("click", closeDrawer);
drawerScrim.addEventListener("click", closeDrawer);
mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

if (
  heroTilt &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  heroTilt.addEventListener("pointermove", (e) => {
    const rect = heroTilt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroTilt.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  });
  heroTilt.addEventListener("pointerleave", () => {
    heroTilt.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));

async function hydrateLatestRelease() {
  try {
    const res = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return;
    const data = await res.json();
    const tag = data.tag_name || "v1.0.0";
    const apk = Array.isArray(data.assets)
      ? data.assets.find((a) => a.name && a.name.endsWith(".apk"))
      : null;

    document.getElementById("hero-version").textContent = tag;
    document.getElementById("release-tag").textContent = tag;

    if (data.published_at) {
      const date = new Date(data.published_at).toLocaleDateString(
        currentLang === "ar" ? "ar-EG" : "en-US",
        { year: "numeric", month: "short", day: "numeric" }
      );
      document.getElementById("release-date").textContent = date;
    }

    if (apk && apk.size) {
      const mb = (apk.size / (1024 * 1024)).toFixed(1) + " MB";
      document.getElementById("hero-size").textContent = mb;
      document.getElementById("release-size").textContent = mb;
    }

    if (apk && apk.browser_download_url) {
      activeApkUrl = apk.browser_download_url;
      ["header-download", "hero-download", "footer-download"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute("href", activeApkUrl);
      });
    }
  } catch {
    return;
  }
}

hydrateLatestRelease();
