/* =====================================================================
   FIKRA — Firebase Studio CMS v2.0 & Dynamic Render Engine
   Fully backward compatible with settings/site_content
   ===================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    setPersistence,
    browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBFmtpZA4ueTihgr2CfwrJ5Ww2E8Qm6_OY",
    authDomain: "admin-fikra.firebaseapp.com",
    projectId: "admin-fikra",
    storageBucket: "admin-fikra.firebasestorage.app",
    messagingSenderId: "671871265133",
    appId: "1:671871265133:web:e5e7350bc119b455151264",
    measurementId: "G-SBHDJJPER0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch((err) => console.error("Persistence error:", err));

let isAdminLoggedIn = false;
let currentAdminEmail = "";
let quickEditEnabled = false;
let leadsCache = [];

/* ---------------------------------------------------------------------
   Default Seed Content (Preserves all original FIKRA ideas & content)
   --------------------------------------------------------------------- */
const DEFAULT_PROJECTS = [
    {
        id: "project1", isOrig: true, visible: true, featured: true, category: "restaurant",
        icon: "fa-solid fa-burger", imageUrl: "",
        url: "https://fikra2website.github.io/menu-fikra/",
        arTitle: "مطاعم وطلبات", enTitle: "Fast Food & Delivery",
        arSub: "واجهة وتجربة مستخدم (UI/UX) بتجيب من الآخر.", enSub: "UI/UX that goes straight to the point.",
        arDesc: "واجهة مصممة خصيصاً عشان تخطف عين الزبون الجعان، طلب في ثواني وتجربة مستخدم مفيش أسلس من كده.",
        enDesc: "A UI designed specifically to catch the hungry customer's eye. Order in seconds with the smoothest UX.",
        tags: ["UI/UX", "Menu Flow", "Mobile First"], mockup: "food", version: ""
    },
    {
        id: "project2", isOrig: true, visible: true, featured: false, category: "education",
        icon: "fa-solid fa-laptop-code", imageUrl: "",
        url: "",
        arTitle: "منصة تعليمية", enTitle: "E-Learning Platform",
        arSub: "تصميم نظيف بيساعد على التركيز.", enSub: "Clean design for better focus.",
        arDesc: "شغلنا المنصة دي عشان الطالب يركز في المذاكرة وبس، الواجهة نظيفة ومفيهاش أي دوشة.",
        enDesc: "We built this platform so students can focus only on studying. Clean UI with zero noise.",
        tags: ["E-Learning", "Clean UI", "Responsive"], mockup: "edu", version: ""
    },
    {
        id: "project3", isOrig: true, visible: true, featured: false, category: "ecommerce",
        icon: "fa-solid fa-cart-shopping", imageUrl: "",
        url: "",
        arTitle: "E-Commerce", enTitle: "E-Commerce Store",
        arSub: "رحلة شراء سريعة ومفيهاش تعقيد.", enSub: "Fast and uncomplicated purchasing journey.",
        arDesc: "المتجر ده مبني عشان يبيع. من أول لاندينج بيج لحد زرار الدفع، كل حاجة متظبطة بالملي.",
        enDesc: "This store is built to sell. From the landing page to the checkout button, everything is pixel-perfect.",
        tags: ["E-Commerce", "Checkout UX", "Fast"], mockup: "ecom", version: ""
    },
    {
        id: "project4", isOrig: true, visible: true, featured: false, category: "corporate",
        icon: "fa-solid fa-building", imageUrl: "",
        url: "",
        arTitle: "موقع شركة رسمي", enTitle: "Corporate Website",
        arSub: "هوية بصرية كاملة على الويب.", enSub: "Complete visual identity on the web.",
        arDesc: "واجهة بتعبر عن كيان الشركة، بتدي انطباع بالثقة والاحترافية من أول سكرول.",
        enDesc: "A UI that expresses the company's entity, giving an impression of trust and professionalism from the first scroll.",
        tags: ["Branding", "Corporate", "Showcase"], mockup: "corp", version: ""
    },
    {
        id: "project5", isOrig: true, visible: true, featured: true, category: "dashboard",
        icon: "fa-solid fa-chart-pie", imageUrl: "",
        url: "https://personal-university-dashboad.vercel.app/",
        arTitle: "لوحة تحكم (Dashboard)", enTitle: "Static Dashboard",
        arSub: "صفحة تحكم ستاتيكية لعرض البيانات بوضوح.", enSub: "Static control page for clear data presentation.",
        arDesc: "تصميم لوحة تحكم ستاتيكية نظيفة ومرتبة لتسهيل قراءة البيانات والإحصائيات، مناسبة للمنصات والمواقع اللي بتحتاج متابعة مستمرة.",
        enDesc: "Clean and organized static dashboard design to make data and stats easy to read.",
        tags: ["Dashboard", "Data Viz", "Vercel"], mockup: "dash", version: "الإصدار 1.2"
    }
];

const DEFAULT_FEATURES = [
    { id: "feat1", isOrig: true, visible: true, icon: "fa-solid fa-rocket", ar: { title: "سرعة في الإنجاز", desc: "وقتك بفلوس، وإحنا بنقدر ده جداً. شغلنا بيخلص في ميعاده ومفيش حاجة اسمها بكرة." }, en: { title: "Fast Execution", desc: "Your time is money. We deliver on time, no excuses." } },
    { id: "feat2", isOrig: true, visible: true, icon: "fa-solid fa-gem", ar: { title: "جودة بتنطق", desc: "مش بنسلمك مشروع إلا لو إحنا راضيين عنه 100%، الكود نظيف والتصميم مفيش زيه." }, en: { title: "Outstanding Quality", desc: "We only deliver when we are 100% satisfied. Clean code and unique design." } },
    { id: "feat3", isOrig: true, visible: true, icon: "fa-solid fa-handshake", ar: { title: "إحنا شركائك", desc: "نجاح موقعك هو نجاحنا، بنفكر معاك وبنديك الخلاصة من خبرتنا في السوق." }, en: { title: "We Are Your Partners", desc: "Your success is ours. We brainstorm with you and give you market insights." } },
    { id: "feat4", isOrig: true, visible: true, icon: "fa-solid fa-headset", ar: { title: "التواصل معاك مستمر", desc: "معاك على مدار الساعة.. لو قلقان من حاجة إحنا بنحلهالك في ساعتها قبل ما تستلم المشروع بتاعك منعا للتأجيلات وتاخير الفكره." }, en: { title: "Continuous Support", desc: "Available 24/7. We solve any concerns instantly before handover to prevent delays." } }
];

const DEFAULT_SERVICES = [
    { id: "srv1", isOrig: true, visible: true, num: "01", ar: { title: "تصميم واجهات المواقع", desc: "كل شاشة ليها سبب. الشكل يتظبط على الموبايل قبل ما يتظبط على الشاشة الكبيرة." }, en: { title: "Web UI Design", desc: "Every screen has a purpose. Designed for mobile first, then scaled up." } },
    { id: "srv2", isOrig: true, visible: true, num: "02", ar: { title: "فرونت إند", desc: "نبني الواجهة نفسها: صفحات سريعة، واضحة، ومن غير تعقيد." }, en: { title: "Front-End", desc: "Building the UI: Fast, clear, and straightforward pages." } },
    { id: "srv3", isOrig: true, visible: true, num: "03", ar: { title: "صفحات بتخلّص القرار", desc: "صفحة هبوط أو موقع كامل يخلّي الزبون يفهم ويعمل الخطوة الجاية." }, en: { title: "Decision-Making Pages", desc: "Landing pages or full sites that guide the customer to the next step." } },
    { id: "srv4", isOrig: true, visible: true, num: "04", ar: { title: "اتجاه بصري للموقع", desc: "ألوان وخط يمشوا مع الصفحات. لو الهوية لسه مش متظبطة، نشتغل على اللي يظهر في الموقع." }, en: { title: "Visual Direction", desc: "Colors and typography that match. We establish your visual presence." } }
];

const DEFAULT_PACKAGES = [
    {
        id: "pkg1", isOrig: true, visible: true, available: true, highlight: false, price: "",
        ar: { title: "شرارة", sub: "لفكرة لسه بتختبر السوق", desc: "باقة شرارة بتوفرلك البداية السريعة. هنبني اتجاه بصري وصفحة هبوط تلم بيها داتا العملاء وتختبر فكرتك في أسرع وقت ممكن.", features: ["اتجاه بصري", "صفحة هبوط", "نموذج تواصل", "حوالي أسبوعين"] },
        en: { title: "Spark", sub: "For ideas testing the market", desc: "Spark package gives you a quick start. We'll build a visual direction and a landing page to collect customer data and test your idea as soon as possible.", features: ["Visual Direction", "Landing Page", "Contact Form", "Around 2 Weeks"] }
    },
    {
        id: "pkg2", isOrig: true, visible: true, available: true, highlight: true, price: "",
        ar: { title: "منتج", sub: "للناس الجاهزة تطلق", desc: "باقة منتج هي الأنسب لو جاهز تطلق. دراسة سريعة لجمهورك، تصميم كامل، وتكويد فرونت إند سريع وريسبونسيف على كل الشاشات.", features: ["فهم سريع للجمهور", "تصميم صفحات الموقع", "بناء الفرونت إند", "إطلاق ومتابعة أسبوع"] },
        en: { title: "Product", sub: "Ready to launch", desc: "Product package is best if you're ready to launch. Quick audience study, full design, and fast, responsive front-end code for all screens.", features: ["Quick Audience Insight", "Full Site UI Design", "Front-End Build", "Launch & 1W Support"] }
    },
    {
        id: "pkg3", isOrig: true, visible: true, available: true, highlight: false, price: "",
        ar: { title: "شراكة", sub: "لو حصل شغل شهري بعدين", desc: "باقة شراكة بنكون فيها جزء من فريقك. تطوير وتعديل مستمر على صفحات الموقع براحة تامة وبأولوية عالية في التنفيذ.", features: ["أيام تصميم وبناء للمواقع", "تعديل صفحات قائمة", "تحسين مستمر", "قناة مباشرة"] },
        en: { title: "Partnership", sub: "For ongoing monthly work", desc: "Partnership package makes us part of your team. Continuous development and edits for your website pages with high priority execution.", features: ["Design & Build Days", "Edit Existing Pages", "Continuous Optimization", "Direct Channel"] }
    }
];

const DEFAULT_TICKER = [
    { id: 1, ar: "موبايل أولاً", en: "Mobile First", visible: true },
    { id: 2, ar: "UI / UX", en: "UI / UX", visible: true },
    { id: 3, ar: "من الفكرة للصفحة", en: "Idea to Page", visible: true },
    { id: 4, ar: "FIKRA", en: "FIKRA", visible: true },
    { id: 5, ar: "ويب ديزاين", en: "Web Design", visible: true },
    { id: 6, ar: "فرونت إند", en: "Front End", visible: true },
    { id: 7, ar: "صفحات هبوط", en: "Landing Pages", visible: true },
    { id: 8, ar: "أنيميشن احترافية", en: "Smooth Motion", visible: true }
];

const DEFAULT_TESTIMONIALS = [
    { id: "t1", visible: true, rating: 5, arName: "صاحب مشروع مطعم", enName: "Restaurant Founder", arRole: "واجهة منيو وطلبات", enRole: "Menu & Ordering UI", arText: "الفرق في سرعة عرض المنيو على الموبايل كان واضح جداً، والزبون بيفهم الاختيارات في ثواني من غير أي تشتيت.", enText: "The mobile menu speed made a huge difference. Customers understand options in seconds with zero clutter." },
    { id: "t2", visible: true, rating: 5, arName: "طالب / مشروع تخرج", enName: "University Project", arRole: "لوحة تحكم (Dashboard)", enRole: "Static Dashboard UI", arText: "تصميم الداشبورد طلع منظم وبسيط في قراءة البيانات، والتعديلات كانت بتتنفذ بسرعة وتواصل مستمر.", enText: "The dashboard layout came out clean and easy to scan, and every edit was delivered quickly with great communication." },
    { id: "t3", visible: true, rating: 5, arName: "براند ناشئ", enName: "Startup Brand", arRole: "صفحة هبوط إطلاق", enRole: "Launch Landing Page", arText: "بدل ما نضيع وقت في كلام كتير، بعتنا الفكرة واستلمنا اتجاه بصري يخطف العين وجاهز للإطلاق.", enText: "Instead of wasting time on endless slides, we shared the idea and got an eye-catching, launch-ready visual direction." }
];

const DEFAULT_FAQS = [
    { id: "q1", visible: true, arQ: "الأسعار بتتحدد إزاي؟", enQ: "How is pricing determined?", arA: "مفيش سعر ثابت مفروض عليك. بنسمع فكرتك وحجم الصفحات المطلوبة الأول وبعدها بنتفق في البرايفيت على أنسب عرض لشغلك.", enA: "There is no rigid fixed price. We hear your idea and required pages first, then agree privately on what best fits your scope." },
    { id: "q2", visible: true, arQ: "الموقع بياخد وقت قد إيه؟", enQ: "How long does a project take?", arA: "صفحات الهبوط السريعة بتاخد حوالي أسبوع إلى أسبوعين، والمواقع المتكاملة أو لوحات التحكم بتتحدد مدتها حسب التفاصيل.", enA: "Quick landing pages typically take 1–2 weeks. Full websites and dashboards are scheduled clearly based on scope." },
    { id: "q3", visible: true, arQ: "هل التصميم بيشتغل كويس على الموبايل؟", enQ: "Is every website mobile-friendly?", arA: "أكيد! إحنا بنصمم بنهج Mobile-First، يعني الشاشة بتتظبط على الموبايل الأول وبعدها بتكبر بانسيابية على التابلت والكمبيوتر.", enA: "100%! We follow a mobile-first approach, designing for phones first and scaling seamlessly up to tablets and desktops." },
    { id: "q4", visible: true, arQ: "لو عايز أعدل حاجة بعد التسليم؟", enQ: "What if I need edits after handover?", enA: "في متابعة مباشرة بعد الإطلاق، ولو حبيت تعديلات مستمرة أو تطوير شهري نقدر نشتغل بنظام الشراكة بسهولة.", enA: "We provide direct post-launch follow-up, and for ongoing updates we offer a flexible partnership model." }
];

const DEFAULT_TEAM = [
    { id: "tm1", arName: "Dev: يوسف احمد", enName: "Dev: Youssef Ahmed", wa: "201558438428" },
    { id: "tm2", arName: "Dev: محمد عبدالهادي", enName: "Dev: Mohamed Abdelhady", wa: "201117219229" },
    { id: "tm3", arName: "Dev: محمد طارق", enName: "Dev: Mohamed Tarek", wa: "201095824447" },
    { id: "tm4", arName: "Dev: إبراهيم محمد", enName: "Dev: Ibrahim Mohamed", wa: "201121726048" }
];

const DEFAULT_SOCIAL = {
    fb: "https://www.facebook.com/people/Fikra/61595451843989/?rdid=wr7QZMSoleLr4Z9N&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JqrNAkBsV%2F",
    ig: "https://www.instagram.com/fikra_digital1?srtk=MXhtYWhoeGRkYTNtYw==",
    wa: "https://wa.me/201022792130?text=مرحبا، اريد الاستفسار عن انشاء موقع"
};

const ICON_PRESETS = [
    "fa-solid fa-globe", "fa-solid fa-burger", "fa-solid fa-utensils", "fa-solid fa-mug-hot",
    "fa-solid fa-laptop-code", "fa-solid fa-code", "fa-solid fa-cart-shopping", "fa-solid fa-bag-shopping",
    "fa-solid fa-store", "fa-solid fa-building", "fa-solid fa-briefcase", "fa-solid fa-chart-pie",
    "fa-solid fa-chart-line", "fa-solid fa-gauge-high", "fa-solid fa-rocket", "fa-solid fa-gem",
    "fa-solid fa-handshake", "fa-solid fa-headset", "fa-solid fa-bolt", "fa-solid fa-star",
    "fa-solid fa-wand-magic-sparkles", "fa-solid fa-palette", "fa-solid fa-pen-nib", "fa-solid fa-mobile-screen",
    "fa-solid fa-layer-group", "fa-solid fa-shield-halved", "fa-solid fa-clock", "fa-solid fa-heart",
    "fa-solid fa-graduation-cap", "fa-solid fa-book-open", "fa-solid fa-camera", "fa-solid fa-video",
    "fa-solid fa-car", "fa-solid fa-plane", "fa-solid fa-dumbbell", "fa-solid fa-stethoscope",
    "fa-solid fa-house", "fa-solid fa-music", "fa-solid fa-trophy", "fa-solid fa-fire",
    "fa-solid fa-bullhorn", "fa-solid fa-comments"
];

/* ---------------------------------------------------------------------
   Global Site State
   --------------------------------------------------------------------- */
window.siteData = {
    projectUrls: {},
    tickerItemsArray: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS?.ticker || DEFAULT_TICKER)),
    customCards: [],
    customFeatures: [],
    customServices: [],
    customPackages: [],
    siteTexts: {},
    origProjects: {},
    origFeatures: {},
    origServices: {},
    origPackages: {},
    siteConfig: {
        availAr: "متاح لمشروعين هذا الشهر · الرد خلال 24 ساعة",
        availEn: "Open for 2 projects this month · 24h reply",
        announceEnabled: false,
        announceText: "",
        announceLink: "#pricing",
        maintenance: false,
        mainWhatsapp: "201022792130"
    },
    heroStats: { s1: "15+", s2: "24h", s3: "100%" },
    themePreset: "violet",
    sectionVisibility: {
        ticker: true, process: true, testimonials: true, faq: true,
        floatwa: true, aurora: true, spotlight: true
    },
    testimonials: JSON.parse(JSON.stringify(DEFAULT_TESTIMONIALS)),
    faqs: JSON.parse(JSON.stringify(DEFAULT_FAQS)),
    teamMembers: JSON.parse(JSON.stringify(DEFAULT_TEAM)),
    socialLinks: { ...DEFAULT_SOCIAL },
    activityLog: []
};

/* ---------------------------------------------------------------------
   Helper: Escape HTML & Auto-Translate
   --------------------------------------------------------------------- */
function esc(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function logAction(action) {
    if (!window.siteData.activityLog) window.siteData.activityLog = [];
    window.siteData.activityLog.unshift({
        id: Date.now(),
        action,
        by: currentAdminEmail ? currentAdminEmail.split("@")[0] : "Admin",
        time: new Date().toLocaleString("ar-EG", { hour12: true, month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
    });
    window.siteData.activityLog = window.siteData.activityLog.slice(0, 30);
}

window.autoTrans = async function (sourceId, targetId) {
    const src = document.getElementById(sourceId);
    const dst = document.getElementById(targetId);
    if (!src || !dst || !src.value.trim()) {
        window.showToast("اكتب النص العربي أولاً للترجمة", "info");
        return;
    }
    const prev = dst.value;
    dst.value = "جاري الترجمة...";
    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(src.value.trim())}&langpair=ar|en`);
        const data = await res.json();
        dst.value = data?.responseData?.translatedText || src.value.trim();
        window.showToast("تمت الترجمة آلياً", "success");
    } catch {
        dst.value = prev || src.value.trim();
        window.showToast("تعذر الاتصال بخدمة الترجمة", "error");
    }
};

/* ---------------------------------------------------------------------
   Icon Picker Helper
   --------------------------------------------------------------------- */
let iconTargetInputId = null;
window.openIconPicker = function (inputId) {
    iconTargetInputId = inputId;
    const grid = document.getElementById("iconPickerGrid");
    if (grid) {
        grid.innerHTML = ICON_PRESETS.map(
            (ic) => `<button type="button" class="icon-pick-cell" title="${ic}" onclick="window.pickIcon('${ic}')"><i class="${ic}"></i></button>`
        ).join("");
    }
    document.getElementById("iconPickerModal").classList.add("open");
};

window.pickIcon = function (iconClass) {
    if (iconTargetInputId) {
        const el = document.getElementById(iconTargetInputId);
        if (el) el.value = iconClass;
    }
    document.getElementById("iconPickerModal").classList.remove("open");
};

/* ---------------------------------------------------------------------
   Data Merging (Backward compatible with legacy Firestore schema)
   --------------------------------------------------------------------- */
window.getAllMergedProjects = function () {
    const origs = DEFAULT_PROJECTS.map((def) => {
        const ov = window.siteData.origProjects?.[def.id] || {};
        const legacyUrl = window.siteData.projectUrls?.[def.id];
        return {
            ...def,
            visible: ov.visible !== false && !ov.deleted,
            featured: ov.featured !== undefined ? ov.featured : def.featured,
            arTitle: ov.arTitle || def.arTitle,
            enTitle: ov.enTitle || def.enTitle,
            arSub: ov.arSub || def.arSub,
            enSub: ov.enSub || def.enSub,
            arDesc: ov.arDesc || def.arDesc,
            enDesc: ov.enDesc || def.enDesc,
            url: ov.url !== undefined ? ov.url : (legacyUrl || def.url),
            icon: ov.icon || def.icon,
            imageUrl: ov.imageUrl !== undefined ? ov.imageUrl : (def.imageUrl || ""),
            category: ov.category || def.category,
            tags: ov.tags ? (Array.isArray(ov.tags) ? ov.tags : ov.tags.split(",").map((t) => t.trim())) : def.tags,
            mockup: ov.mockup || def.mockup,
            version: ov.version !== undefined ? ov.version : def.version
        };
    });

    const customs = (window.siteData.customCards || []).map((c) => ({
        id: String(c.id),
        isOrig: false,
        visible: c.visible !== false,
        featured: !!c.featured,
        category: c.category || "other",
        icon: c.icon || "fa-solid fa-globe",
        imageUrl: c.imageUrl || "",
        url: c.url || "",
        arTitle: c.arTitle || c.title || "مشروع",
        enTitle: c.enTitle || c.title || "Project",
        arSub: c.arSub || c.desc || "",
        enSub: c.enSub || c.desc || "",
        arDesc: c.arDesc || c.desc || "",
        enDesc: c.enDesc || c.desc || "",
        tags: Array.isArray(c.tags) ? c.tags : (c.tags ? c.tags.split(",").map((t) => t.trim()) : ["Web UI"]),
        mockup: c.mockup || "generic",
        version: c.version || ""
    }));

    return [...origs, ...customs];
};

function getAllMergedFeatures() {
    const origs = DEFAULT_FEATURES.map((def) => {
        const ov = window.siteData.origFeatures?.[def.id] || {};
        return {
            ...def,
            visible: ov.visible !== false && !ov.deleted,
            icon: ov.icon || def.icon,
            ar: { title: ov.arTitle || def.ar.title, desc: ov.arDesc || def.ar.desc },
            en: { title: ov.enTitle || def.en.title, desc: ov.enDesc || def.en.desc }
        };
    });
    const customs = (window.siteData.customFeatures || []).map((f) => ({
        id: String(f.id), isOrig: false, visible: f.visible !== false, icon: f.icon || "fa-solid fa-star",
        ar: f.ar || { title: "", desc: "" }, en: f.en || f.ar || { title: "", desc: "" }
    }));
    return [...origs, ...customs];
}

function getAllMergedServices() {
    const origs = DEFAULT_SERVICES.map((def) => {
        const ov = window.siteData.origServices?.[def.id] || {};
        return {
            ...def,
            visible: ov.visible !== false && !ov.deleted,
            num: ov.num || def.num,
            ar: { title: ov.arTitle || def.ar.title, desc: ov.arDesc || def.ar.desc },
            en: { title: ov.enTitle || def.en.title, desc: ov.enDesc || def.en.desc }
        };
    });
    const customs = (window.siteData.customServices || []).map((s) => ({
        id: String(s.id), isOrig: false, visible: s.visible !== false, num: s.num || "05",
        ar: s.ar || { title: "", desc: "" }, en: s.en || s.ar || { title: "", desc: "" }
    }));
    return [...origs, ...customs];
}

function getAllMergedPackages() {
    const origs = DEFAULT_PACKAGES.map((def) => {
        const ov = window.siteData.origPackages?.[def.id] || {};
        return {
            ...def,
            visible: ov.visible !== false && !ov.deleted,
            available: ov.available !== false,
            highlight: ov.highlight !== undefined ? ov.highlight : def.highlight,
            price: ov.price !== undefined ? ov.price : def.price,
            ar: {
                title: ov.arTitle || def.ar.title,
                sub: ov.arSub || def.ar.sub,
                desc: ov.arDesc || def.ar.desc,
                features: ov.arFeatures ? ov.arFeatures : def.ar.features
            },
            en: {
                title: ov.enTitle || def.en.title,
                sub: ov.enSub || def.en.sub,
                desc: ov.enDesc || def.en.desc,
                features: ov.enFeatures ? ov.enFeatures : def.en.features
            }
        };
    });
    const customs = (window.siteData.customPackages || []).map((p) => ({
        id: String(p.id), isOrig: false, visible: p.visible !== false,
        available: p.available !== false,
        highlight: p.highlight !== undefined ? p.highlight : true,
        price: p.price || "",
        ar: p.ar || { title: "", sub: "", desc: "", features: [] },
        en: p.en || p.ar || { title: "", sub: "", desc: "", features: [] }
    }));
    return [...origs, ...customs];
}

/* ---------------------------------------------------------------------
   Mini Browser Mockup Renderer (Makes Portfolio Pop!)
   --------------------------------------------------------------------- */
function buildMockupHTML(proj) {
    if (proj.imageUrl) {
        return `<img class="project-cover" src="${esc(proj.imageUrl)}" alt="${esc(proj.arTitle)}" loading="lazy">`;
    }

    let inner = "";
    if (proj.mockup === "food") {
        inner = `
            <div class="mockup-food-grid">
                <div class="mockup-food-card"><i class="fa-solid fa-burger"></i><div class="mockup-food-lines"><div></div><div></div></div></div>
                <div class="mockup-food-card"><i class="fa-solid fa-pizza-slice"></i><div class="mockup-food-lines"><div></div><div></div></div></div>
                <div class="mockup-food-card"><i class="fa-solid fa-mug-hot"></i><div class="mockup-food-lines"><div></div><div></div></div></div>
                <div class="mockup-food-card"><i class="fa-solid fa-ice-cream"></i><div class="mockup-food-lines"><div></div><div></div></div></div>
            </div>`;
    } else if (proj.mockup === "dash") {
        inner = `
            <div class="mockup-dash-grid">
                <div class="mockup-dash-side"><span></span><span></span><span></span><span></span></div>
                <div class="mockup-dash-main">
                    <div class="mockup-dash-kpis"><div></div><div></div><div></div></div>
                    <div class="mockup-dash-chart">
                        <span style="height:40%"></span><span style="height:68%"></span><span style="height:52%"></span>
                        <span style="height:88%"></span><span style="height:70%"></span><span style="height:96%"></span>
                    </div>
                </div>
            </div>`;
    } else if (proj.mockup === "ecom") {
        inner = `
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
                <div style="height:90px; border-radius:8px; background:rgba(168,85,247,0.16); border:1px solid rgba(196,181,253,0.2); display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-shirt" style="color:var(--neon-lavender); font-size:1.3rem;"></i></div>
                <div style="height:90px; border-radius:8px; background:rgba(34,211,238,0.14); border:1px solid rgba(34,211,238,0.2); display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-headphones" style="color:var(--accent-pop); font-size:1.3rem;"></i></div>
                <div style="height:90px; border-radius:8px; background:rgba(244,114,182,0.14); border:1px solid rgba(244,114,182,0.2); display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-clock" style="color:#f472b6; font-size:1.3rem;"></i></div>
            </div>
            <div style="height:10px; border-radius:6px; background:var(--grad-btn); width:45%; margin:4px auto 0;"></div>`;
    } else if (proj.mockup === "edu") {
        inner = `
            <div style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; gap:10px; align-items:center; background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">
                    <i class="fa-solid fa-circle-play" style="color:var(--accent-pop); font-size:1.5rem;"></i>
                    <div style="flex:1;"><div class="mock-line accent" style="width:72%;"></div><div class="mock-line short" style="margin:0;"></div></div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                    <div style="height:40px; border-radius:8px; background:rgba(168,85,247,0.14);"></div>
                    <div style="height:40px; border-radius:8px; background:rgba(52,211,153,0.14);"></div>
                </div>
            </div>`;
    } else {
        inner = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
                <i class="${esc(proj.icon || "fa-solid fa-globe")} mockup-center-icon"></i>
                <div class="mock-line accent" style="width:55%; margin:0;"></div>
                <div class="mock-line short" style="width:35%; margin:0;"></div>
            </div>`;
    }

    return `
        <div class="mockup-stage">
            <div class="mockup-top"><span></span><span></span><span></span></div>
            <div class="mockup-body">${inner}</div>
        </div>`;
}

/* ---------------------------------------------------------------------
   Public Section Renderers
   --------------------------------------------------------------------- */
/* Interactive ticker renderer is defined in script.js (preserves #tickerGroupA/#tickerGroupB and openTickerStory) */
if (typeof window.renderTicker !== "function") {
    window.renderTicker = function () {
        const groupA = document.getElementById("tickerGroupA");
        const groupB = document.getElementById("tickerGroupB");
        if (!groupA || !groupB) return;
        const lang = window.currentLang || "ar";
        const items = (window.siteData.tickerItemsArray || window.FIKRA_DEFAULTS?.ticker || DEFAULT_TICKER).filter((t) => t.visible !== false);
        if (!items.length) return;
        const repeated = items.length < 6 ? [...items, ...items] : items;
        const buildHTML = () => repeated.map((t, i) => {
            const origIdx = i % items.length;
            const label = esc(lang === "ar" ? t.ar : (t.en || t.ar));
            const icon = esc(t.icon || "fa-solid fa-wand-magic-sparkles");
            return `<button type="button" class="ticker-item" onclick="openTickerStory(${origIdx})">
                <i class="${icon} tk-icon"></i>
                <span>${label}</span>
                <i class="fa-solid fa-arrow-up-left tk-go"></i>
            </button>`;
        }).join("");
        groupA.innerHTML = buildHTML();
        groupB.innerHTML = buildHTML();
    };
}

window.renderPortfolioSection = function () {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;
    const lang = window.currentLang || "ar";
    const filter = window.currentPortfolioFilter || "all";
    const catLabels = {
        restaurant: lang === "ar" ? "مطاعم" : "Restaurant",
        education: lang === "ar" ? "تعليم" : "Education",
        ecommerce: lang === "ar" ? "متجر" : "E-Commerce",
        corporate: lang === "ar" ? "شركات" : "Corporate",
        dashboard: lang === "ar" ? "داشبورد" : "Dashboard",
        other: lang === "ar" ? "ويب" : "Web UI"
    };

    const projects = window.getAllMergedProjects().filter((p) => {
        if (p.visible === false) return false;
        if (filter === "all") return true;
        return p.category === filter;
    });

    if (!projects.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:50px; color:var(--text-muted);">${
            lang === "ar" ? "مفيش مشاريع في القسم ده حالياً." : "No projects in this category yet."
        }</div>`;
        return;
    }

    grid.innerHTML = projects
        .map((proj, idx) => {
            const title = lang === "ar" ? proj.arTitle : (proj.enTitle || proj.arTitle);
            const sub = lang === "ar" ? (proj.arSub || proj.arDesc) : (proj.enSub || proj.enDesc || proj.arSub);
            const tagsHTML = (proj.tags || []).slice(0, 3).map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("");
            const previewText = window.translations?.[lang]?.["preview-label"] || "معاينة التفاصيل";
            return `
            <article class="portfolio-card reveal ${proj.featured ? "featured-span" : ""}" style="--delay:${idx * 60}ms" onclick="window.openProjectById('${esc(proj.id)}')">
                <div class="portfolio-media">
                    <span class="card-cat-badge">${catLabels[proj.category] || catLabels.other}</span>
                    ${proj.featured ? `<span class="card-featured-badge"><i class="fa-solid fa-star"></i> ${lang === "ar" ? "مميز" : "Featured"}</span>` : ""}
                    ${buildMockupHTML(proj)}
                    <div class="portfolio-overlay">
                        <span class="preview-pill"><i class="fa-regular fa-eye"></i> ${previewText}</span>
                    </div>
                </div>
                <div class="portfolio-info">
                    <h3><span>${esc(title)}</span><i class="fa-solid fa-arrow-up-left arrow-go"></i></h3>
                    <p>${esc(sub)}</p>
                    <div class="portfolio-tags">${tagsHTML}</div>
                </div>
                <button type="button" class="inline-edit-chip" onclick="event.stopPropagation(); window.openProjectEditor('${esc(proj.id)}')">
                    <i class="fa-solid fa-pen"></i> تعديل
                </button>
            </article>`;
        })
        .join("");

    window.observeReveals && window.observeReveals();
};

window.openProjectById = function (id) {
    const proj = window.getAllMergedProjects().find((p) => String(p.id) === String(id));
    if (proj && window.openProjectCaseModal) window.openProjectCaseModal(proj);
};

function renderFeaturesSection() {
    const grid = document.getElementById("featuresGrid");
    if (!grid) return;
    const lang = window.currentLang || "ar";
    const items = getAllMergedFeatures().filter((f) => f.visible !== false);
    grid.innerHTML = items
        .map(
            (f, idx) => `
        <div class="feature-card reveal" style="--delay:${idx * 60}ms">
            <div class="feature-icon-box"><i class="${esc(f.icon)} feature-icon"></i></div>
            <h3>${esc(lang === "ar" ? f.ar.title : f.en.title)}</h3>
            <p>${esc(lang === "ar" ? f.ar.desc : f.en.desc)}</p>
            <button type="button" class="inline-edit-chip" onclick="window.openFeatureEditor('${esc(f.id)}')">
                <i class="fa-solid fa-pen"></i> تعديل
            </button>
        </div>`
        )
        .join("");
}

function renderServicesSection() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;
    const lang = window.currentLang || "ar";
    const items = getAllMergedServices().filter((s) => s.visible !== false);
    grid.innerHTML = items
        .map(
            (s, idx) => `
        <div class="service-card reveal" style="--delay:${idx * 60}ms">
            <div class="num">${esc(s.num)}</div>
            <h3>${esc(lang === "ar" ? s.ar.title : s.en.title)}</h3>
            <p>${esc(lang === "ar" ? s.ar.desc : s.en.desc)}</p>
            <button type="button" class="inline-edit-chip" onclick="window.openServiceEditor('${esc(s.id)}')">
                <i class="fa-solid fa-pen"></i> تعديل
            </button>
        </div>`
        )
        .join("");
}

function renderPricingSection() {
    const grid = document.getElementById("pricingGrid");
    if (!grid) return;
    const lang = window.currentLang || "ar";
    const pkgs = getAllMergedPackages().filter((p) => p.visible !== false);

    grid.innerHTML = pkgs
        .map((pkg, idx) => {
            const title = lang === "ar" ? pkg.ar.title : pkg.en.title;
            const sub = lang === "ar" ? pkg.ar.sub : pkg.en.sub;
            const feats = lang === "ar" ? pkg.ar.features : (pkg.en.features?.length ? pkg.en.features : pkg.ar.features);
            const featsHTML = (feats || []).filter(Boolean).map((f) => `<li>${esc(f)}</li>`).join("");

            let badgeHTML = "";
            if (pkg.available === false) {
                badgeHTML = `<div class="badge badge-danger">${lang === "ar" ? "غير متاح حالياً" : "Unavailable"}</div>`;
            } else if (!pkg.isOrig) {
                badgeHTML = `<div class="badge badge-new">${lang === "ar" ? "عرض جديد" : "New Offer"}</div>`;
            } else if (pkg.highlight) {
                badgeHTML = `<div class="badge">${lang === "ar" ? "الأكثر طلباً" : "Most Popular"}</div>`;
            }

            return `
            <div class="pricing-card reveal ${pkg.highlight ? "highlight" : ""} ${pkg.available === false ? "unavailable" : ""}" style="--delay:${idx * 70}ms">
                ${badgeHTML}
                ${!pkg.isOrig ? `<div class="custom-arrow"><i class="fa-solid fa-arrow-down"></i></div>` : ""}
                <h3>${esc(title)}</h3>
                <p>${esc(sub)}</p>
                ${pkg.price ? `<div class="price-display-tag" style="display:block;">${esc(pkg.price)}</div>` : ""}
                <ul>${featsHTML}</ul>
                <button class="btn-block ${pkg.highlight ? "btn-primary" : "btn-outline"}" onclick="window.openPackageById('${esc(pkg.id)}')">
                    ${lang === "ar" ? "تفاصيل (About)" : "Details (About)"}
                </button>
                <button type="button" class="inline-edit-chip" onclick="window.openPackageEditor('${esc(pkg.id)}')">
                    <i class="fa-solid fa-pen"></i> تعديل
                </button>
            </div>`;
        })
        .join("");
}

window.openPackageById = function (id) {
    const pkg = getAllMergedPackages().find((p) => String(p.id) === String(id));
    if (pkg && window.openPackageModal) {
        window.openPackageModal({
            arTitle: pkg.ar.title, enTitle: pkg.en.title,
            arDesc: pkg.ar.desc, enDesc: pkg.en.desc,
            arFeatures: pkg.ar.features, enFeatures: pkg.en.features,
            price: pkg.price, available: pkg.available
        });
    }
};

function renderTestimonialsSection() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;
    const lang = window.currentLang || "ar";
    const items = (window.siteData.testimonials || DEFAULT_TESTIMONIALS).filter((t) => t.visible !== false);
    grid.innerHTML = items
        .map((t, idx) => {
            const name = lang === "ar" ? t.arName : (t.enName || t.arName);
            const role = lang === "ar" ? t.arRole : (t.enRole || t.arRole);
            const text = lang === "ar" ? t.arText : (t.enText || t.arText);
            const stars = Array.from({ length: t.rating || 5 }, () => `<i class="fa-solid fa-star"></i>`).join("");
            const initial = (name || "F").trim().charAt(0);
            return `
            <div class="testimonial-card reveal" style="--delay:${idx * 60}ms">
                <div>
                    <div class="testimonial-stars">${stars}</div>
                    <p class="testimonial-text">«${esc(text)}»</p>
                </div>
                <div class="testimonial-author">
                    <div class="author-avatar">${esc(initial)}</div>
                    <div class="author-info">
                        <h4>${esc(name)}</h4>
                        <span>${esc(role)}</span>
                    </div>
                </div>
            </div>`;
        })
        .join("");
}

function renderFaqSection() {
    const list = document.getElementById("faqList");
    if (!list) return;
    const lang = window.currentLang || "ar";
    const items = (window.siteData.faqs || DEFAULT_FAQS).filter((q) => q.visible !== false);
    list.innerHTML = items
        .map(
            (q, idx) => `
        <div class="faq-item reveal ${idx === 0 ? "open" : ""}">
            <button type="button" class="faq-q" onclick="window.toggleFaq(this)">
                <span>${esc(lang === "ar" ? q.arQ : (q.enQ || q.arQ))}</span>
                <i class="fa-solid fa-plus"></i>
            </button>
            <div class="faq-a">${esc(lang === "ar" ? q.arA : (q.enA || q.arA))}</div>
        </div>`
        )
        .join("");
}

function renderTeamAndSocial() {
    const lang = window.currentLang || "ar";
    const teamBox = document.getElementById("teamContactsContainer");
    if (teamBox) {
        const members = window.siteData.teamMembers || DEFAULT_TEAM;
        teamBox.innerHTML = members
            .map(
                (m) => `
            <div class="team-member">
                <span>${esc(lang === "ar" ? m.arName : (m.enName || m.arName))}:</span>
                <a href="https://wa.me/${esc((m.wa || "").replace(/\D/g, ""))}?text=مرحبا، اريد الاستفسار عن انشاء موقع" target="_blank">
                    ${lang === "ar" ? "تواصل الآن" : "Contact"}
                </a>
            </div>`
            )
            .join("");
    }

const BRAND_SVGS = {
    fb: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
    ig: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    wa: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.94 11.94 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.91 9.91 0 0 1-1.52-5.3c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.03 7.03 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.49-4.46 9.9-9.94 9.9zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>`
};

    const soc = window.siteData.socialLinks || DEFAULT_SOCIAL;
    const socBox = document.getElementById("socialIconsContainer");
    if (socBox) {
        socBox.innerHTML = `
            ${soc.fb ? `<a href="${esc(soc.fb)}" target="_blank" aria-label="Facebook">${BRAND_SVGS.fb}</a>` : ""}
            ${soc.ig ? `<a href="${esc(soc.ig)}" target="_blank" aria-label="Instagram">${BRAND_SVGS.ig}</a>` : ""}
            ${soc.wa ? `<a href="${esc(soc.wa)}" target="_blank" aria-label="WhatsApp">${BRAND_SVGS.wa}</a>` : ""}`;
    }

    const mainWa = (window.siteData.siteConfig?.mainWhatsapp || "201022792130").replace(/\D/g, "");
    const fabWa = document.getElementById("floatingWaBtn");
    if (fabWa) fabWa.href = `https://wa.me/${mainWa}?text=مرحبا، اريد الاستفسار عن انشاء موقع`;
}

function applyAppearanceAndConfig() {
    // Theme preset
    const preset = window.siteData.themePreset || "violet";
    document.body.setAttribute("data-theme", preset);

    // Visibility toggles
    const vis = window.siteData.sectionVisibility || {};
    const toggleEl = (id, show) => {
        const el = document.getElementById(id);
        if (el) el.style.display = show === false ? "none" : "";
    };
    toggleEl("section-ticker", vis.ticker);
    toggleEl("process", vis.process);
    toggleEl("testimonials", vis.testimonials);
    toggleEl("faq", vis.faq);
    toggleEl("floatingWaBtn", vis.floatwa);

    document.body.classList.toggle("no-aurora", vis.aurora === false);
    document.body.classList.toggle("no-spotlight", vis.spotlight === false);

    // Stats
    const stats = window.siteData.heroStats || { s1: "15+", s2: "24h", s3: "100%" };
    const s1 = document.getElementById("stat1Val");
    const s2 = document.getElementById("stat2Val");
    const s3 = document.getElementById("stat3Val");
    if (s1) s1.textContent = stats.s1 || "15+";
    if (s2) s2.textContent = stats.s2 || "24h";
    if (s3) s3.textContent = stats.s3 || "100%";

    // Announcement & maintenance
    const cfg = window.siteData.siteConfig || {};
    const bar = document.getElementById("announcementBar");
    if (bar) {
        if (cfg.announceEnabled && cfg.announceText) {
            document.getElementById("announcementText").textContent = cfg.announceText;
            const lnk = document.getElementById("announcementLink");
            if (cfg.announceLink) {
                lnk.href = cfg.announceLink;
                lnk.style.display = "inline";
            } else {
                lnk.style.display = "none";
            }
            bar.style.display = "flex";
        } else {
            bar.style.display = "none";
        }
    }

    const maint = document.getElementById("maintenanceBanner");
    if (maint) maint.style.display = cfg.maintenance ? "flex" : "none";

    // Availability text
    const availEl = document.getElementById("availabilityText");
    if (availEl) {
        const txt = window.currentLang === "ar" ? cfg.availAr : cfg.availEn;
        if (txt) availEl.textContent = txt;
    }
}

window.renderAllData = function () {
    applyAppearanceAndConfig();
    window.renderTicker();
    window.renderPortfolioSection();
    renderFeaturesSection();
    renderServicesSection();
    renderPricingSection();
    renderTestimonialsSection();
    renderFaqSection();
    renderTeamAndSocial();
    window.observeReveals && window.observeReveals();
    updateSidebarCounts();
};

/* ---------------------------------------------------------------------
   Firebase Load & Save
   --------------------------------------------------------------------- */
function setSyncStatus(state, text) {
    const pill = document.getElementById("syncStatusText");
    if (pill) pill.textContent = text;
}

async function loadSiteData() {
    try {
        const docSnap = await getDoc(doc(db, "settings", "site_content"));
        if (docSnap.exists()) {
            const incoming = docSnap.data();
            window.siteData = {
                ...window.siteData,
                ...incoming,
                siteConfig: { ...window.siteData.siteConfig, ...(incoming.siteConfig || {}) },
                sectionVisibility: { ...window.siteData.sectionVisibility, ...(incoming.sectionVisibility || {}) },
                heroStats: { ...window.siteData.heroStats, ...(incoming.heroStats || {}) },
                socialLinks: { ...window.siteData.socialLinks, ...(incoming.socialLinks || {}) }
            };

            // Legacy ticker migration
            if (incoming.tickerItems && !incoming.tickerItemsArray) {
                window.siteData.tickerItemsArray = incoming.tickerItems.map((t, i) => ({
                    id: Date.now() + i, ar: t, en: t, visible: true
                }));
            }
            if (!window.siteData.tickerItemsArray || !window.siteData.tickerItemsArray.length) {
                window.siteData.tickerItemsArray = JSON.parse(JSON.stringify(DEFAULT_TICKER));
            }
            setSyncStatus("ok", "متصل بـ Firebase");
        }
    } catch (err) {
        console.warn("Using default local data:", err);
        setSyncStatus("warn", "وضع المعاينة المحلية");
    }

    // Load local backup leads initially
    try {
        leadsCache = JSON.parse(localStorage.getItem("fikra_leads_backup") || "[]");
    } catch {
        leadsCache = [];
    }

    window.reRenderTexts && window.reRenderTexts();
    window.renderAllData();
}

async function saveSiteData(toastMsg) {
    setSyncStatus("saving", "جاري الحفظ...");
    try {
        await setDoc(doc(db, "settings", "site_content"), window.siteData, { merge: true });
        setSyncStatus("ok", "تم الحفظ ✓");
        window.renderAllData();
        window.refreshAdminPanels();
        if (toastMsg) window.showToast(toastMsg, "success");
    } catch (err) {
        console.error("Firestore Save Error:", err);
        setSyncStatus("err", "خطأ في الحفظ");
        window.showToast("حدث خطأ أثناء الحفظ في Firebase — تأكد من الصلاحيات", "error");
    }
}

/* ---------------------------------------------------------------------
   Leads Inbox (Saves to Firestore settings/site_leads + localStorage)
   --------------------------------------------------------------------- */
window.saveNewLead = async function (lead) {
    leadsCache.unshift(lead);
    try {
        localStorage.setItem("fikra_leads_backup", JSON.stringify(leadsCache.slice(0, 100)));
    } catch {}
    updateSidebarCounts();

    try {
        await setDoc(doc(db, "settings", "site_leads"), { items: leadsCache.slice(0, 100) }, { merge: true });
    } catch {
        // Silently rely on local backup if Firestore rules block anonymous writes
    }
};

window.refreshLeads = async function () {
    try {
        const snap = await getDoc(doc(db, "settings", "site_leads"));
        if (snap.exists() && Array.isArray(snap.data().items)) {
            const remote = snap.data().items;
            const local = JSON.parse(localStorage.getItem("fikra_leads_backup") || "[]");
            const map = new Map();
            [...remote, ...local].forEach((l) => map.set(String(l.id), l));
            leadsCache = Array.from(map.values()).sort((a, b) => (b.id || 0) - (a.id || 0));
            localStorage.setItem("fikra_leads_backup", JSON.stringify(leadsCache));
        }
    } catch {}
    window.renderCmsLeads();
    updateSidebarCounts();
};

async function persistLeads() {
    localStorage.setItem("fikra_leads_backup", JSON.stringify(leadsCache));
    try {
        await setDoc(doc(db, "settings", "site_leads"), { items: leadsCache }, { merge: true });
    } catch {}
    updateSidebarCounts();
}

/* ---------------------------------------------------------------------
   Firebase Auth
   --------------------------------------------------------------------- */
window.loginAdmin = async function () {
    const email = document.getElementById("adminEmail")?.value.trim();
    const pass = document.getElementById("adminPassword")?.value.trim();
    const btn = document.getElementById("adminLoginBtn");
    if (!email || !pass) return window.showToast("يرجى كتابة البريد الإلكتروني وكلمة المرور!", "error");

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> جاري الدخول...`;
    }

    try {
        await signInWithEmailAndPassword(auth, email, pass);
        window.showToast("مرحباً بك في FIKRA Studio CMS!", "success");
    } catch (err) {
        console.error("Firebase Login Error:", err);
        const code = err?.code || "";
        const errorMap = {
            "auth/invalid-credential": "بيانات الدخول غير صحيحة.",
            "auth/wrong-password": "كلمة المرور غير صحيحة.",
            "auth/user-not-found": "البريد الإلكتروني غير مسجل في Firebase.",
            "auth/invalid-email": "صيغة البريد الإلكتروني غير صحيحة.",
            "auth/user-disabled": "هذا الحساب معطّل من لوحة Firebase.",
            "auth/operation-not-allowed": "تسجيل الدخول بالإيميل والباسورد غير مفعّل في Firebase.",
            "auth/unauthorized-domain": "الدومين الحالي غير مضاف في Authorized Domains داخل Firebase.",
            "auth/too-many-requests": "محاولات دخول كثيرة، انتظر قليلاً ثم أعد المحاولة.",
            "auth/network-request-failed": "تعذر الاتصال بخوادم Firebase — تأكد من الإنترنت."
        };
        const msg = errorMap[code] || `تعذر تسجيل الدخول (${code || err?.message || "خطأ غير معروف"}).`;
        window.showToast(msg, "error");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> <span>تسجيل الدخول</span>`;
        }
    }
};

window.logoutAdmin = async function () {
    const ok = await window.showConfirm("تسجيل الخروج", "هل تريد تسجيل الخروج من لوحة التحكم؟");
    if (!ok) return;
    try {
        await signOut(auth);
        quickEditEnabled = false;
        document.body.classList.remove("quick-edit-active");
        document.getElementById("adminModal")?.classList.remove("open");
        window.showToast("تم تسجيل الخروج بنجاح", "info");
    } catch {
        window.showToast("حدث خطأ أثناء الخروج", "error");
    }
};

onAuthStateChanged(auth, (user) => {
    const loginForm = document.getElementById("adminLoginForm");
    const dashboard = document.getElementById("adminDashboard");
    const badge = document.getElementById("adminLogoBadge");
    const quickBtn = document.getElementById("adminQuickBtn");
    const qeBtn = document.getElementById("quickEditToggleBtn");
    const emailEl = document.getElementById("adminUserEmail");
    const welcome = document.getElementById("adminWelcomeMsg");
    const firstEl = document.getElementById("adminFirstName");

    if (user) {
        isAdminLoggedIn = true;
        currentAdminEmail = user.email || "";
        loginForm && (loginForm.style.display = "none");
        dashboard && dashboard.classList.add("active");
        badge && (badge.style.display = "inline-flex");
        quickBtn && (quickBtn.style.display = "inline-flex");
        qeBtn && (qeBtn.style.display = "inline-flex");
        emailEl && (emailEl.textContent = currentAdminEmail);
        if (welcome && firstEl) {
            firstEl.textContent = currentAdminEmail.split("@")[0].split(/[.-]/)[0];
            welcome.style.display = "inline-flex";
        }
        window.refreshLeads();
        window.refreshAdminPanels();
    } else {
        isAdminLoggedIn = false;
        currentAdminEmail = "";
        loginForm && (loginForm.style.display = "block");
        dashboard && dashboard.classList.remove("active");
        badge && (badge.style.display = "none");
        quickBtn && (quickBtn.style.display = "none");
        qeBtn && (qeBtn.style.display = "none");
        welcome && (welcome.style.display = "none");
    }
});

/* ---------------------------------------------------------------------
   Inline Quick-Edit Mode (Click Edit Directly on Live Portfolio)
   --------------------------------------------------------------------- */
window.toggleQuickEditMode = function (forceState) {
    if (!isAdminLoggedIn) return;
    quickEditEnabled = typeof forceState === "boolean" ? forceState : !quickEditEnabled;
    document.body.classList.toggle("quick-edit-active", quickEditEnabled);
    const sysCheck = document.getElementById("sysQuickEdit");
    if (sysCheck) sysCheck.checked = quickEditEnabled;
    const btn = document.getElementById("quickEditToggleBtn");
    if (btn) {
        btn.style.background = quickEditEnabled ? "rgba(34,211,238,0.22)" : "";
    }
    window.showToast(
        quickEditEnabled ? "تم تفعيل وضع التعديل السريع على الصفحة" : "تم إيقاف وضع التعديل السريع",
        "info"
    );
};

/* ---------------------------------------------------------------------
   CMS Navigation & Refresh
   --------------------------------------------------------------------- */
const PANEL_TITLES = {
    "panel-overview": "نظرة عامة",
    "panel-leads": "الطلبات الواردة (Inbox)",
    "panel-projects": "إدارة المشاريع",
    "panel-packages": "الباقات والأسعار",
    "panel-features": "إدارة المميزات",
    "panel-services": "إدارة الخدمات",
    "panel-ticker": "إدارة الشريط المتحرك",
    "panel-social-proof": "آراء العملاء والأسئلة الشائعة",
    "panel-texts": "النصوص، الإحصائيات والفريق",
    "panel-appearance": "المظهر والألوان",
    "panel-system": "الصلاحيات والنسخ الاحتياطي"
};

window.switchCmsPanel = function (panelId, btn) {
    document.querySelectorAll(".admin-panel").forEach((p) => p.classList.remove("active"));
    document.getElementById(panelId)?.classList.add("active");

    document.querySelectorAll(".admin-nav-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-panel") === panelId);
    });

    const titleEl = document.getElementById("cmsPanelTitle");
    if (titleEl) titleEl.textContent = PANEL_TITLES[panelId] || "لوحة التحكم";

    document.getElementById("adminSidebar")?.classList.remove("open");
    window.refreshAdminPanels();
};

function updateSidebarCounts() {
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const newLeads = leadsCache.filter((l) => l.status === "new").length;
    set("count-leads", newLeads || leadsCache.length);
    set("count-projects", window.getAllMergedProjects().length);
    set("count-packages", getAllMergedPackages().length);
    set("count-features", getAllMergedFeatures().length);
    set("count-services", getAllMergedServices().length);
    set("count-ticker", (window.siteData.tickerItemsArray || []).length);
}

window.refreshAdminPanels = function () {
    updateSidebarCounts();
    renderCmsOverview();
    window.renderCmsLeads();
    window.renderCmsProjects();
    renderCmsPackages();
    renderCmsFeatures();
    renderCmsServices();
    renderCmsTicker();
    renderCmsTestimonialsAndFaqs();
    renderCmsTeamAndConfig();
    renderCmsLogs();
};

/* --- 1. Overview --- */
function renderCmsOverview() {
    const kpi = document.getElementById("kpiGrid");
    if (!kpi) return;
    const allProj = window.getAllMergedProjects();
    const visProj = allProj.filter((p) => p.visible !== false).length;
    const allPkgs = getAllMergedPackages().filter((p) => p.visible !== false).length;
    const newLeads = leadsCache.filter((l) => l.status === "new").length;

    kpi.innerHTML = `
        <div class="kpi-card"><div class="kpi-top"><span>المشاريع الظاهرة</span><i class="fa-solid fa-layer-group"></i></div><div class="kpi-val">${visProj} / ${allProj.length}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span>الطلبات الجديدة</span><i class="fa-solid fa-inbox"></i></div><div class="kpi-val" style="color:var(--accent-pop);">${newLeads}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span>الباقات النشطة</span><i class="fa-solid fa-tags"></i></div><div class="kpi-val">${allPkgs}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span>الخدمات والمميزات</span><i class="fa-solid fa-wand-magic-sparkles"></i></div><div class="kpi-val">${getAllMergedServices().length + getAllMergedFeatures().length}</div></div>`;

    const cfg = window.siteData.siteConfig || {};
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ""; };
    const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    setVal("cfgAvailAr", cfg.availAr);
    setVal("cfgAvailEn", cfg.availEn);
    setVal("cfgAnnounceText", cfg.announceText);
    setVal("cfgAnnounceLink", cfg.announceLink);
    setChk("cfgAnnounceEnabled", cfg.announceEnabled);
    setChk("cfgMaintenance", cfg.maintenance);
}

window.saveSiteConfig = async function () {
    window.siteData.siteConfig = {
        ...window.siteData.siteConfig,
        availAr: document.getElementById("cfgAvailAr").value.trim(),
        availEn: document.getElementById("cfgAvailEn").value.trim(),
        announceText: document.getElementById("cfgAnnounceText").value.trim(),
        announceLink: document.getElementById("cfgAnnounceLink").value.trim(),
        announceEnabled: document.getElementById("cfgAnnounceEnabled").checked,
        maintenance: document.getElementById("cfgMaintenance").checked
    };
    logAction("تحديث إعدادات حالة الموقع والإعلان");
    await saveSiteData("تم حفظ إعدادات الحالة بنجاح!");
};

/* --- 2. Leads Inbox --- */
window.renderCmsLeads = function () {
    const box = document.getElementById("cmsLeadsList");
    if (!box) return;
    const q = (document.getElementById("searchLeads")?.value || "").toLowerCase();
    const filtered = leadsCache.filter(
        (l) => !q || `${l.name} ${l.contact} ${l.idea} ${l.type}`.toLowerCase().includes(q)
    );

    if (!filtered.length) {
        box.innerHTML = `<div class="cms-card" style="text-align:center; color:var(--text-muted); padding:40px;">لا توجد طلبات واردة حالياً. أي عميل يجهّز طلب من نموذج التواصل سيظهر هنا تلقائياً.</div>`;
        return;
    }

    const statusLabels = { new: ["جديد", "orig"], progress: ["جاري التواصل", "warn"], done: ["مكتمل", "ok"] };
    box.innerHTML = filtered
        .map((l) => {
            const [sTxt, sCls] = statusLabels[l.status] || statusLabels.new;
            const dateStr = l.createdAt ? new Date(l.createdAt).toLocaleString("ar-EG", { hour12: true, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
            const waClean = (l.contact || "").replace(/\D/g, "");
            return `
            <div class="lead-card">
                <div class="lead-head">
                    <div>
                        <strong style="font-size:1.02rem;">${esc(l.name)}</strong>
                        <span class="pill-tag ${sCls}" style="margin-inline-start:6px;">${sTxt}</span>
                        <span class="pill-tag">${esc(l.type)}</span>
                        ${l.scale ? `<span class="pill-tag custom">${esc(l.scale)}</span>` : ""}
                        <div style="font-size:0.82rem; color:var(--accent-pop); margin-top:4px;">${esc(l.contact)} · <span style="color:var(--text-muted);">${dateStr}</span></div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <select class="form-control" style="padding:5px 10px; font-size:0.8rem; width:auto;" onchange="window.updateLeadStatus(${l.id}, this.value)">
                            <option value="new" ${l.status === "new" ? "selected" : ""}>جديد</option>
                            <option value="progress" ${l.status === "progress" ? "selected" : ""}>جاري التواصل</option>
                            <option value="done" ${l.status === "done" ? "selected" : ""}>مكتمل</option>
                        </select>
                        ${waClean.length >= 9 ? `<a href="https://wa.me/${waClean.startsWith("0") ? "2" + waClean : waClean}" target="_blank" class="icon-action-btn" title="WhatsApp" style="color:#25d366;"><svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.94 11.94 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.91 9.91 0 0 1-1.52-5.3c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.03 7.03 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.49-4.46 9.9-9.94 9.9zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg></a>` : ""}
                        <button class="icon-action-btn danger" onclick="window.deleteLead(${l.id})" title="حذف"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
                <div class="lead-idea">${esc(l.idea)}</div>
            </div>`;
        })
        .join("");
};

window.updateLeadStatus = async function (id, status) {
    const item = leadsCache.find((l) => String(l.id) === String(id));
    if (item) {
        item.status = status;
        await persistLeads();
        window.renderCmsLeads();
        window.showToast("تم تحديث حالة الطلب", "success");
    }
};

window.deleteLead = async function (id) {
    const ok = await window.showConfirm("حذف الطلب", "هل أنت متأكد من حذف هذا الطلب من القائمة؟");
    if (!ok) return;
    leadsCache = leadsCache.filter((l) => String(l.id) !== String(id));
    await persistLeads();
    window.renderCmsLeads();
    window.showToast("تم حذف الطلب", "info");
};

window.exportLeadsJson = function () {
    downloadJson(leadsCache, "fikra-leads.json");
    window.showToast("تم تصدير الطلبات بنجاح", "success");
};

/* --- Reusable Sub-Modal Editor --- */
function openCmsEditor(title, htmlContent) {
    document.getElementById("cmsEditorTitle").textContent = title;
    document.getElementById("cmsEditorBody").innerHTML = htmlContent;
    document.getElementById("cmsEditorModal").classList.add("open");
}

window.closeCmsEditor = function () {
    document.getElementById("cmsEditorModal").classList.remove("open");
};

/* --- 3. Projects Manager (Unified Original + Custom) --- */
window.renderCmsProjects = function () {
    const list = document.getElementById("cmsProjectsList");
    if (!list) return;
    const q = (document.getElementById("searchProjects")?.value || "").toLowerCase();
    const items = window.getAllMergedProjects().filter(
        (p) => !(p.isOrig && window.siteData.origProjects?.[p.id]?.deleted)
            && (!q || `${p.arTitle} ${p.enTitle} ${p.category}`.toLowerCase().includes(q))
    );

    list.innerHTML = items
        .map(
            (p) => `
        <div class="cms-item-card ${p.visible === false ? "hidden-item" : ""}">
            <div class="cms-item-main">
                <div class="cms-thumb">${p.imageUrl ? `<img src="${esc(p.imageUrl)}">` : `<i class="${esc(p.icon)}"></i>`}</div>
                <div class="cms-item-meta">
                    <h4>
                        ${esc(p.arTitle)}
                        <span class="pill-tag ${p.isOrig ? "orig" : "custom"}">${p.isOrig ? "أساسي" : "مُضاف"}</span>
                        ${p.featured ? `<span class="pill-tag warn"><i class="fa-solid fa-star"></i> مميز</span>` : ""}
                        ${p.visible === false ? `<span class="pill-tag danger">مخفي</span>` : ""}
                    </h4>
                    <p>${esc(p.category)} · ${esc(p.url || "بدون رابط خارجي")}</p>
                </div>
            </div>
            <div class="cms-item-actions">
                <button class="icon-action-btn ${p.featured ? "active" : ""}" title="تمييز" onclick="window.toggleProjectFlag('${esc(p.id)}','featured')"><i class="fa-solid fa-star"></i></button>
                <button class="icon-action-btn" title="${p.visible === false ? "إظهار" : "إخفاء"}" onclick="window.toggleProjectFlag('${esc(p.id)}','visible')"><i class="fa-solid ${p.visible === false ? "fa-eye-slash" : "fa-eye"}"></i></button>
                <button class="icon-action-btn" title="تعديل" onclick="window.openProjectEditor('${esc(p.id)}')"><i class="fa-solid fa-pen"></i></button>
                <button class="icon-action-btn danger" title="حذف" onclick="window.deleteProject('${esc(p.id)}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`
        )
        .join("");
};

window.toggleProjectFlag = async function (id, flag) {
    const p = window.getAllMergedProjects().find((x) => String(x.id) === String(id));
    if (!p) return;
    if (p.isOrig) {
        if (!window.siteData.origProjects) window.siteData.origProjects = {};
        const prev = window.siteData.origProjects[id] || {};
        window.siteData.origProjects[id] = { ...prev, [flag]: flag === "visible" ? p.visible === false : !p.featured };
    } else {
        const idx = window.siteData.customCards.findIndex((c) => String(c.id) === String(id));
        if (idx > -1) {
            const cur = window.siteData.customCards[idx];
            cur[flag] = flag === "visible" ? cur.visible === false : !cur.featured;
        }
    }
    logAction(`تحديث حالة المشروع: ${p.arTitle}`);
    await saveSiteData("تم تحديث المشروع");
};

window.openProjectEditor = function (id = null) {
    const existing = id ? window.getAllMergedProjects().find((p) => String(p.id) === String(id)) : null;
    const p = existing || {
        id: "", isOrig: false, visible: true, featured: false, category: "corporate",
        icon: "fa-solid fa-globe", imageUrl: "", url: "", version: "",
        arTitle: "", enTitle: "", arSub: "", enSub: "", arDesc: "", enDesc: "", tags: ["UI/UX", "Responsive"]
    };
    openCmsEditor(
        existing ? `تعديل المشروع: ${p.arTitle}` : "إضافة مشروع جديد",
        `
        <div class="switch-row">
            <div class="switch-info"><strong>ظاهر للعملاء</strong><span>إظهار أو إخفاء المشروع من المعرض</span></div>
            <label class="toggle-switch"><input type="checkbox" id="edProjVis" ${p.visible !== false ? "checked" : ""}><span class="toggle-slider"></span></label>
        </div>
        <div class="switch-row">
            <div class="switch-info"><strong>مشروع مميز (Featured)</strong><span>يظهر بشارة مميز وإطار بارز</span></div>
            <label class="toggle-switch"><input type="checkbox" id="edProjFeat" ${p.featured ? "checked" : ""}><span class="toggle-slider"></span></label>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>العنوان (عربي)</label><input id="edProjArTitle" class="form-control" value="${esc(p.arTitle)}"></div>
            <div class="form-group" style="flex:1;"><label>العنوان (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edProjArTitle','edProjEnTitle')">ترجمة</button></label><input id="edProjEnTitle" class="form-control" value="${esc(p.enTitle)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>الوصف المختصر (عربي)</label><input id="edProjArSub" class="form-control" value="${esc(p.arSub)}"></div>
            <div class="form-group" style="flex:1;"><label>الوصف المختصر (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edProjArSub','edProjEnSub')">ترجمة</button></label><input id="edProjEnSub" class="form-control" value="${esc(p.enSub)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>وصف المودال (عربي)</label><textarea id="edProjArDesc" class="form-control" style="height:80px;">${esc(p.arDesc)}</textarea></div>
            <div class="form-group" style="flex:1;"><label>وصف المودال (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edProjArDesc','edProjEnDesc')">ترجمة</button></label><textarea id="edProjEnDesc" class="form-control" style="height:80px;">${esc(p.enDesc)}</textarea></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;">
                <label>التصنيف</label>
                <select id="edProjCat" class="form-control">
                    <option value="restaurant" ${p.category === "restaurant" ? "selected" : ""}>مطاعم</option>
                    <option value="education" ${p.category === "education" ? "selected" : ""}>تعليم</option>
                    <option value="ecommerce" ${p.category === "ecommerce" ? "selected" : ""}>متاجر</option>
                    <option value="corporate" ${p.category === "corporate" ? "selected" : ""}>شركات</option>
                    <option value="dashboard" ${p.category === "dashboard" ? "selected" : ""}>لوحات تحكم</option>
                    <option value="other" ${p.category === "other" ? "selected" : ""}>أخرى</option>
                </select>
            </div>
            <div class="form-group" style="flex:1;">
                <label>الأيقونة <button type="button" class="translate-btn" onclick="window.openIconPicker('edProjIcon')">اختيار مرئي</button></label>
                <input id="edProjIcon" class="form-control" value="${esc(p.icon)}">
            </div>
        </div>
        <div class="form-group">
            <label>رابط المشروع المباشر <button type="button" class="translate-btn" onclick="window.clearProjectUrl()">مسح الرابط</button></label>
            <input id="edProjUrl" type="url" class="form-control" value="${esc(p.url)}" placeholder="https://...">
        </div>
        <div class="form-group">
            <label>صورة غلاف المشروع (رابط أو رفع من جهازك)
                <span style="display:flex; gap:6px; flex-wrap:wrap;">
                    <label class="translate-btn" style="cursor:pointer;">
                        <i class="fa-solid fa-upload"></i> رفع صورة
                        <input type="file" accept="image/*" style="display:none;" onchange="window.handleProjectImageUpload(event)">
                    </label>
                    <button type="button" class="translate-btn" style="color:#fca5a5; border-color:rgba(248,113,113,0.4); background:rgba(248,113,113,0.12);" onclick="window.removeProjectImage()">
                        <i class="fa-solid fa-trash"></i> إزالة الصورة
                    </button>
                </span>
            </label>
            <input id="edProjImg" type="text" class="form-control" value="${esc(p.imageUrl)}" placeholder="https://.../cover.jpg" oninput="window.updateProjectImagePreview(this.value)">
            <div id="edProjImgPreviewWrap" style="margin-top:10px; ${p.imageUrl ? "display:block;" : "display:none;"}">
                <img id="edProjImgPreview" src="${esc(p.imageUrl)}" alt="Preview" style="width:100%; max-height:180px; object-fit:cover; border-radius:12px; border:1px solid rgba(196,181,253,0.28);">
            </div>
        </div>
        <div class="form-group">
            <label>شكل العرض الافتراضي (في حالة عدم وجود صورة)</label>
            <select id="edProjMockup" class="form-control">
                <option value="food" ${p.mockup === "food" ? "selected" : ""}>مطاعم (Food Menu)</option>
                <option value="edu" ${p.mockup === "edu" ? "selected" : ""}>تعليم (E-Learning)</option>
                <option value="ecom" ${p.mockup === "ecom" ? "selected" : ""}>متجر إلكتروني (E-Commerce)</option>
                <option value="corp" ${p.mockup === "corp" ? "selected" : ""}>شركات (Corporate)</option>
                <option value="dash" ${p.mockup === "dash" ? "selected" : ""}>لوحة تحكم (Dashboard)</option>
                <option value="generic" ${!p.mockup || p.mockup === "generic" ? "selected" : ""}>عام (Icon Showcase)</option>
            </select>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:2;"><label>الوسوم / Tags (مفصولة بفاصلة ,)</label><input id="edProjTags" class="form-control" value="${esc((p.tags || []).join(", "))}"></div>
            <div class="form-group" style="flex:1;"><label>رقم الإصدار (اختياري)</label><input id="edProjVer" class="form-control" value="${esc(p.version)}" placeholder="v1.0"></div>
        </div>
        <div style="display:flex; gap:10px; margin-top:10px;">
            <button class="btn-primary" style="flex:2;" onclick="window.saveProjectFromEditor('${esc(id || "")}', ${p.isOrig})"><i class="fa-solid fa-floppy-disk"></i> حفظ المشروع</button>
            <button class="btn-outline" style="flex:1;" onclick="window.closeCmsEditor()">إلغاء</button>
        </div>`
    );
};


window.clearProjectUrl = function () {
    const el = document.getElementById("edProjUrl");
    if (el) el.value = "";
    window.showToast("تم مسح الرابط — اضغط حفظ المشروع لتطبيق التغيير", "info");
};

window.updateProjectImagePreview = function (val) {
    const wrap = document.getElementById("edProjImgPreviewWrap");
    const img = document.getElementById("edProjImgPreview");
    const clean = (val || "").trim();
    if (!wrap || !img) return;
    if (clean) {
        img.src = clean;
        wrap.style.display = "block";
    } else {
        img.src = "";
        wrap.style.display = "none";
    }
};

window.removeProjectImage = function () {
    const el = document.getElementById("edProjImg");
    if (el) el.value = "";
    window.updateProjectImagePreview("");
    window.showToast("تمت إزالة الصورة — اضغط حفظ المشروع لتطبيق التغيير", "info");
};

window.handleProjectImageUpload = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const maxW = 900;
            const scale = img.width > maxW ? maxW / img.width : 1;
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL("image/webp", 0.78);
            if (dataUrl.length > 350000) {
                const fallbackUrl = canvas.toDataURL("image/jpeg", 0.65);
                document.getElementById("edProjImg").value = fallbackUrl;
                window.updateProjectImagePreview(fallbackUrl);
            } else {
                document.getElementById("edProjImg").value = dataUrl;
                window.updateProjectImagePreview(dataUrl);
            }
            window.showToast("تم تجهيز الصورة وضغطها — اضغط حفظ المشروع", "success");
        };
        img.onerror = () => window.showToast("تعذر قراءة ملف الصورة", "error");
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

window.saveProjectFromEditor = async function (id, isOrig) {
    const arTitle = document.getElementById("edProjArTitle").value.trim();
    if (!arTitle) return window.showToast("اكتب عنوان المشروع بالعربي", "error");

    const data = {
        visible: document.getElementById("edProjVis").checked,
        featured: document.getElementById("edProjFeat").checked,
        arTitle,
        enTitle: document.getElementById("edProjEnTitle").value.trim() || arTitle,
        arSub: document.getElementById("edProjArSub").value.trim(),
        enSub: document.getElementById("edProjEnSub").value.trim(),
        arDesc: document.getElementById("edProjArDesc").value.trim(),
        enDesc: document.getElementById("edProjEnDesc").value.trim(),
        category: document.getElementById("edProjCat").value,
        icon: document.getElementById("edProjIcon").value.trim() || "fa-solid fa-globe",
        url: document.getElementById("edProjUrl").value.trim(),
        imageUrl: document.getElementById("edProjImg").value.trim(),
        mockup: document.getElementById("edProjMockup")?.value || "generic",
        tags: document.getElementById("edProjTags").value.split(",").map((t) => t.trim()).filter(Boolean),
        version: document.getElementById("edProjVer").value.trim()
    };

    if (id && isOrig) {
        if (!window.siteData.origProjects) window.siteData.origProjects = {};
        window.siteData.origProjects[id] = data;
        logAction(`تعديل مشروع أساسي: ${arTitle}`);
    } else if (id) {
        const idx = (window.siteData.customCards || []).findIndex((c) => String(c.id) === String(id));
        if (idx > -1) {
            window.siteData.customCards[idx] = { ...window.siteData.customCards[idx], ...data, title: arTitle, desc: data.arDesc || data.arSub };
        }
        logAction(`تعديل مشروع: ${arTitle}`);
    } else {
        if (!window.siteData.customCards) window.siteData.customCards = [];
        window.siteData.customCards.push({ id: Date.now(), ...data, title: arTitle, desc: data.arDesc || data.arSub });
        logAction(`إضافة مشروع جديد: ${arTitle}`);
    }

    window.closeCmsEditor();
    await saveSiteData("تم حفظ المشروع بنجاح!");
};

window.deleteProject = async function (id) {
    const proj = window.getAllMergedProjects().find((p) => String(p.id) === String(id));
    const ok = await window.showConfirm("حذف المشروع", "هل أنت متأكد من حذف هذا المشروع؟");
    if (!ok) return;
    if (proj && proj.isOrig) {
        if (!window.siteData.origProjects) window.siteData.origProjects = {};
        window.siteData.origProjects[id] = { ...(window.siteData.origProjects[id] || {}), deleted: true, visible: false };
        logAction(`حذف مشروع أساسي: ${proj.arTitle}`);
    } else {
        window.siteData.customCards = (window.siteData.customCards || []).filter((c) => String(c.id) !== String(id));
        logAction("حذف مشروع مُضاف");
    }
    await saveSiteData("تم حذف المشروع");
};

/* --- 4. Packages Manager (Original + Custom) --- */
function renderCmsPackages() {
    const list = document.getElementById("cmsPackagesList");
    if (!list) return;
    const pkgs = getAllMergedPackages().filter((p) => !(p.isOrig && window.siteData.origPackages?.[p.id]?.deleted));
    list.innerHTML = pkgs
        .map(
            (p) => `
        <div class="cms-item-card ${p.visible === false ? "hidden-item" : ""}">
            <div class="cms-item-main">
                <div class="cms-thumb"><i class="fa-solid fa-box-open"></i></div>
                <div class="cms-item-meta">
                    <h4>
                        ${esc(p.ar.title)}
                        <span class="pill-tag ${p.isOrig ? "orig" : "custom"}">${p.isOrig ? "أساسية" : "مُضافة"}</span>
                        ${p.highlight ? `<span class="pill-tag warn">الأكثر طلباً</span>` : ""}
                        ${p.available === false ? `<span class="pill-tag danger">غير متاحة</span>` : `<span class="pill-tag ok">نشطة</span>`}
                    </h4>
                    <p>${esc(p.ar.sub)} ${p.price ? `· ${esc(p.price)}` : ""}</p>
                </div>
            </div>
            <div class="cms-item-actions">
                <button class="icon-action-btn" title="تبديل الإتاحة" onclick="window.togglePackageFlag('${esc(p.id)}','available')"><i class="fa-solid fa-power-off"></i></button>
                <button class="icon-action-btn" title="تعديل" onclick="window.openPackageEditor('${esc(p.id)}')"><i class="fa-solid fa-pen"></i></button>
                <button class="icon-action-btn danger" title="حذف" onclick="window.deletePackage('${esc(p.id)}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`
        )
        .join("");
}

window.togglePackageFlag = async function (id, flag) {
    const p = getAllMergedPackages().find((x) => String(x.id) === String(id));
    if (!p) return;
    if (p.isOrig) {
        if (!window.siteData.origPackages) window.siteData.origPackages = {};
        const prev = window.siteData.origPackages[id] || {};
        window.siteData.origPackages[id] = { ...prev, [flag]: p[flag] === false };
    } else {
        const idx = window.siteData.customPackages.findIndex((x) => String(x.id) === String(id));
        if (idx > -1) window.siteData.customPackages[idx][flag] = p[flag] === false;
    }
    logAction(`تغيير إتاحة الباقة: ${p.ar.title}`);
    await saveSiteData("تم تحديث الباقة");
};

window.openPackageEditor = function (id = null) {
    const existing = id ? getAllMergedPackages().find((p) => String(p.id) === String(id)) : null;
    const p = existing || {
        id: "", isOrig: false, visible: true, available: true, highlight: true, price: "",
        ar: { title: "", sub: "", desc: "", features: [] },
        en: { title: "", sub: "", desc: "", features: [] }
    };
    openCmsEditor(
        existing ? `تعديل الباقة: ${p.ar.title}` : "إضافة باقة جديدة",
        `
        <div class="switch-row">
            <div class="switch-info"><strong>ظاهرة للعملاء</strong></div>
            <label class="toggle-switch"><input type="checkbox" id="edPkgVis" ${p.visible !== false ? "checked" : ""}><span class="toggle-slider"></span></label>
        </div>
        <div class="switch-row">
            <div class="switch-info"><strong>متاحة للطلب حالياً (نشطة)</strong></div>
            <label class="toggle-switch"><input type="checkbox" id="edPkgAvail" ${p.available !== false ? "checked" : ""}><span class="toggle-slider"></span></label>
        </div>
        <div class="switch-row">
            <div class="switch-info"><strong>باقة مميزة (Highlight)</strong></div>
            <label class="toggle-switch"><input type="checkbox" id="edPkgHigh" ${p.highlight ? "checked" : ""}><span class="toggle-slider"></span></label>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>اسم الباقة (عربي)</label><input id="edPkgArTitle" class="form-control" value="${esc(p.ar.title)}"></div>
            <div class="form-group" style="flex:1;"><label>اسم الباقة (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edPkgArTitle','edPkgEnTitle')">ترجمة</button></label><input id="edPkgEnTitle" class="form-control" value="${esc(p.en.title)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>النبذة السريعة (عربي)</label><input id="edPkgArSub" class="form-control" value="${esc(p.ar.sub)}"></div>
            <div class="form-group" style="flex:1;"><label>النبذة (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edPkgArSub','edPkgEnSub')">ترجمة</button></label><input id="edPkgEnSub" class="form-control" value="${esc(p.en.sub)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>وصف المودال (عربي)</label><textarea id="edPkgArDesc" class="form-control" style="height:75px;">${esc(p.ar.desc)}</textarea></div>
            <div class="form-group" style="flex:1;"><label>وصف المودال (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edPkgArDesc','edPkgEnDesc')">ترجمة</button></label><textarea id="edPkgEnDesc" class="form-control" style="height:75px;">${esc(p.en.desc)}</textarea></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>المميزات عربي (سطر لكل ميزة أو مفصولة بـ ,)</label><textarea id="edPkgArFeat" class="form-control" style="height:80px;">${esc((p.ar.features || []).join(", "))}</textarea></div>
            <div class="form-group" style="flex:1;"><label>المميزات EN <button type="button" class="translate-btn" onclick="window.autoTrans('edPkgArFeat','edPkgEnFeat')">ترجمة</button></label><textarea id="edPkgEnFeat" class="form-control" style="height:80px;">${esc((p.en.features || []).join(", "))}</textarea></div>
        </div>
        <div class="form-group"><label>السعر أو الملاحظة (اختياري)</label><input id="edPkgPrice" class="form-control" value="${esc(p.price)}" placeholder="مثال: يبدأ من 3000 ج.م"></div>
        <div style="display:flex; gap:10px; margin-top:10px;">
            <button class="btn-primary" style="flex:2;" onclick="window.savePackageFromEditor('${esc(id || "")}', ${p.isOrig})"><i class="fa-solid fa-floppy-disk"></i> حفظ الباقة</button>
            <button class="btn-outline" style="flex:1;" onclick="window.closeCmsEditor()">إلغاء</button>
        </div>`
    );
};

window.savePackageFromEditor = async function (id, isOrig) {
    const arTitle = document.getElementById("edPkgArTitle").value.trim();
    if (!arTitle) return window.showToast("اكتب اسم الباقة بالعربي", "error");
    const parseList = (v) => v.split(/[\n,،]+/).map((s) => s.trim()).filter(Boolean);

    const arFeat = parseList(document.getElementById("edPkgArFeat").value);
    const enFeatRaw = parseList(document.getElementById("edPkgEnFeat").value);
    const enFeat = enFeatRaw.length ? enFeatRaw : arFeat;

    const payload = {
        visible: document.getElementById("edPkgVis").checked,
        available: document.getElementById("edPkgAvail").checked,
        highlight: document.getElementById("edPkgHigh").checked,
        price: document.getElementById("edPkgPrice").value.trim(),
        arTitle,
        enTitle: document.getElementById("edPkgEnTitle").value.trim() || arTitle,
        arSub: document.getElementById("edPkgArSub").value.trim(),
        enSub: document.getElementById("edPkgEnSub").value.trim(),
        arDesc: document.getElementById("edPkgArDesc").value.trim(),
        enDesc: document.getElementById("edPkgEnDesc").value.trim(),
        arFeatures: arFeat,
        enFeatures: enFeat
    };

    if (id && isOrig) {
        if (!window.siteData.origPackages) window.siteData.origPackages = {};
        window.siteData.origPackages[id] = payload;
        logAction(`تعديل باقة أساسية: ${arTitle}`);
    } else if (id) {
        const idx = window.siteData.customPackages.findIndex((x) => String(x.id) === String(id));
        if (idx > -1) {
            window.siteData.customPackages[idx] = {
                ...window.siteData.customPackages[idx],
                visible: payload.visible, available: payload.available, highlight: payload.highlight, price: payload.price,
                ar: { title: payload.arTitle, sub: payload.arSub, desc: payload.arDesc, features: payload.arFeatures },
                en: { title: payload.enTitle, sub: payload.enSub, desc: payload.enDesc, features: payload.enFeatures }
            };
        }
        logAction(`تعديل باقة: ${arTitle}`);
    } else {
        if (!window.siteData.customPackages) window.siteData.customPackages = [];
        window.siteData.customPackages.push({
            id: Date.now(), visible: payload.visible, available: payload.available, highlight: payload.highlight, price: payload.price,
            ar: { title: payload.arTitle, sub: payload.arSub, desc: payload.arDesc, features: payload.arFeatures },
            en: { title: payload.enTitle, sub: payload.enSub, desc: payload.enDesc, features: payload.enFeatures }
        });
        logAction(`إضافة باقة جديدة: ${arTitle}`);
    }

    window.closeCmsEditor();
    await saveSiteData("تم حفظ الباقة بنجاح!");
};

window.deletePackage = async function (id) {
    const pkg = getAllMergedPackages().find((x) => String(x.id) === String(id));
    const ok = await window.showConfirm("حذف الباقة", "هل أنت متأكد من حذف هذه الباقة؟");
    if (!ok) return;
    if (pkg && pkg.isOrig) {
        if (!window.siteData.origPackages) window.siteData.origPackages = {};
        window.siteData.origPackages[id] = { ...(window.siteData.origPackages[id] || {}), deleted: true, visible: false };
        logAction(`حذف باقة أساسية: ${pkg.ar.title}`);
    } else {
        window.siteData.customPackages = (window.siteData.customPackages || []).filter((x) => String(x.id) !== String(id));
        logAction("حذف باقة مُضافة");
    }
    await saveSiteData("تم حذف الباقة");
};

/* --- 5. Features Manager --- */
function renderCmsFeatures() {
    const list = document.getElementById("cmsFeaturesList");
    if (!list) return;
    list.innerHTML = getAllMergedFeatures().filter((f) => !(f.isOrig && window.siteData.origFeatures?.[f.id]?.deleted))
        .map(
            (f) => `
        <div class="cms-item-card ${f.visible === false ? "hidden-item" : ""}">
            <div class="cms-item-main">
                <div class="cms-thumb"><i class="${esc(f.icon)}"></i></div>
                <div class="cms-item-meta">
                    <h4>${esc(f.ar.title)} <span class="pill-tag ${f.isOrig ? "orig" : "custom"}">${f.isOrig ? "أساسية" : "مُضافة"}</span></h4>
                    <p>${esc(f.ar.desc)}</p>
                </div>
            </div>
            <div class="cms-item-actions">
                <button class="icon-action-btn" onclick="window.openFeatureEditor('${esc(f.id)}')"><i class="fa-solid fa-pen"></i></button>
                <button class="icon-action-btn danger" onclick="window.deleteFeature('${esc(f.id)}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`
        )
        .join("");
}

window.openFeatureEditor = function (id = null) {
    const existing = id ? getAllMergedFeatures().find((f) => String(f.id) === String(id)) : null;
    const f = existing || { id: "", isOrig: false, visible: true, icon: "fa-solid fa-star", ar: { title: "", desc: "" }, en: { title: "", desc: "" } };
    openCmsEditor(
        existing ? `تعديل الميزة: ${f.ar.title}` : "إضافة ميزة جديدة",
        `
        <div class="switch-row"><div class="switch-info"><strong>ظاهرة للعملاء</strong></div><label class="toggle-switch"><input type="checkbox" id="edFeatVis" ${f.visible !== false ? "checked" : ""}><span class="toggle-slider"></span></label></div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>العنوان (عربي)</label><input id="edFeatArT" class="form-control" value="${esc(f.ar.title)}"></div>
            <div class="form-group" style="flex:1;"><label>العنوان (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edFeatArT','edFeatEnT')">ترجمة</button></label><input id="edFeatEnT" class="form-control" value="${esc(f.en.title)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>الوصف (عربي)</label><textarea id="edFeatArD" class="form-control" style="height:80px;">${esc(f.ar.desc)}</textarea></div>
            <div class="form-group" style="flex:1;"><label>الوصف (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edFeatArD','edFeatEnD')">ترجمة</button></label><textarea id="edFeatEnD" class="form-control" style="height:80px;">${esc(f.en.desc)}</textarea></div>
        </div>
        <div class="form-group"><label>الأيقونة <button type="button" class="translate-btn" onclick="window.openIconPicker('edFeatIcon')">اختيار مرئي</button></label><input id="edFeatIcon" class="form-control" value="${esc(f.icon)}"></div>
        <button class="btn-primary btn-block" onclick="window.saveFeatureFromEditor('${esc(id || "")}', ${f.isOrig})">حفظ الميزة</button>`
    );
};

window.saveFeatureFromEditor = async function (id, isOrig) {
    const arTitle = document.getElementById("edFeatArT").value.trim();
    if (!arTitle) return window.showToast("اكتب عنوان الميزة", "error");
    const visible = document.getElementById("edFeatVis").checked;
    const enTitle = document.getElementById("edFeatEnT").value.trim() || arTitle;
    const arDesc = document.getElementById("edFeatArD").value.trim();
    const enDesc = document.getElementById("edFeatEnD").value.trim() || arDesc;
    const icon = document.getElementById("edFeatIcon").value.trim() || "fa-solid fa-star";

    if (id && isOrig) {
        if (!window.siteData.origFeatures) window.siteData.origFeatures = {};
        window.siteData.origFeatures[id] = { visible, arTitle, enTitle, arDesc, enDesc, icon };
    } else if (id) {
        const idx = window.siteData.customFeatures.findIndex((x) => String(x.id) === String(id));
        if (idx > -1) window.siteData.customFeatures[idx] = { ...window.siteData.customFeatures[idx], visible, icon, ar: { title: arTitle, desc: arDesc }, en: { title: enTitle, desc: enDesc } };
    } else {
        if (!window.siteData.customFeatures) window.siteData.customFeatures = [];
        window.siteData.customFeatures.push({ id: Date.now(), visible, icon, ar: { title: arTitle, desc: arDesc }, en: { title: enTitle, desc: enDesc } });
    }
    logAction(`حفظ ميزة: ${arTitle}`);
    window.closeCmsEditor();
    await saveSiteData("تم حفظ الميزة");
};

window.deleteFeature = async function (id) {
    const feat = getAllMergedFeatures().find((x) => String(x.id) === String(id));
    const ok = await window.showConfirm("حذف الميزة", "هل تريد حذف هذه الميزة؟");
    if (!ok) return;
    if (feat && feat.isOrig) {
        if (!window.siteData.origFeatures) window.siteData.origFeatures = {};
        window.siteData.origFeatures[id] = { ...(window.siteData.origFeatures[id] || {}), deleted: true, visible: false };
    } else {
        window.siteData.customFeatures = (window.siteData.customFeatures || []).filter((x) => String(x.id) !== String(id));
    }
    await saveSiteData("تم حذف الميزة");
};

/* --- 6. Services Manager --- */
function renderCmsServices() {
    const list = document.getElementById("cmsServicesList");
    if (!list) return;
    list.innerHTML = getAllMergedServices().filter((s) => !(s.isOrig && window.siteData.origServices?.[s.id]?.deleted))
        .map(
            (s) => `
        <div class="cms-item-card ${s.visible === false ? "hidden-item" : ""}">
            <div class="cms-item-main">
                <div class="cms-thumb" style="font-family:var(--font-en); font-weight:800;">${esc(s.num)}</div>
                <div class="cms-item-meta">
                    <h4>${esc(s.ar.title)} <span class="pill-tag ${s.isOrig ? "orig" : "custom"}">${s.isOrig ? "أساسية" : "مُضافة"}</span></h4>
                    <p>${esc(s.ar.desc)}</p>
                </div>
            </div>
            <div class="cms-item-actions">
                <button class="icon-action-btn" onclick="window.openServiceEditor('${esc(s.id)}')"><i class="fa-solid fa-pen"></i></button>
                <button class="icon-action-btn danger" onclick="window.deleteService('${esc(s.id)}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`
        )
        .join("");
}

window.openServiceEditor = function (id = null) {
    const existing = id ? getAllMergedServices().find((s) => String(s.id) === String(id)) : null;
    const s = existing || { id: "", isOrig: false, visible: true, num: "05", ar: { title: "", desc: "" }, en: { title: "", desc: "" } };
    openCmsEditor(
        existing ? `تعديل الخدمة: ${s.ar.title}` : "إضافة خدمة جديدة",
        `
        <div class="switch-row"><div class="switch-info"><strong>ظاهرة للعملاء</strong></div><label class="toggle-switch"><input type="checkbox" id="edSrvVis" ${s.visible !== false ? "checked" : ""}><span class="toggle-slider"></span></label></div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>العنوان (عربي)</label><input id="edSrvArT" class="form-control" value="${esc(s.ar.title)}"></div>
            <div class="form-group" style="flex:1;"><label>العنوان (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edSrvArT','edSrvEnT')">ترجمة</button></label><input id="edSrvEnT" class="form-control" value="${esc(s.en.title)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>الوصف (عربي)</label><textarea id="edSrvArD" class="form-control" style="height:80px;">${esc(s.ar.desc)}</textarea></div>
            <div class="form-group" style="flex:1;"><label>الوصف (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edSrvArD','edSrvEnD')">ترجمة</button></label><textarea id="edSrvEnD" class="form-control" style="height:80px;">${esc(s.en.desc)}</textarea></div>
        </div>
        <div class="form-group"><label>رقم الخدمة (مثال: 05)</label><input id="edSrvNum" class="form-control" value="${esc(s.num)}"></div>
        <button class="btn-primary btn-block" onclick="window.saveServiceFromEditor('${esc(id || "")}', ${s.isOrig})">حفظ الخدمة</button>`
    );
};

window.saveServiceFromEditor = async function (id, isOrig) {
    const arTitle = document.getElementById("edSrvArT").value.trim();
    if (!arTitle) return window.showToast("اكتب عنوان الخدمة", "error");
    const visible = document.getElementById("edSrvVis").checked;
    const enTitle = document.getElementById("edSrvEnT").value.trim() || arTitle;
    const arDesc = document.getElementById("edSrvArD").value.trim();
    const enDesc = document.getElementById("edSrvEnD").value.trim() || arDesc;
    const num = document.getElementById("edSrvNum").value.trim() || "05";

    if (id && isOrig) {
        if (!window.siteData.origServices) window.siteData.origServices = {};
        window.siteData.origServices[id] = { visible, arTitle, enTitle, arDesc, enDesc, num };
    } else if (id) {
        const idx = window.siteData.customServices.findIndex((x) => String(x.id) === String(id));
        if (idx > -1) window.siteData.customServices[idx] = { ...window.siteData.customServices[idx], visible, num, ar: { title: arTitle, desc: arDesc }, en: { title: enTitle, desc: enDesc } };
    } else {
        if (!window.siteData.customServices) window.siteData.customServices = [];
        window.siteData.customServices.push({ id: Date.now(), visible, num, ar: { title: arTitle, desc: arDesc }, en: { title: enTitle, desc: enDesc } });
    }
    logAction(`حفظ خدمة: ${arTitle}`);
    window.closeCmsEditor();
    await saveSiteData("تم حفظ الخدمة");
};

window.deleteService = async function (id) {
    const srv = getAllMergedServices().find((x) => String(x.id) === String(id));
    const ok = await window.showConfirm("حذف الخدمة", "هل تريد حذف هذه الخدمة؟");
    if (!ok) return;
    if (srv && srv.isOrig) {
        if (!window.siteData.origServices) window.siteData.origServices = {};
        window.siteData.origServices[id] = { ...(window.siteData.origServices[id] || {}), deleted: true, visible: false };
    } else {
        window.siteData.customServices = (window.siteData.customServices || []).filter((x) => String(x.id) !== String(id));
    }
    await saveSiteData("تم حذف الخدمة");
};

/* --- 7. Ticker Manager --- */
function renderCmsTicker() {
    const list = document.getElementById("tickerManageList");
    if (!list) return;
    const items = window.siteData.tickerItemsArray || [];
    list.innerHTML = items
        .map(
            (t) => `
        <div class="cms-item-card ${t.visible === false ? "hidden-item" : ""}">
            <div class="cms-item-meta"><h4>${esc(t.ar)}</h4><p>${esc(t.en)}</p></div>
            <div class="cms-item-actions">
                <button class="icon-action-btn" onclick="window.toggleTickerItem('${esc(t.id)}')" title="إظهار/إخفاء"><i class="fa-solid ${t.visible === false ? "fa-eye-slash" : "fa-eye"}"></i></button>
                <button class="icon-action-btn danger" onclick="window.deleteTickerItem('${esc(t.id)}')" title="حذف"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`
        )
        .join("");
}

window.addTickerItem = async function () {
    const ar = document.getElementById("newTickerAr").value.trim();
    const en = document.getElementById("newTickerEn").value.trim() || ar;
    if (!ar) return window.showToast("اكتب العبارة بالعربي أولاً", "error");
    if (!window.siteData.tickerItemsArray) window.siteData.tickerItemsArray = [];
    window.siteData.tickerItemsArray.push({ id: Date.now(), ar, en, visible: true });
    document.getElementById("newTickerAr").value = "";
    document.getElementById("newTickerEn").value = "";
    logAction(`إضافة عبارة شريط: ${ar}`);
    await saveSiteData("تمت الإضافة للشريط");
};

window.toggleTickerItem = async function (id) {
    const item = (window.siteData.tickerItemsArray || []).find((t) => String(t.id) === String(id));
    if (item) {
        item.visible = item.visible === false;
        await saveSiteData("تم تحديث الشريط");
    }
};

window.deleteTickerItem = async function (id) {
    const ok = await window.showConfirm("حذف العبارة", "هل تريد حذف العبارة من الشريط المتحرك؟");
    if (!ok) return;
    window.siteData.tickerItemsArray = (window.siteData.tickerItemsArray || []).filter((t) => String(t.id) !== String(id));
    await saveSiteData("تم الحذف");
};

/* --- 8. Testimonials & FAQ Manager --- */
function renderCmsTestimonialsAndFaqs() {
    const tBox = document.getElementById("cmsTestimonialsList");
    if (tBox) {
        tBox.innerHTML = (window.siteData.testimonials || DEFAULT_TESTIMONIALS)
            .map(
                (t) => `
            <div class="cms-item-card">
                <div class="cms-item-meta"><h4>${esc(t.arName)} <span class="pill-tag">${esc(t.arRole)}</span></h4><p>${esc(t.arText)}</p></div>
                <div class="cms-item-actions">
                    <button class="icon-action-btn" onclick="window.openTestimonialEditor('${esc(t.id)}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-action-btn danger" onclick="window.deleteTestimonial('${esc(t.id)}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`
            )
            .join("");
    }

    const qBox = document.getElementById("cmsFaqsList");
    if (qBox) {
        qBox.innerHTML = (window.siteData.faqs || DEFAULT_FAQS)
            .map(
                (q) => `
            <div class="cms-item-card">
                <div class="cms-item-meta"><h4>${esc(q.arQ)}</h4><p>${esc(q.arA)}</p></div>
                <div class="cms-item-actions">
                    <button class="icon-action-btn" onclick="window.openFaqEditor('${esc(q.id)}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-action-btn danger" onclick="window.deleteFaq('${esc(q.id)}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`
            )
            .join("");
    }
}

window.openTestimonialEditor = function (id = null) {
    const list = window.siteData.testimonials || [];
    const t = (id && list.find((x) => String(x.id) === String(id))) || { arName: "", enName: "", arRole: "", enRole: "", arText: "", enText: "", rating: 5, visible: true };
    openCmsEditor(
        id ? "تعديل رأي العميل" : "إضافة رأي عميل جديد",
        `
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>الاسم (عربي)</label><input id="edTArN" class="form-control" value="${esc(t.arName)}"></div>
            <div class="form-group" style="flex:1;"><label>الاسم (EN)</label><input id="edTEnN" class="form-control" value="${esc(t.enName)}"></div>
        </div>
        <div class="form-row">
            <div class="form-group" style="flex:1;"><label>نوع المشروع (عربي)</label><input id="edTArR" class="form-control" value="${esc(t.arRole)}"></div>
            <div class="form-group" style="flex:1;"><label>التقييم (1-5)</label><input id="edTRate" type="number" min="1" max="5" class="form-control" value="${t.rating || 5}"></div>
        </div>
        <div class="form-group"><label>الرأي (عربي)</label><textarea id="edTArTxt" class="form-control">${esc(t.arText)}</textarea></div>
        <div class="form-group"><label>الرأي (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edTArTxt','edTEnTxt')">ترجمة</button></label><textarea id="edTEnTxt" class="form-control">${esc(t.enText)}</textarea></div>
        <button class="btn-primary btn-block" onclick="window.saveTestimonial('${esc(id || "")}')">حفظ الرأي</button>`
    );
};

window.saveTestimonial = async function (id) {
    const arName = document.getElementById("edTArN").value.trim();
    const arText = document.getElementById("edTArTxt").value.trim();
    if (!arName || !arText) return window.showToast("أدخل الاسم ونص الرأي", "error");
    const obj = {
        id: id || "t" + Date.now(), visible: true,
        arName, enName: document.getElementById("edTEnN").value.trim() || arName,
        arRole: document.getElementById("edTArR").value.trim(), enRole: document.getElementById("edTArR").value.trim(),
        arText, enText: document.getElementById("edTEnTxt").value.trim() || arText,
        rating: Math.min(5, Math.max(1, parseInt(document.getElementById("edTRate").value) || 5))
    };
    if (!window.siteData.testimonials) window.siteData.testimonials = JSON.parse(JSON.stringify(DEFAULT_TESTIMONIALS));
    if (id) {
        const i = window.siteData.testimonials.findIndex((x) => String(x.id) === String(id));
        if (i > -1) window.siteData.testimonials[i] = obj;
    } else window.siteData.testimonials.push(obj);
    window.closeCmsEditor();
    await saveSiteData("تم حفظ رأي العميل");
};

window.deleteTestimonial = async function (id) {
    const ok = await window.showConfirm("حذف الرأي", "هل تريد حذف هذا الرأي؟");
    if (!ok) return;
    window.siteData.testimonials = (window.siteData.testimonials || []).filter((x) => String(x.id) !== String(id));
    await saveSiteData("تم الحذف");
};

window.openFaqEditor = function (id = null) {
    const list = window.siteData.faqs || [];
    const q = (id && list.find((x) => String(x.id) === String(id))) || { arQ: "", enQ: "", arA: "", enA: "" };
    openCmsEditor(
        id ? "تعديل السؤال" : "إضافة سؤال جديد",
        `
        <div class="form-group"><label>السؤال (عربي)</label><input id="edQAr" class="form-control" value="${esc(q.arQ)}"></div>
        <div class="form-group"><label>السؤال (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edQAr','edQEn')">ترجمة</button></label><input id="edQEn" class="form-control" value="${esc(q.enQ)}"></div>
        <div class="form-group"><label>الإجابة (عربي)</label><textarea id="edAAr" class="form-control">${esc(q.arA)}</textarea></div>
        <div class="form-group"><label>الإجابة (EN) <button type="button" class="translate-btn" onclick="window.autoTrans('edAAr','edAEn')">ترجمة</button></label><textarea id="edAEn" class="form-control">${esc(q.enA)}</textarea></div>
        <button class="btn-primary btn-block" onclick="window.saveFaq('${esc(id || "")}')">حفظ السؤال</button>`
    );
};

window.saveFaq = async function (id) {
    const arQ = document.getElementById("edQAr").value.trim();
    const arA = document.getElementById("edAAr").value.trim();
    if (!arQ || !arA) return window.showToast("أدخل السؤال والإجابة", "error");
    const obj = {
        id: id || "q" + Date.now(), visible: true,
        arQ, enQ: document.getElementById("edQEn").value.trim() || arQ,
        arA, enA: document.getElementById("edAEn").value.trim() || arA
    };
    if (!window.siteData.faqs) window.siteData.faqs = JSON.parse(JSON.stringify(DEFAULT_FAQS));
    if (id) {
        const i = window.siteData.faqs.findIndex((x) => String(x.id) === String(id));
        if (i > -1) window.siteData.faqs[i] = obj;
    } else window.siteData.faqs.push(obj);
    window.closeCmsEditor();
    await saveSiteData("تم حفظ السؤال");
};

window.deleteFaq = async function (id) {
    const ok = await window.showConfirm("حذف السؤال", "هل تريد حذف هذا السؤال؟");
    if (!ok) return;
    window.siteData.faqs = (window.siteData.faqs || []).filter((x) => String(x.id) !== String(id));
    await saveSiteData("تم الحذف");
};

/* --- 9. Texts, Stats, Team & Social --- */
window.loadEditText = function () {
    const key = document.getElementById("textKeySelect").value;
    if (!key) return;
    const ov = window.siteData.siteTexts?.[key];
    document.getElementById("textArVal").value = ov?.ar || window.translations?.ar?.[key] || "";
    document.getElementById("textEnVal").value = ov?.en || window.translations?.en?.[key] || "";
};

window.saveEditText = async function () {
    const key = document.getElementById("textKeySelect").value;
    if (!key) return window.showToast("اختر النص أولاً", "error");
    if (!window.siteData.siteTexts) window.siteData.siteTexts = {};
    window.siteData.siteTexts[key] = {
        ar: document.getElementById("textArVal").value.trim(),
        en: document.getElementById("textEnVal").value.trim()
    };
    logAction(`تعديل نص: ${key}`);
    window.reRenderTexts && window.reRenderTexts();
    await saveSiteData("تم تحديث النص الأساسي!");
};

window.saveHeroStats = async function () {
    window.siteData.heroStats = {
        s1: document.getElementById("statInput1").value.trim() || "15+",
        s2: document.getElementById("statInput2").value.trim() || "24h",
        s3: document.getElementById("statInput3").value.trim() || "100%"
    };
    logAction("تحديث إحصائيات الهيرو");
    await saveSiteData("تم تحديث الأرقام");
};

function renderCmsTeamAndConfig() {
    const s = window.siteData.heroStats || {};
    const setV = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ""; };
    setV("statInput1", s.s1 || "15+");
    setV("statInput2", s.s2 || "24h");
    setV("statInput3", s.s3 || "100%");
    setV("cfgMainWhatsapp", window.siteData.siteConfig?.mainWhatsapp || "201022792130");

    const soc = window.siteData.socialLinks || DEFAULT_SOCIAL;
    setV("socFb", soc.fb);
    setV("socIg", soc.ig);
    setV("socWa", soc.wa);

    const teamList = document.getElementById("cmsTeamList");
    if (teamList) {
        teamList.innerHTML = (window.siteData.teamMembers || DEFAULT_TEAM)
            .map(
                (m) => `
            <div class="cms-item-card">
                <div class="cms-item-meta"><h4>${esc(m.arName)}</h4><p>WhatsApp: ${esc(m.wa)}</p></div>
                <div class="cms-item-actions">
                    <button class="icon-action-btn" onclick="window.openTeamMemberEditor('${esc(m.id)}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-action-btn danger" onclick="window.deleteTeamMember('${esc(m.id)}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`
            )
            .join("");
    }

    // Theme Swatches
    const preset = window.siteData.themePreset || "violet";
    document.querySelectorAll("#themeSwatches .swatch-card").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-preset") === preset);
    });

    // Visibility toggles
    const vis = window.siteData.sectionVisibility || {};
    ["ticker", "process", "testimonials", "faq", "floatwa", "aurora", "spotlight"].forEach((k) => {
        const el = document.getElementById(`vis-${k}`);
        if (el) el.checked = vis[k] !== false;
    });
}

window.openTeamMemberEditor = function (id = null) {
    const list = window.siteData.teamMembers || DEFAULT_TEAM;
    const m = (id && list.find((x) => String(x.id) === String(id))) || { arName: "", enName: "", wa: "" };
    openCmsEditor(
        id ? "تعديل عضو الفريق" : "إضافة عضو فريق",
        `
        <div class="form-group"><label>الاسم (عربي)</label><input id="edTmAr" class="form-control" value="${esc(m.arName)}" placeholder="Dev: اسم العضو"></div>
        <div class="form-group"><label>الاسم (EN)</label><input id="edTmEn" class="form-control" value="${esc(m.enName)}"></div>
        <div class="form-group"><label>رقم الواتساب (بدون + مثال: 2010...)</label><input id="edTmWa" class="form-control" value="${esc(m.wa)}"></div>
        <button class="btn-primary btn-block" onclick="window.saveTeamMember('${esc(id || "")}')">حفظ</button>`
    );
};

window.saveTeamMember = async function (id) {
    const arName = document.getElementById("edTmAr").value.trim();
    const wa = document.getElementById("edTmWa").value.trim();
    if (!arName || !wa) return window.showToast("أدخل الاسم ورقم الواتساب", "error");
    const obj = { id: id || "tm" + Date.now(), arName, enName: document.getElementById("edTmEn").value.trim() || arName, wa };
    if (!window.siteData.teamMembers) window.siteData.teamMembers = JSON.parse(JSON.stringify(DEFAULT_TEAM));
    if (id) {
        const i = window.siteData.teamMembers.findIndex((x) => String(x.id) === String(id));
        if (i > -1) window.siteData.teamMembers[i] = obj;
    } else window.siteData.teamMembers.push(obj);
    window.closeCmsEditor();
    await saveSiteData("تم حفظ عضو الفريق");
};

window.deleteTeamMember = async function (id) {
    const ok = await window.showConfirm("حذف العضو", "هل تريد حذف عضو الفريق من الفوتر؟");
    if (!ok) return;
    window.siteData.teamMembers = (window.siteData.teamMembers || []).filter((x) => String(x.id) !== String(id));
    await saveSiteData("تم الحذف");
};

window.saveSocialLinks = async function () {
    window.siteData.socialLinks = {
        fb: document.getElementById("socFb").value.trim(),
        ig: document.getElementById("socIg").value.trim(),
        wa: document.getElementById("socWa").value.trim()
    };
    window.siteData.siteConfig.mainWhatsapp = document.getElementById("cfgMainWhatsapp").value.trim() || "201022792130";
    logAction("تحديث روابط السوشيال ميديا والواتساب");
    await saveSiteData("تم حفظ الروابط");
};

/* --- 10. Appearance & Theme Presets --- */
window.selectThemePreset = async function (preset) {
    window.siteData.themePreset = preset;
    document.body.setAttribute("data-theme", preset);
    document.querySelectorAll("#themeSwatches .swatch-card").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-preset") === preset);
    });
    logAction(`تغيير ثيم الألوان إلى: ${preset}`);
    await saveSiteData(`تم تطبيق ثيم ${preset}`);
};

window.saveAppearanceSettings = async function () {
    const vis = {};
    ["ticker", "process", "testimonials", "faq", "floatwa", "aurora", "spotlight"].forEach((k) => {
        vis[k] = !!document.getElementById(`vis-${k}`)?.checked;
    });
    window.siteData.sectionVisibility = vis;
    logAction("تحديث إعدادات المظهر وإظهار الأقسام");
    await saveSiteData("تم حفظ إعدادات المظهر!");
};

/* --- 11. System, Backup, Restore & Audit Log --- */
function renderCmsLogs() {
    const logs = window.siteData.activityLog || [];
    const html = logs.length
        ? logs
              .map(
                  (l) => `<div class="log-row"><span><strong style="color:var(--neon-lavender);">${esc(l.by)}</strong> · ${esc(l.action)}</span><span class="log-time">${esc(l.time)}</span></div>`
              )
              .join("")
        : `<p style="color:var(--text-muted); font-size:0.86rem;">لا توجد نشاطات مسجلة بعد.</p>`;

    const ov = document.getElementById("overviewLogList");
    const full = document.getElementById("fullLogList");
    if (ov) ov.innerHTML = logs.length ? logs.slice(0, 6).map((l) => `<div class="log-row"><span>${esc(l.action)}</span><span class="log-time">${esc(l.time)}</span></div>`).join("") : html;
    if (full) full.innerHTML = html;
}

window.clearActivityLog = async function () {
    window.siteData.activityLog = [];
    await saveSiteData("تم مسح سجل التعديلات");
};

function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

window.exportSiteBackup = function () {
    downloadJson(window.siteData, `fikra-backup-${new Date().toISOString().slice(0, 10)}.json`);
    window.showToast("تم تحميل النسخة الاحتياطية", "success");
};

window.importSiteBackup = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            const ok = await window.showConfirm("استعادة النسخة الاحتياطية", "سيتم استبدال محتوى الموقع الحالي ببيانات الملف. هل أنت متأكد؟");
            if (!ok) return;
            window.siteData = { ...window.siteData, ...parsed };
            logAction("استعادة نسخة احتياطية JSON");
            await saveSiteData("تم استعادة النسخة الاحتياطية بنجاح!");
        } catch {
            window.showToast("ملف JSON غير صالح", "error");
        }
    };
    reader.readAsText(file);
};

window.resetAllDefaults = async function () {
    const ok = await window.showConfirm("استعادة الإعدادات الافتراضية", "تحذير: سيتم إعادة النصوص والأقسام والألوان لوضعها الافتراضي. هل تريد المتابعة؟");
    if (!ok) return;
    window.siteData = {
        ...window.siteData,
        origProjects: {}, origFeatures: {}, origServices: {}, origPackages: {},
        siteTexts: {}, customCards: [], customFeatures: [], customServices: [], customPackages: [],
        tickerItemsArray: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS?.ticker || DEFAULT_TICKER)),
        testimonials: JSON.parse(JSON.stringify(DEFAULT_TESTIMONIALS)),
        faqs: JSON.parse(JSON.stringify(DEFAULT_FAQS)),
        teamMembers: JSON.parse(JSON.stringify(DEFAULT_TEAM)),
        socialLinks: { ...DEFAULT_SOCIAL },
        themePreset: "violet",
        heroStats: { s1: "15+", s2: "24h", s3: "100%" },
        sectionVisibility: { ticker: true, process: true, testimonials: true, faq: true, floatwa: true, aurora: true, spotlight: true }
    };
    logAction("إعادة ضبط الموقع للوضع الافتراضي");
    window.reRenderTexts && window.reRenderTexts();
    await saveSiteData("تمت استعادة الإعدادات الافتراضية");
};

/* ---------------------------------------------------------------------
   Boot
   --------------------------------------------------------------------- */
function init() {
    window.renderAllData();
    loadSiteData();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
