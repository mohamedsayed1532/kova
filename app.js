const RELEASE_API = "https://api.github.com/repos/mohamedsayed1532/kova/releases/latest";
const DEFAULT_APK_URL = "https://github.com/mohamedsayed1532/kova/releases/latest/download/Kova.apk";

const COPY = {
  en: {
    nav_security: "Security",
    nav_features: "Features",
    nav_themes: "Themes",
    nav_install: "Install",
    nav_download: "Download",
    hero_title: "Private messaging built to feel calm on Android",
    hero_subtitle: "Direct chats, groups, voice notes, and a space to message yourself. Every conversation stays encrypted with keys generated on your device.",
    hero_cta: "Download for Android",
    hero_secondary: "How to install",
    hero_os: "Android 7.1+",
    demo_title: "Message Yourself",
    demo_encrypted: "Encrypted",
    demo_today: "Today 9:41 AM",
    demo_msg_1: "Keys stay inside Android Keystore on this phone",
    demo_msg_2: "Tap a message below to react or send a note",
    demo_placeholder: "Message",
    sec_title: "Encryption stays out of your way",
    sec_desc: "Each account creates its own key pair on the device. Messages are encrypted before leaving your phone, and you can compare contact keys with a QR code inside chat details.",
    sec_1_title: "On-device keys",
    sec_1_desc: "Generated with ECDH-P256 and encrypted with AES-256-GCM before Firestore stores the ciphertext.",
    sec_2_title: "QR key verification",
    sec_2_desc: "Open any conversation profile to inspect the contact key fingerprint and scan or copy it directly.",
    sec_3_title: "Full account removal",
    sec_3_desc: "Delete your account from Profile at any time to release your username, phone reservation, and local keys.",
    exp_title: "Built for everyday threads",
    exp_desc: "Everything needed for daily messaging without crowded menus or noisy banners.",
    exp_1_title: "Direct, groups, and self-chat",
    exp_1_desc: "Pin favorite threads at the top, mute alerts per chat, and keep private notes in Message Yourself.",
    exp_2_title: "Press-and-hold actions",
    exp_2_desc: "Long-press a message to react, reply, star, copy, edit, or delete right where the bubble sits.",
    exp_3_title: "Voice, camera, and files",
    exp_3_desc: "Record voice notes, capture directly from the camera, dictate voice-to-text, or share documents up to 20 MB.",
    exp_4_title: "Emoji, stickers, and avatars",
    exp_4_desc: "Browse categorized Apple Color Emoji, send stickers, upload your own photo, or generate a custom avatar.",
    priv_title: "Find people by username without exposing details",
    priv_desc: "Phone numbers are normalized to E.164 and reserved once per account. When someone finds you by @username, they only see your display name and handle.",
    priv_field: "Field",
    priv_visible: "Shown in search",
    priv_name: "Display name",
    priv_username: "@username",
    priv_phone: "Phone number",
    priv_email: "Email address",
    priv_yes: "Visible",
    priv_hidden: "Hidden",
    theme_title: "Switch the mood of any conversation",
    theme_desc: "Choose System, Light, or Dark across the whole app, and pick a distinct background for each chat.",
    theme_preview_msg: "Looks calm in any lighting",
    preset_classic: "Classic",
    preset_aurora: "Aurora",
    preset_ocean: "Ocean",
    preset_sunset: "Sunset",
    preset_midnight: "Midnight",
    preset_forest: "Forest",
    specs_title: "App specifications",
    specs_desc: "Key details directly from the Android release configuration.",
    spec_package: "Package ID",
    spec_android: "Minimum Android",
    spec_target: "Target SDK",
    spec_ui: "Interface",
    spec_auth: "Sign-in",
    spec_auth_val: "Email OTP & Google",
    spec_push: "Notifications",
    inst_title: "Install on Android in three steps",
    inst_desc: "Kova is distributed directly as an APK through GitHub Releases.",
    inst_1_title: "Download the APK",
    inst_1_desc: "Tap the Download button on this page to save the latest Kova release to your phone.",
    inst_2_title: "Allow installation",
    inst_2_desc: "Open the file from your notifications or Downloads folder and allow your browser to install it.",
    inst_3_title: "Create your profile",
    inst_3_desc: "Sign in with Google or email verification, pick a unique @username, and start messaging.",
    rel_title: "Latest release",
    rel_desc: "Download the current Android APK directly from GitHub Releases.",
    rel_cta: "Download Kova.apk",
    rel_copy: "Copy link",
    rel_copied: "Copied",
    foot_releases: "Releases",
    lang_switch: "عربي"
  },
  ar: {
    nav_security: "الأمان",
    nav_features: "المزايا",
    nav_themes: "الخلفيات",
    nav_install: "التثبيت",
    nav_download: "تحميل",
    hero_title: "مراسلة خاصة وهادئة على أندرويد",
    hero_subtitle: "محادثات فردية، جروبات، رسائل صوتية، ومساحة تكتب فيها لنفسك. كل محادثة مشفّرة بمفاتيح تتولّد على جهازك.",
    hero_cta: "تحميل لأندرويد",
    hero_secondary: "طريقة التثبيت",
    hero_os: "أندرويد 7.1+",
    demo_title: "راسل نفسك",
    demo_encrypted: "مشفّر",
    demo_today: "اليوم 9:41 ص",
    demo_msg_1: "المفاتيح محفوظة جوه Android Keystore على موبايلك",
    demo_msg_2: "اختار تفاعل تحت أو اكتب رسالة للتجربة",
    demo_placeholder: "رسالة",
    sec_title: "تشفير كامل من غير تعقيد",
    sec_desc: "كل حساب بينشئ مفاتيحه الخاصة على الجهاز. الرسايل بتتشفر قبل ما تطلع من موبايلك، وتقدر تتحقق من مفتاح أي شخص بـ QR جوه تفاصيل المحادثة.",
    sec_1_title: "مفاتيح على الجهاز",
    sec_1_desc: "مفاتيح ECDH-P256 مع تشفير AES-256-GCM قبل ما أي رسالة تتخزن على Firestore.",
    sec_2_title: "تحقق بـ QR",
    sec_2_desc: "افتح بروفايل أي محادثة عشان تشوف بصمة المفتاح وتنسخها أو تفحصها مباشرة.",
    sec_3_title: "حذف الحساب بالكامل",
    sec_3_desc: "تقدر تحذف حسابك من شاشة البروفايل في أي وقت مع إخلاء اليوزرنيم ورقم الموبايل والمفاتيح.",
    exp_title: "كل اللي تحتاجه للشات اليومي",
    exp_desc: "تجربة واضحة وسريعة من غير قوايم زحمة أو تنبيهات مزعجة.",
    exp_1_title: "فردي، جروبات، وراسل نفسك",
    exp_1_desc: "ثبّت محادثاتك المهمة فوق، اكتم تنبيهات أي شات، واحفظ ملاحظاتك الخاصة في راسل نفسك.",
    exp_2_title: "قائمة الضغط المطوّل",
    exp_2_desc: "دوس مطوّل على أي رسالة عشان تتفاعل أو ترد أو تميزها بنجمة أو تنسخها أو تعدلها أو تحذفها في مكانها.",
    exp_3_title: "صوت، كاميرا، وملفات",
    exp_3_desc: "سجّل فويس نوتس، صوّر بالكاميرا مباشرة، حوّل الصوت لنص، أو ابعت ملفات لحد 20 ميجا.",
    exp_4_title: "إيموجي وستيكرز وأفاتار",
    exp_4_desc: "لوحة Apple Color Emoji متقسمة، ستيكرز جاهزة، رفع صورتك الخاصة أو توليد أفاتار.",
    priv_title: "ابحث باليوزرنيم من غير كشف بياناتك",
    priv_desc: "أرقام الموبايل بتتحفظ بصيغة E.164 وبحد أقصى رقم واحد لكل حساب. ولما حد يوصلك بـ @username، بيشوف الاسم واليوزرنيم بس.",
    priv_field: "البيان",
    priv_visible: "الظهور في البحث",
    priv_name: "الاسم",
    priv_username: "@username",
    priv_phone: "رقم الموبايل",
    priv_email: "الإيميل",
    priv_yes: "ظاهر",
    priv_hidden: "مخفي",
    theme_title: "غيّر شكل أي محادثة",
    theme_desc: "اختار System أو Light أو Dark للتطبيق كله، وخصّص خلفية مستقلة لكل شات.",
    theme_preview_msg: "شكل هادي ومريح في أي إضاءة",
    preset_classic: "كلاسيك",
    preset_aurora: "أورورا",
    preset_ocean: "محيط",
    preset_sunset: "غروب",
    preset_midnight: "منتصف الليل",
    preset_forest: "غابة",
    specs_title: "مواصفات التطبيق",
    specs_desc: "بيانات مباشرة من إعدادات نسخة الأندرويد.",
    spec_package: "معرّف الحزمة",
    spec_android: "أقل إصدار أندرويد",
    spec_target: "Target SDK",
    spec_ui: "الواجهة",
    spec_auth: "تسجيل الدخول",
    spec_auth_val: "OTP بالإيميل و Google",
    spec_push: "الإشعارات",
    inst_title: "التثبيت في 3 خطوات",
    inst_desc: "Kova بيتنزل مباشرة كملف APK من GitHub Releases.",
    inst_1_title: "حمّل ملف الـ APK",
    inst_1_desc: "اضغط زر التحميل في الصفحة دي لحفظ أحدث إصدار على موبايلك.",
    inst_2_title: "اسمح بالتثبيت",
    inst_2_desc: "افتح الملف من الإشعارات أو مجلد التنزيلات واسمح للمتصفح بتثبيته.",
    inst_3_title: "اعمل حسابك",
    inst_3_desc: "سجّل بـ Google أو تأكيد الإيميل، اختار @username خاص بيك، وابدأ الشات.",
    rel_title: "أحدث إصدار",
    rel_desc: "حمّل أحدث نسخة أندرويد مباشرة من GitHub Releases.",
    rel_cta: "تحميل Kova.apk",
    rel_copy: "نسخ الرابط",
    rel_copied: "اتنسخ",
    foot_releases: "الإصدارات",
    lang_switch: "EN"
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
const demoReaction = document.getElementById("demo-reaction");
const copyLinkBtn = document.getElementById("copy-link-btn");

let currentLang = localStorage.getItem("kova_lang") === "ar" ? "ar" : "en";
let activeApkUrl = DEFAULT_APK_URL;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("kova_theme", theme);
}

const savedTheme = localStorage.getItem("kova_theme");
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
  applyTheme("light");
}

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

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
}

applyLang(currentLang);

langBtn.addEventListener("click", () => {
  applyLang(currentLang === "en" ? "ar" : "en");
});

document.querySelectorAll(".react-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const emoji = btn.getAttribute("data-emoji");
    if (demoReaction.textContent === emoji && !demoReaction.hidden) {
      demoReaction.hidden = true;
    } else {
      demoReaction.textContent = emoji;
      demoReaction.hidden = false;
      demoReaction.style.animation = "none";
      void demoReaction.offsetWidth;
      demoReaction.style.animation = "";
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

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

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
