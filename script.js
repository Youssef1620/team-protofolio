/* =====================================================================
   FIKRA — Public UI, Animations, i18n & Interactive Brief Builder
   ===================================================================== */

const defaultTranslations = {
    ar: {
        "page-title": "FIKRA - Creative Digital Studio",
        "nav-portfolio": "النماذج",
        "nav-features": "ليه إحنا؟",
        "nav-services": "الخدمات",
        "nav-process": "طريقة الشغل",
        "nav-pricing": "الباقات",
        "nav-contact": "تواصل مع فكرة",
        "hero-avail": "متاح لمشروعين هذا الشهر · الرد خلال 24 ساعة",
        "hero-sub": "FIKRA · WEB DESIGN · FRONT END",
        "hero-title": "فكرتك تستاهل<br>واجهة <span>توقف التمرير</span>.",
        "hero-p2": "FIKRA هي الوسيط اللي يقربك لتفكير الزبون.",
        "hero-p": "ويب ديزاين، وفرونت إند. بنرسم واجهة الموقع ونبنيها: صفحة واضحة، سريعة على الموبايل، والزبون يفهم من أول نظرة.",
        "hero-btn1": "<span>ابدأ بفكرتك</span> <i class='fa-solid fa-arrow-left'></i>",
        "hero-btn2": "<i class='fa-regular fa-eye'></i> <span>شوف أسلوب الشغل</span>",
        "hero-float-badge": "تصميم يخطف العين في 3 ثواني",
        "hero-float-chart": "السرعة والأداء",
        "stat-1": "واجهة ونموذج رقمي",
        "stat-2": "متوسط سرعة الرد",
        "stat-3": "متجاوب للموبايل أولاً",
        "port-sub": "SELECTED DIRECTIONS",
        "port-title": "أسلوب الشغل، مش شعارات مستعارة.",
        "port-p": "نماذج مواقع وواجهات. مش تطبيقات، ومش شعارات عملاء مستعارة. لما نشتغل على فكرتك، الاسم يبقى بتاعك.",
        "flt-all": "الكل",
        "flt-restaurant": "مطاعم",
        "flt-education": "تعليم",
        "flt-ecommerce": "متاجر",
        "flt-corporate": "شركات",
        "flt-dashboard": "لوحات تحكم",
        "port-c1-h": "مطاعم وطلبات",
        "port-c1-p": "واجهة وتجربة مستخدم (UI/UX) بتجيب من الآخر.",
        "port-c2-h": "منصة تعليمية",
        "port-c2-p": "تصميم نظيف بيساعد على التركيز.",
        "port-c3-h": "E-Commerce",
        "port-c3-p": "رحلة شراء سريعة ومفيهاش تعقيد.",
        "port-c4-h": "موقع شركة رسمي",
        "port-c4-p": "هوية بصرية كاملة على الويب.",
        "port-c5-h": "لوحة تحكم (Dashboard)",
        "port-c5-p": "صفحة تحكم ستاتيكية لعرض البيانات بوضوح.",
        "feat-sub": "WHY FIKRA",
        "feat-title": "ليه تختار فكرة وتكبر دماغك؟",
        "feat-p": "إحنا مش بنعمل أي شغل وخلاص، إحنا بنعمل مواقع تعيش معاك وتكبر البزنس بتاعك.",
        "feat-c1-h": "سرعة في الإنجاز",
        "feat-c1-p": "وقتك بفلوس، وإحنا بنقدر ده جداً. شغلنا بيخلص في ميعاده ومفيش حاجة اسمها بكرة.",
        "feat-c2-h": "جودة بتنطق",
        "feat-c2-p": "مش بنسلمك مشروع إلا لو إحنا راضيين عنه 100%، الكود نظيف والتصميم مفيش زيه.",
        "feat-c3-h": "إحنا شركائك",
        "feat-c3-p": "نجاح موقعك هو نجاحنا، بنفكر معاك وبنديك الخلاصة من خبرتنا في السوق.",
        "feat-c4-h": "التواصل معاك مستمر",
        "feat-c4-p": "معاك على مدار الساعة.. لو قلقان من حاجة إحنا بنحلهالك في ساعتها قبل ما تستلم المشروع بتاعك منعا للتأجيلات وتاخير الفكره.",
        "srv-sub": "WHAT WE MAKE",
        "srv-title": "من الرسمة لحد ما الموقع يفتح.",
        "srv-p": "كل خطوة مدروسة عشان تطلع بواجهة جاهزة تشتغل وتجيب نتيجة من أول يوم.",
        "srv-c1-h": "تصميم واجهات المواقع",
        "srv-c1-p": "كل شاشة ليها سبب. الشكل يتظبط على الموبايل قبل ما يتظبط على الشاشة الكبيرة.",
        "srv-c2-h": "فرونت إند",
        "srv-c2-p": "نبني الواجهة نفسها: صفحات سريعة، واضحة، ومن غير تعقيد.",
        "srv-c3-h": "صفحات بتخلّص القرار",
        "srv-c3-p": "صفحة هبوط أو موقع كامل يخلّي الزبون يفهم ويعمل الخطوة الجاية.",
        "srv-c4-h": "اتجاه بصري للموقع",
        "srv-c4-p": "ألوان وخط يمشوا مع الصفحات. لو الهوية لسه مش متظبطة، نشتغل على اللي يظهر في الموقع.",
        "proc-sub": "HOW WE WORK",
        "proc-title": "رحلة فكرتك معانا في 4 خطوات.",
        "proc-p": "خطوات واضحة ومنظمة من أول رسالة لحد ما تستلم موقعك لايف.",
        "proc-1-h": "نفهم فكرتك",
        "proc-1-p": "بنسمع هدفك وجمهورك وبنحدد أهم رسالة لازم الزبون يفهمها من أول نظرة.",
        "proc-2-h": "الاتجاه البصري والواجهة",
        "proc-2-p": "بنرسم الشكل والألوان والتجربة على الموبايل قبل الديسكتوب عشان كل تفصيلة تكون موزونة.",
        "proc-3-h": "البناء والتفاعل",
        "proc-3-p": "كود فرونت إند نظيف، سريع، مع أنيميشن ناعمة وتجربة استخدام سلسة على كل الشاشات.",
        "proc-4-h": "الإطلاق والمتابعة",
        "proc-4-p": "مراجعة شاملة قبل التسليم، إطلاق لايف، ومتابعة مباشرة لأي تعديل أو استفسار.",
        "price-sub": "ENGAGEMENTS",
        "price-title": "اختار حجم البداية.",
        "price-p1": "الشغل الحالي فريلانس على المواقع. الباقات سميناها كمرجع للحجم، مش هنشتغل بيها كسيستم دلوقتي. السعر بعد ما نسمع الفكرة.",
        "price-p2": "الاسعار بتتحدد في البرايفيت حسب شغلك انت , مفيش سعر ثابت انت اللي بتحدد اللي يعجبك من البدايه",
        "price-c1-h": "شرارة",
        "price-c1-p": "لفكرة لسه بتختبر السوق",
        "price-c1-l1": "اتجاه بصري",
        "price-c1-l2": "صفحة هبوط",
        "price-c1-l3": "نموذج تواصل",
        "price-c1-l4": "حوالي أسبوعين",
        "price-badge": "الأكثر طلباً",
        "price-c2-h": "منتج",
        "price-c2-p": "للناس الجاهزة تطلق",
        "price-c2-l1": "فهم سريع للجمهور",
        "price-c2-l2": "تصميم صفحات الموقع",
        "price-c2-l3": "بناء الفرونت إند",
        "price-c2-l4": "إطلاق ومتابعة أسبوع",
        "price-c3-h": "شراكة",
        "price-c3-p": "لو حصل شغل شهري بعدين",
        "price-c3-l1": "أيام تصميم وبناء للمواقع",
        "price-c3-l2": "تعديل صفحات قائمة",
        "price-c3-l3": "تحسين مستمر",
        "price-c3-l4": "قناة مباشرة",
        "btn-details": "تفاصيل (About)",
        "modal-subscribe": "هل ترغب في الاشتراك الآن؟",
        "price-desc-1": "باقة شرارة بتوفرلك البداية السريعة. هنبني اتجاه بصري وصفحة هبوط تلم بيها داتا العملاء وتختبر فكرتك في أسرع وقت ممكن.",
        "price-desc-2": "باقة منتج هي الأنسب لو جاهز تطلق. دراسة سريعة لجمهورك، تصميم كامل، وتكويد فرونت إند سريع وريسبونسيف على كل الشاشات.",
        "price-desc-3": "باقة شراكة بنكون فيها جزء من فريقك. تطوير وتعديل مستمر على صفحات الموقع براحة تامة وبأولوية عالية في التنفيذ.",
        "test-sub": "CLIENT NOTES",
        "test-title": "اللي جربوا الشغل مع فكرة.",
        "test-p": "انطباعات حقيقية عن سرعة التواصل، نقاء التصميم، وسهولة تجربة الاستخدام.",
        "faq-sub": "FAQ",
        "faq-title": "أسئلة بتتكرر كتير.",
        "faq-p": "إجابات سريعة قبل ما تبدأ معانا عشان الصورة تكون واضحة من البداية.",
        "contact-sub": "LET'S BUILD",
        "contact-h": "«الواجهة مش ديكور. دي أول جملة يقولها منتجك للزبون.»",
        "contact-p": "فكرة. ويب ديزاين وفرونت إند. بنفضل لحد ما شكل الموقع يقفل.",
        "form-sub": "START HERE",
        "form-h": "ابعت الفكرة زي ما هي.",
        "form-p1": "مش محتاج عرض تقديمي. اسمك، طريقة نكلمك بيها، وسطرين عن اللي نفسك الزبون يحس بيه.",
        "form-p2": "الرد خلال يوم عمل. الطاقة الحالية للاسف : مشروعان في الشهر فقط وبنعرفك في البرايفت احنا هنبدء شغلك امتي .",
        "meta-reply": "متوسط الرد خلال أقل من 24 ساعة",
        "meta-wa": "تواصل مباشر مع فريق التطوير",
        "meta-mobile": "كل تصميم جاهز للموبايل قبل الديسكتوب",
        "lbl-name": "الاسم",
        "lbl-type": "نوع الشغل",
        "lbl-contact": "إيميل أو تليفون",
        "lbl-scale": "حجم المشروع التقريبي",
        "lbl-idea": "الفكرة",
        "opt-1": "موقع كامل",
        "opt-2": "صفحة هبوط",
        "opt-3": "تصميم واجهة فقط",
        "opt-4": "لوحة تحكم (Dashboard)",
        "btn-submit": "<span>جهّز الطلب</span> <i class='fa-solid fa-paper-plane'></i>",
        "btn-send-wa": "ابعته على واتساب مباشرة",
        "res-sub": "RECEIVED",
        "res-p": "انسخ الملخص أو ابعته مباشرة لفريق فكرة على الواتساب. هنرد خلال يوم عمل.",
        "btn-copy": "<i class='fa-regular fa-copy'></i> انسخ الرسالة",
        "btn-reset": "<i class='fa-solid fa-rotate-right'></i> طلب تاني",
        "ft-p": "فريق فكرة اللي دايماً في ضهرك، بنبني واجهات تعيش وتكبر معاك.",
        "ft-h1": "فريق العمل وتواصل",
        "ft-h2": "روابط سريعة",
        "team-1": "Dev: يوسف احمد:",
        "team-2": "Dev: محمد عبدالهادي:",
        "team-3": "Dev: محمد طارق:",
        "team-4": "Dev: إبراهيم محمد:",
        "contact-now": "تواصل الان",
        "copy": "جميع الحقوق محفوظة © 2026 - FIKRA Creative Digital Studio",
        "placeholder-idea": "محتاج موقع لمخبز، والزبون يلاقي المنيو في ثواني...",
        "modal-sim": "مشاريع مشابهة:",
        "modal-1-title": "تطبيق المطاعم السريعة",
        "modal-1-desc": "واجهة مصممة خصيصاً عشان تخطف عين الزبون الجعان، طلب في ثواني وتجربة مستخدم مفيش أسلس من كده.",
        "modal-2-title": "منصة الكورسات الأونلاين",
        "modal-2-desc": "شغلنا المنصة دي عشان الطالب يركز في المذاكرة وبس، الواجهة نظيفة ومفيهاش أي دوشة.",
        "modal-3-title": "متجر إلكتروني متكامل",
        "modal-3-desc": "المتجر ده مبني عشان يبيع. من أول لاندينج بيج لحد زرار الدفع، كل حاجة متظبطة بالملي.",
        "modal-4-title": "بورتفوليو شركات",
        "modal-4-desc": "واجهة بتعبر عن كيان الشركة، بتدي انطباع بالثقة والاحترافية من أول سكرول.",
        "modal-5-title": "لوحة تحكم (Dashboard)",
        "modal-5-desc": "تصميم لوحة تحكم ستاتيكية نظيفة ومرتبة لتسهيل قراءة البيانات والإحصائيات، مناسبة للمنصات والمواقع اللي بتحتاج متابعة مستمرة.",
        "modal-link-btn": "رابط المشروع مباشرة",
        "modal-req-btn": "اطلب تصميم مشابه",
        "modal-version": "الإصدار 1.2",
        "admin-login-text": "تسجيل الدخول",
        "admin-logout-text": "تسجيل الخروج",
        "admin-welcome": "مرحباً بك يا مديري",
        "preview-label": "معاينة التفاصيل",
        "ticker-hint": "اضغط على أي عبارة في الشريط عشان تشوف الكواليس وخبراتنا",
        "story-btn-work": "شوف أعمالنا",
        "story-btn-start": "ابدأ فكرتك",
        "card-open-live": "فتح المشروع"
    },
    en: {
        "page-title": "FIKRA - Creative Digital Studio",
        "nav-portfolio": "Portfolio",
        "nav-features": "Why Us?",
        "nav-services": "Services",
        "nav-process": "Process",
        "nav-pricing": "Pricing",
        "nav-contact": "Contact FIKRA",
        "hero-avail": "Open for 2 projects this month · 24h reply",
        "hero-sub": "FIKRA · WEB DESIGN · FRONT END",
        "hero-title": "Your idea deserves a<br><span>Scroll-Stopping</span> UI.",
        "hero-p2": "FIKRA is the bridge that gets you closer to your customer's mindset.",
        "hero-p": "Web Design & Front-End. We design and build: clean, fast, mobile-first pages that your customers understand instantly.",
        "hero-btn1": "<span>Start Your Idea</span> <i class='fa-solid fa-arrow-left'></i>",
        "hero-btn2": "<i class='fa-regular fa-eye'></i> <span>See Our Style</span>",
        "hero-float-badge": "Hooks eyes in under 3 seconds",
        "hero-float-chart": "Speed & Performance",
        "stat-1": "Digital UI Concepts",
        "stat-2": "Avg. Reply Time",
        "stat-3": "Mobile-First Ready",
        "port-sub": "SELECTED DIRECTIONS",
        "port-title": "Our Style, No Fake Logos.",
        "port-p": "Website UI concepts. Not apps, and no borrowed client logos. When we work on your idea, it's under your name.",
        "flt-all": "All",
        "flt-restaurant": "Restaurants",
        "flt-education": "Education",
        "flt-ecommerce": "E-Commerce",
        "flt-corporate": "Corporate",
        "flt-dashboard": "Dashboards",
        "port-c1-h": "Fast Food & Delivery",
        "port-c1-p": "UI/UX that goes straight to the point.",
        "port-c2-h": "E-Learning Platform",
        "port-c2-p": "Clean design for better focus.",
        "port-c3-h": "E-Commerce",
        "port-c3-p": "Fast and uncomplicated purchasing journey.",
        "port-c4-h": "Corporate Website",
        "port-c4-p": "Complete visual identity on the web.",
        "port-c5-h": "Dashboard",
        "port-c5-p": "Static control page for clear data presentation.",
        "feat-sub": "WHY FIKRA",
        "feat-title": "Why Choose FIKRA & Relax?",
        "feat-p": "We don't just do regular work; we build websites that live and grow your business.",
        "feat-c1-h": "Fast Execution",
        "feat-c1-p": "Your time is money. We deliver on time, no excuses.",
        "feat-c2-h": "Outstanding Quality",
        "feat-c2-p": "We only deliver when we are 100% satisfied. Clean code and unique design.",
        "feat-c3-h": "We Are Your Partners",
        "feat-c3-p": "Your success is ours. We brainstorm with you and give you market insights.",
        "feat-c4-h": "Continuous Support",
        "feat-c4-p": "Available 24/7. We solve any concerns instantly before handover to prevent delays.",
        "srv-sub": "WHAT WE MAKE",
        "srv-title": "From Sketch to Launch.",
        "srv-p": "Every step is engineered to deliver a sharp interface that converts from day one.",
        "srv-c1-h": "Web UI Design",
        "srv-c1-p": "Every screen has a purpose. Designed for mobile first, then scaled up.",
        "srv-c2-h": "Front-End",
        "srv-c2-p": "Building the UI: Fast, clear, and straightforward pages.",
        "srv-c3-h": "Decision-Making Pages",
        "srv-c3-p": "Landing pages or full sites that guide the customer to the next step.",
        "srv-c4-h": "Visual Direction",
        "srv-c4-p": "Colors and typography that match. We establish your visual presence.",
        "proc-sub": "HOW WE WORK",
        "proc-title": "Your Idea in 4 Clear Steps.",
        "proc-p": "A transparent workflow from first message to live launch.",
        "proc-1-h": "Understand the Idea",
        "proc-1-p": "We listen to your goal and audience to nail the core message.",
        "proc-2-h": "Visual Direction & UI",
        "proc-2-p": "We craft mobile-first layouts, colors, and clean visual hierarchy.",
        "proc-3-h": "Build & Motion",
        "proc-3-p": "Clean, fast front-end code with smooth showcase animations.",
        "proc-4-h": "Launch & Follow-up",
        "proc-4-p": "Thorough QA review, live launch, and direct support.",
        "price-sub": "ENGAGEMENTS",
        "price-title": "Choose Your Scale.",
        "price-p1": "Currently taking freelance projects. Packages are for scale reference, pricing is custom after hearing your idea.",
        "price-p2": "Prices are discussed privately. There's no fixed price; you decide what suits you from the start.",
        "price-c1-h": "Spark",
        "price-c1-p": "For ideas testing the market",
        "price-c1-l1": "Visual Direction",
        "price-c1-l2": "Landing Page",
        "price-c1-l3": "Contact Form",
        "price-c1-l4": "Around 2 Weeks",
        "price-badge": "Most Popular",
        "price-c2-h": "Product",
        "price-c2-p": "Ready to launch",
        "price-c2-l1": "Quick Audience Insight",
        "price-c2-l2": "Full Site UI Design",
        "price-c2-l3": "Front-End Build",
        "price-c2-l4": "Launch & 1W Support",
        "price-c3-h": "Partnership",
        "price-c3-p": "For ongoing monthly work",
        "price-c3-l1": "Design & Build Days",
        "price-c3-l2": "Edit Existing Pages",
        "price-c3-l3": "Continuous Optimization",
        "price-c3-l4": "Direct Channel",
        "btn-details": "Details (About)",
        "modal-subscribe": "Would you like to subscribe now?",
        "price-desc-1": "Spark package gives you a quick start. We'll build a visual direction and a landing page to collect customer data and test your idea as soon as possible.",
        "price-desc-2": "Product package is best if you're ready to launch. Quick audience study, full design, and fast, responsive front-end code for all screens.",
        "price-desc-3": "Partnership package makes us part of your team. Continuous development and edits for your website pages with high priority execution.",
        "test-sub": "CLIENT NOTES",
        "test-title": "Working with FIKRA.",
        "test-p": "Real feedback on communication speed, clean design, and smooth UX.",
        "faq-sub": "FAQ",
        "faq-title": "Frequently Asked Questions.",
        "faq-p": "Quick answers before we kick off so everything is crystal clear.",
        "contact-sub": "LET'S BUILD",
        "contact-h": "«UI isn't decoration. It's your product's first sentence to the customer.»",
        "contact-p": "FIKRA. Web Design & Front-End. We stay until it's perfect.",
        "form-sub": "START HERE",
        "form-h": "Send Your Idea As Is.",
        "form-p1": "No pitch deck needed. Name, contact info, and two lines about what you want the customer to feel.",
        "form-p2": "Replies within 1 business day. Current capacity: 2 projects/month. We'll inform you privately when we start.",
        "meta-reply": "Average reply under 24 hours",
        "meta-wa": "Direct line with the dev team",
        "meta-mobile": "Mobile-first before desktop",
        "lbl-name": "Name",
        "lbl-type": "Work Type",
        "lbl-contact": "Email or Phone",
        "lbl-scale": "Approx. Project Scale",
        "lbl-idea": "The Idea",
        "opt-1": "Full Website",
        "opt-2": "Landing Page",
        "opt-3": "UI Design Only",
        "opt-4": "Dashboard",
        "btn-submit": "<span>Prepare Request</span> <i class='fa-solid fa-paper-plane'></i>",
        "btn-send-wa": "Send Directly on WhatsApp",
        "res-sub": "RECEIVED",
        "res-p": "Copy the brief or send it directly to the FIKRA team on WhatsApp.",
        "btn-copy": "<i class='fa-regular fa-copy'></i> Copy Message",
        "btn-reset": "<i class='fa-solid fa-rotate-right'></i> New Request",
        "ft-p": "FIKRA team has your back. Building UI that lives and grows with you.",
        "ft-h1": "Team & Contact",
        "ft-h2": "Quick Links",
        "team-1": "Dev: Youssef Ahmed:",
        "team-2": "Dev: Mohamed Abdelhady:",
        "team-3": "Dev: Mohamed Tarek:",
        "team-4": "Dev: Ibrahim Mohamed:",
        "contact-now": "Contact Now",
        "copy": "All Rights Reserved © 2026 - FIKRA Creative Digital Studio",
        "placeholder-idea": "Need a bakery website, customers find the menu in seconds...",
        "modal-sim": "Similar Projects:",
        "modal-1-title": "Fast Food Application",
        "modal-1-desc": "A UI designed specifically to catch the hungry customer's eye. Order in seconds with the smoothest UX.",
        "modal-2-title": "E-Learning Platform",
        "modal-2-desc": "We built this platform so students can focus only on studying. Clean UI with zero noise.",
        "modal-3-title": "Full E-Commerce Store",
        "modal-3-desc": "This store is built to sell. From the landing page to the checkout button, everything is pixel-perfect.",
        "modal-4-title": "Corporate Portfolio",
        "modal-4-desc": "A UI that expresses the company's entity, giving an impression of trust and professionalism from the first scroll.",
        "modal-5-title": "Static Dashboard",
        "modal-5-desc": "Clean and organized static dashboard design to make data and stats easy to read.",
        "modal-link-btn": "Live Project Demo",
        "modal-req-btn": "Request Similar UI",
        "modal-version": "Version 1.2",
        "admin-login-text": "Login",
        "admin-logout-text": "Logout",
        "admin-welcome": "Welcome my boss,",
        "preview-label": "View Case Study",
        "ticker-hint": "Tap any pill to explore our story & front-end craft",
        "story-btn-work": "Explore Work",
        "story-btn-start": "Start Your Idea",
        "card-open-live": "Open Live"
    }
};

window.translations = JSON.parse(JSON.stringify(defaultTranslations));
window.currentLang = "ar";
let activeScaleLabel = "شرارة / بداية سريعة";
let activeModalProjectTitle = "";
let activeModalPackageTitle = "";

/* ---------------------------------------------------------------------
   Toast Notification & In-App Confirm Dialog (Replaces alert/confirm)
   --------------------------------------------------------------------- */
window.showToast = function (message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "success" ? "fa-circle-check" : type === "error" ? "fa-circle-xmark" : "fa-circle-info";
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(12px)";
        toast.style.transition = "all 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3200);
};

window.showConfirm = function (title, message) {
    return new Promise((resolve) => {
        const dialog = document.getElementById("confirmDialog");
        const titleEl = document.getElementById("confirmTitle");
        const msgEl = document.getElementById("confirmMessage");
        const okBtn = document.getElementById("confirmOkBtn");
        const cancelBtn = document.getElementById("confirmCancelBtn");
        if (!dialog) return resolve(confirm(message));

        titleEl.textContent = title;
        msgEl.textContent = message;
        dialog.classList.add("open");

        const cleanup = (result) => {
            dialog.classList.remove("open");
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            resolve(result);
        };

        okBtn.onclick = () => cleanup(true);
        cancelBtn.onclick = () => cleanup(false);
    });
};

/* ---------------------------------------------------------------------
   Translation Sync with Firestore Overrides
   --------------------------------------------------------------------- */
function applyFirebaseTranslations() {
    window.translations = JSON.parse(JSON.stringify(defaultTranslations));

    if (window.siteData && window.siteData.siteTexts) {
        for (const key in window.siteData.siteTexts) {
            const data = window.siteData.siteTexts[key];
            if (data && data.ar) window.translations.ar[key] = data.ar;
            if (data && data.en) window.translations.en[key] = data.en;
        }
    }

    if (window.siteData && window.siteData.origProjects) {
        for (let i = 1; i <= 5; i++) {
            const ov = window.siteData.origProjects["project" + i];
            if (ov) {
                if (ov.arTitle) {
                    window.translations.ar[`port-c${i}-h`] = ov.arTitle;
                    window.translations.ar[`modal-${i}-title`] = ov.arTitle;
                }
                if (ov.enTitle) {
                    window.translations.en[`port-c${i}-h`] = ov.enTitle;
                    window.translations.en[`modal-${i}-title`] = ov.enTitle;
                }
                if (ov.arDesc) window.translations.ar[`modal-${i}-desc`] = ov.arDesc;
                if (ov.enDesc) window.translations.en[`modal-${i}-desc`] = ov.enDesc;
            }
        }
    }
}

window.reRenderTexts = function () {
    applyFirebaseTranslations();
    const lang = window.currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (window.translations[lang] && window.translations[lang][key] !== undefined) {
            el.innerHTML = window.translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (window.translations[lang] && window.translations[lang][key]) {
            el.placeholder = window.translations[lang][key];
        }
    });

    document.querySelectorAll(".dynamic-lang").forEach((el) => {
        const text = el.getAttribute(`data-${lang}`);
        if (text !== null && text !== undefined) el.innerHTML = text;
    });

    // Availability pill override
    const cfg = window.siteData && window.siteData.siteConfig;
    const availEl = document.getElementById("availabilityText");
    if (cfg && availEl) {
        const customAvail = lang === "ar" ? cfg.availAr : cfg.availEn;
        if (customAvail) availEl.textContent = customAvail;
    }

    // Scale chips labels
    document.querySelectorAll("#scaleChips .chip-btn").forEach((btn) => {
        const val = btn.getAttribute("data-val");
        const en = btn.getAttribute("data-en");
        if (lang === "en" && en) btn.textContent = en.split("/")[0].trim();
        else if (val) btn.textContent = val.split("/")[0].trim();
    });
};

function toggleLanguage() {
    window.currentLang = window.currentLang === "ar" ? "en" : "ar";
    document.documentElement.setAttribute("lang", window.currentLang);
    document.documentElement.setAttribute("dir", window.currentLang === "ar" ? "rtl" : "ltr");

    const toggleSpan = document.querySelector("#lang-toggle span");
    if (toggleSpan) toggleSpan.textContent = window.currentLang === "ar" ? "EN" : "عربي";

    window.reRenderTexts();
    if (typeof window.renderAllData === "function") window.renderAllData();

    const nameInput = document.getElementById("userName")?.value;
    const dn = document.getElementById("displayName");
    if (dn) {
        dn.textContent = nameInput
            ? nameInput.split(" ")[0]
            : window.currentLang === "ar"
            ? "عميلنا العزيز"
            : "Client";
    }

    if (document.getElementById("result-view")?.style.display === "block") {
        generateBrief(true);
    }
}

/* ---------------------------------------------------------------------
   Mobile Navigation
   --------------------------------------------------------------------- */
function toggleMobileMenu() {
    const navWrapper = document.getElementById("navWrapper");
    const icon = document.querySelector(".mobile-menu-btn i");
    navWrapper.classList.toggle("active");
    icon.classList.toggle("fa-bars", !navWrapper.classList.contains("active"));
    icon.classList.toggle("fa-xmark", navWrapper.classList.contains("active"));
}

function closeMobileMenu() {
    const navWrapper = document.getElementById("navWrapper");
    const icon = document.querySelector(".mobile-menu-btn i");
    if (navWrapper?.classList.contains("active")) {
        navWrapper.classList.remove("active");
        icon?.classList.add("fa-bars");
        icon?.classList.remove("fa-xmark");
    }
}

/* ---------------------------------------------------------------------
   Scroll Progress, Sticky Header, Active Nav & Reveal Observer
   --------------------------------------------------------------------- */
let revealObserver = null;

window.observeReveals = function () {
    const elements = document.querySelectorAll(".reveal:not(.visible), .reveal-scale:not(.visible)");
    if (!("IntersectionObserver" in window)) {
        elements.forEach((el) => el.classList.add("visible"));
        return;
    }
    if (!revealObserver) {
        revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
    }
    elements.forEach((el) => revealObserver.observe(el));
};

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const bar = document.getElementById("progress-bar");
    if (bar && height > 0) bar.style.width = (scrollTop / height) * 100 + "%";

    const header = document.getElementById("siteHeader");
    if (header) header.classList.toggle("scrolled", scrollTop > 30);

    const topBtn = document.getElementById("scrollTopBtn");
    if (topBtn) topBtn.classList.toggle("show", scrollTop > 420);

    // Highlight active section in nav
    const sections = ["portfolio", "features", "services", "process", "pricing", "contact"];
    let current = "";
    sections.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec && scrollTop >= sec.offsetTop - 160) current = id;
    });
    document.querySelectorAll("#mainNav a").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
});

/* Cursor Spotlight & Portfolio Card Glow Tracking */
function initSpotlightEffects() {
    const glow = document.getElementById("cursor-glow");
    if (glow && window.matchMedia("(hover: hover)").matches) {
        document.addEventListener("mousemove", (e) => {
            glow.style.opacity = "1";
            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";
        });
        document.addEventListener("mouseleave", () => {
            glow.style.opacity = "0";
        });
    }

    document.addEventListener("mousemove", (e) => {
        const card = e.target.closest(".portfolio-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", x + "%");
        card.style.setProperty("--my", y + "%");
    });
}

/* ---------------------------------------------------------------------
   Portfolio Filtering
   --------------------------------------------------------------------- */
window.currentPortfolioFilter = "all";

function initPortfolioFilters() {
    document.querySelectorAll("#portfolioFilters .filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#portfolioFilters .filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            window.currentPortfolioFilter = btn.getAttribute("data-filter") || "all";
            if (typeof window.renderPortfolioSection === "function") {
                window.renderPortfolioSection();
            }
        });
    });
}

/* ---------------------------------------------------------------------
   FAQ Accordion Toggle
   --------------------------------------------------------------------- */
window.toggleFaq = function (btn) {
    const item = btn.closest(".faq-item");
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((el) => el.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
};

/* ---------------------------------------------------------------------
   Project Case Study Modal
   --------------------------------------------------------------------- */
window.openProjectCaseModal = function (proj) {
    const lang = window.currentLang;
    const title = lang === "ar" ? proj.arTitle : (proj.enTitle || proj.arTitle);
    const desc = lang === "ar" ? proj.arDesc : (proj.enDesc || proj.arDesc);
    activeModalProjectTitle = title;

    const banner = document.getElementById("modalBanner");
    if (proj.imageUrl) {
        banner.innerHTML = `<img src="${proj.imageUrl}" alt="${title}">`;
    } else {
        banner.innerHTML = `<i class="${proj.icon || "fa-solid fa-globe"} banner-icon"></i>`;
    }

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDesc").textContent = desc;

    const catMap = {
        restaurant: lang === "ar" ? "مطاعم وطلبات" : "Restaurants",
        education: lang === "ar" ? "تعليم" : "Education",
        ecommerce: lang === "ar" ? "متاجر إلكترونية" : "E-Commerce",
        corporate: lang === "ar" ? "شركات" : "Corporate",
        dashboard: lang === "ar" ? "لوحات تحكم" : "Dashboard",
        other: lang === "ar" ? "تصميم ويب" : "Web UI"
    };
    const catPill = document.getElementById("modalCategoryPill");
    if (catPill) catPill.textContent = catMap[proj.category] || catMap.other;

    const verEl = document.getElementById("modalVersion");
    if (verEl) {
        if (proj.url && proj.url.includes("personal-university")) {
            verEl.textContent = window.translations[lang]["modal-version"] || "Version 1.2";
            verEl.style.display = "inline-flex";
        } else if (proj.version) {
            verEl.textContent = proj.version;
            verEl.style.display = "inline-flex";
        } else {
            verEl.style.display = "none";
        }
    }

    const tagsEl = document.getElementById("modalTags");
    if (tagsEl) {
        const tags = Array.isArray(proj.tags) ? proj.tags : (proj.tags ? proj.tags.split(",").map((t) => t.trim()) : []);
        tagsEl.innerHTML = tags.filter(Boolean).map((t) => `<span class="mini-tag">${t}</span>`).join("");
    }

    const linkEl = document.getElementById("modalLink");
    if (linkEl) {
        if (proj.url && proj.url.trim() && proj.url !== "#") {
            linkEl.href = proj.url;
            linkEl.style.display = "inline-flex";
        } else {
            linkEl.style.display = "none";
        }
    }

    // Similar clickable projects
    const simEl = document.getElementById("modalSimilarList");
    if (simEl && typeof window.getAllMergedProjects === "function") {
        const others = window.getAllMergedProjects().filter((p) => p.id !== proj.id && p.visible !== false).slice(0, 4);
        simEl.innerHTML = others
            .map(
                (p) =>
                    `<button type="button" class="sim-tag" onclick="window.openProjectById('${p.id}')">${
                        lang === "ar" ? p.arTitle : p.enTitle || p.arTitle
                    }</button>`
            )
            .join("");
    }

    document.getElementById("projectModal").classList.add("open");
};

window.closeModal = function () {
    document.getElementById("projectModal").classList.remove("open");
};

window.requestSimilarFromModal = function () {
    closeModal();
    const idea = document.getElementById("userIdea");
    if (idea) {
        idea.value =
            window.currentLang === "ar"
                ? `محتاج تصميم موقع مشابه لفكرة: "${activeModalProjectTitle}" مع تخصيص كامل لمشروعي...`
                : `I'd like a website UI similar to "${activeModalProjectTitle}", customized for my project...`;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => idea?.focus(), 600);
};

/* ---------------------------------------------------------------------
   Pricing Details Modal
   --------------------------------------------------------------------- */
window.openPackageModal = function (pkg) {
    const lang = window.currentLang;
    const title = lang === "ar" ? pkg.arTitle : pkg.enTitle || pkg.arTitle;
    const desc = lang === "ar" ? pkg.arDesc : pkg.enDesc || pkg.arDesc;
    const feats = lang === "ar" ? pkg.arFeatures : (pkg.enFeatures && pkg.enFeatures.length ? pkg.enFeatures : pkg.arFeatures);
    activeModalPackageTitle = title;

    document.getElementById("pricingModalTitle").textContent = title;
    const priceEl = document.getElementById("pricingModalPrice");
    if (pkg.price) {
        priceEl.textContent = pkg.price;
        priceEl.style.display = "block";
    } else {
        priceEl.style.display = "none";
    }

    let fullDesc = desc;
    if (pkg.available === false) {
        fullDesc +=
            lang === "ar"
                ? "\n\n⚠️ للأسف هذه الباقة غير متاحة حالياً."
                : "\n\n⚠️ Sorry, this package is currently unavailable.";
    }
    document.getElementById("pricingModalDesc").innerText = fullDesc;

    const featBox = document.getElementById("pricingModalFeatures");
    if (featBox && Array.isArray(feats)) {
        featBox.innerHTML = feats
            .filter(Boolean)
            .map(
                (f) =>
                    `<div style="display:flex; align-items:center; gap:10px; padding:6px 0; color:var(--text-secondary); font-size:0.94rem;"><i class="fa-solid fa-check" style="color:var(--accent-pop);"></i><span>${f}</span></div>`
            )
            .join("");
    }

    const subBtn = document.getElementById("pricingSubscribeBtn");
    if (subBtn) {
        subBtn.style.opacity = pkg.available === false ? "0.55" : "1";
    }

    document.getElementById("pricingModal").classList.add("open");
};

window.closePricingModal = function () {
    document.getElementById("pricingModal").classList.remove("open");
};

window.selectPackageForBrief = function () {
    closePricingModal();
    const idea = document.getElementById("userIdea");
    if (idea && activeModalPackageTitle && !idea.value.trim()) {
        idea.value =
            window.currentLang === "ar"
                ? `مهتم بباقة (${activeModalPackageTitle})، وعايز أبدأ في تنفيذ...`
                : `Interested in the (${activeModalPackageTitle}) package. I'd like to build...`;
    }
};

/* ---------------------------------------------------------------------
   Interactive Brief Builder
   --------------------------------------------------------------------- */
window.selectScaleChip = function (btn) {
    document.querySelectorAll("#scaleChips .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeScaleLabel = window.currentLang === "ar" ? btn.getAttribute("data-val") : btn.getAttribute("data-en");
};

function generateBrief(silent = false) {
    const lang = window.currentLang;
    const nameInput = document.getElementById("userName").value.trim();
    const contactInput = document.getElementById("userContact").value.trim();
    const ideaInput = document.getElementById("userIdea").value.trim();

    if (!silent && !contactInput && !ideaInput) {
        window.showToast(
            lang === "ar" ? "اكتب وسيلة تواصل أو سطر عن فكرتك الأول!" : "Please enter contact info or your idea first!",
            "error"
        );
        return;
    }

    const name = nameInput || (lang === "ar" ? "عميلنا العزيز" : "Dear Client");
    const typeSelect = document.getElementById("workType");
    const type = typeSelect.options[typeSelect.selectedIndex].text;
    const contact = contactInput || (lang === "ar" ? "لم يُحدد" : "Not specified");
    const idea = ideaInput || (lang === "ar" ? "لم تُحدد الفكرة بعد" : "Idea not specified yet");

    document.getElementById("displayName").textContent = name.split(" ")[0];
    const labels =
        lang === "ar"
            ? { title: "طلب مشروع جديد - FIKRA", name: "الاسم", contact: "التواصل", type: "نوع الشغل", scale: "الحجم", idea: "الفكرة" }
            : { title: "New Project Brief - FIKRA", name: "Name", contact: "Contact", type: "Type", scale: "Scale", idea: "Idea" };

    const plainText = `${labels.title}\n${labels.name}: ${name}\n${labels.contact}: ${contact}\n${labels.type}: ${type}\n${labels.scale}: ${activeScaleLabel}\n${labels.idea}: ${idea}`;

    document.getElementById("finalText").textContent = plainText;

    // WhatsApp direct link
    const waNumber = (window.siteData && window.siteData.siteConfig && window.siteData.siteConfig.mainWhatsapp) || "201022792130";
    const waBtn = document.getElementById("sendWhatsappBrief");
    if (waBtn) waBtn.href = `https://wa.me/${waNumber.replace(/\D/g, "")}?text=${encodeURIComponent(plainText)}`;

    document.getElementById("form-view").style.display = "none";
    document.getElementById("result-view").style.display = "block";

    // Save to Admin Leads Inbox (only on fresh submit, not language switch)
    if (!silent && typeof window.saveNewLead === "function") {
        window.saveNewLead({
            id: Date.now(),
            name,
            contact,
            type,
            scale: activeScaleLabel,
            idea,
            status: "new",
            createdAt: new Date().toISOString()
        });
    }

    if (!silent) {
        window.showToast(lang === "ar" ? "تم تجهيز طلبك وحفظه بنجاح!" : "Your brief is ready!", "success");
    }
}

function resetForm() {
    document.getElementById("userName").value = "";
    document.getElementById("userContact").value = "";
    document.getElementById("userIdea").value = "";
    document.getElementById("result-view").style.display = "none";
    document.getElementById("form-view").style.display = "grid";
}

function copyBrief() {
    const textToCopy = document.getElementById("finalText").textContent;
    navigator.clipboard
        .writeText(textToCopy)
        .then(() => {
            window.showToast(
                window.currentLang === "ar" ? "تم نسخ الرسالة بنجاح! تقدر تبعتها دلوقتي." : "Brief copied successfully!",
                "success"
            );
        })
        .catch(() => {
            window.showToast(window.currentLang === "ar" ? "تعذر النسخ التلقائي" : "Copy failed", "error");
        });
}

/* ---------------------------------------------------------------------
   Admin Modal Triggers & Secret 6-Click Dot
   --------------------------------------------------------------------- */
function openAdminModal() {
    const modal = document.getElementById("adminModal");
    if (modal) modal.classList.add("open");
    if (typeof window.refreshAdminPanels === "function") window.refreshAdminPanels();
}

function closeAdminModal() {
    const modal = document.getElementById("adminModal");
    if (modal) modal.classList.remove("open");
}

let secretClickCount = 0;
let secretClickTimer;

document.addEventListener("DOMContentLoaded", () => {
    // Preloader hide gracefully
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => preloader.classList.add("hidden"), 700);
    }

    // Secret 6-click admin entry
    const secretTrigger = document.getElementById("secretAdminTrigger");
    if (secretTrigger) {
        secretTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            secretClickCount++;
            clearTimeout(secretClickTimer);
            secretClickTimer = setTimeout(() => {
                secretClickCount = 0;
            }, 2500);
            if (secretClickCount === 6) {
                secretClickCount = 0;
                openAdminModal();
            }
        });
    }

    // Close modals with Escape & navigate ticker stories with arrows
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            closePricingModal();
            closeTickerStory();
            document.getElementById("iconPickerModal")?.classList.remove("open");
            if (document.getElementById("cmsEditorModal")?.classList.contains("open")) {
                window.closeCmsEditor && window.closeCmsEditor();
            }
        }
        const storyOpen = document.getElementById("tickerStoryModal")?.classList.contains("open");
        if (storyOpen && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
            const isRtl = document.documentElement.getAttribute("dir") === "rtl";
            if (e.key === "ArrowLeft") stepTickerStory(isRtl ? 1 : -1);
            if (e.key === "ArrowRight") stepTickerStory(isRtl ? -1 : 1);
        }
    });

    initSpotlightEffects();
    initPortfolioFilters();
    window.reRenderTexts();
    // Instant local render (works on file:/// and before Firebase CDN responds)
    if (typeof window.renderAllData === "function") window.renderAllData();
    window.observeReveals();

    // Safety net: ensure no card ever remains invisible if observer misses it
    setTimeout(() => {
        document.querySelectorAll(".reveal:not(.visible), .reveal-scale:not(.visible)").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight + 120) el.classList.add("visible");
        });
    }, 900);
});

/* =====================================================================
   Shared Default Content + Instant Public Renderer
   Ensures all projects, direct links & interactive showcase ticker load
   immediately on BOTH file:/// and live hosting (before Firebase sync).
   ===================================================================== */

window.FIKRA_BRAND_SVGS = {
    fb: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
    ig: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    wa: `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.94 11.94 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.91 9.91 0 0 1-1.52-5.3c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.03 7.03 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.49-4.46 9.9-9.94 9.9zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>`
};

window.FIKRA_DEFAULTS = {
    projects: [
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
            url: "https://example.com/project2",
            arTitle: "منصة تعليمية", enTitle: "E-Learning Platform",
            arSub: "تصميم نظيف بيساعد على التركيز.", enSub: "Clean design for better focus.",
            arDesc: "شغلنا المنصة دي عشان الطالب يركز في المذاكرة وبس، الواجهة نظيفة ومفيهاش أي دوشة.",
            enDesc: "We built this platform so students can focus only on studying. Clean UI with zero noise.",
            tags: ["E-Learning", "Clean UI", "Responsive"], mockup: "edu", version: ""
        },
        {
            id: "project3", isOrig: true, visible: true, featured: false, category: "ecommerce",
            icon: "fa-solid fa-cart-shopping", imageUrl: "",
            url: "https://example.com/project3",
            arTitle: "E-Commerce", enTitle: "E-Commerce Store",
            arSub: "رحلة شراء سريعة ومفيهاش تعقيد.", enSub: "Fast and uncomplicated purchasing journey.",
            arDesc: "المتجر ده مبني عشان يبيع. من أول لاندينج بيج لحد زرار الدفع، كل حاجة متظبطة بالملي.",
            enDesc: "This store is built to sell. From the landing page to the checkout button, everything is pixel-perfect.",
            tags: ["E-Commerce", "Checkout UX", "Fast"], mockup: "ecom", version: ""
        },
        {
            id: "project4", isOrig: true, visible: true, featured: false, category: "corporate",
            icon: "fa-solid fa-building", imageUrl: "",
            url: "https://example.com/project4",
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
    ],
    features: [
        { id: "feat1", isOrig: true, visible: true, icon: "fa-solid fa-rocket", ar: { title: "سرعة في الإنجاز", desc: "وقتك بفلوس، وإحنا بنقدر ده جداً. شغلنا بيخلص في ميعاده ومفيش حاجة اسمها بكرة." }, en: { title: "Fast Execution", desc: "Your time is money. We deliver on time, no excuses." } },
        { id: "feat2", isOrig: true, visible: true, icon: "fa-solid fa-gem", ar: { title: "جودة بتنطق", desc: "مش بنسلمك مشروع إلا لو إحنا راضيين عنه 100%، الكود نظيف والتصميم مفيش زيه." }, en: { title: "Outstanding Quality", desc: "We only deliver when we are 100% satisfied. Clean code and unique design." } },
        { id: "feat3", isOrig: true, visible: true, icon: "fa-solid fa-handshake", ar: { title: "إحنا شركائك", desc: "نجاح موقعك هو نجاحنا، بنفكر معاك وبنديك الخلاصة من خبرتنا في السوق." }, en: { title: "We Are Your Partners", desc: "Your success is ours. We brainstorm with you and give you market insights." } },
        { id: "feat4", isOrig: true, visible: true, icon: "fa-solid fa-headset", ar: { title: "التواصل معاك مستمر", desc: "معاك على مدار الساعة.. لو قلقان من حاجة إحنا بنحلهالك في ساعتها قبل ما تستلم المشروع بتاعك منعا للتأجيلات وتاخير الفكره." }, en: { title: "Continuous Support", desc: "Available 24/7. We solve any concerns instantly before handover to prevent delays." } }
    ],
    services: [
        { id: "srv1", isOrig: true, visible: true, num: "01", ar: { title: "تصميم واجهات المواقع", desc: "كل شاشة ليها سبب. الشكل يتظبط على الموبايل قبل ما يتظبط على الشاشة الكبيرة." }, en: { title: "Web UI Design", desc: "Every screen has a purpose. Designed for mobile first, then scaled up." } },
        { id: "srv2", isOrig: true, visible: true, num: "02", ar: { title: "فرونت إند", desc: "نبني الواجهة نفسها: صفحات سريعة، واضحة، ومن غير تعقيد." }, en: { title: "Front-End", desc: "Building the UI: Fast, clear, and straightforward pages." } },
        { id: "srv3", isOrig: true, visible: true, num: "03", ar: { title: "صفحات بتخلّص القرار", desc: "صفحة هبوط أو موقع كامل يخلّي الزبون يفهم ويعمل الخطوة الجاية." }, en: { title: "Decision-Making Pages", desc: "Landing pages or full sites that guide the customer to the next step." } },
        { id: "srv4", isOrig: true, visible: true, num: "04", ar: { title: "اتجاه بصري للموقع", desc: "ألوان وخط يمشوا مع الصفحات. لو الهوية لسه مش متظبطة، نشتغل على اللي يظهر في الموقع." }, en: { title: "Visual Direction", desc: "Colors and typography that match. We establish your visual presence." } }
    ],
    packages: [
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
    ],
    /* Interactive Showcase Ticker Stories — Front-End Only (NO Backend), 2+ Years, Heavy Projects & AI */
    ticker: [
        {
            id: "tk-idea", visible: true, icon: "fa-solid fa-lightbulb",
            ar: "كل نجاح بيبدأ من فكرة", en: "Every Success Starts with an Idea",
            badgeAr: "فلسفة FIKRA", badgeEn: "FIKRA Philosophy",
            statsAr: ["فكرة → واجهة", "تأثير من أول نظرة", "بدون تعقيد"],
            statsEn: ["Idea → UI", "Instant Impact", "Zero Clutter"],
            storyAr: "المعنى الحقيقي لكلمة فكرة إن كل مشروع كبير أو براند ناجح بدأ بجملة بسيطة على ورق أو رسالة واتساب. إحنا بناخد الفكرة الخام دي ونحولها لواجهة حقيقية استعراضية توقف التمرير، تخلي الزبون يفهم قيمتك من أول ثانيتين ويفتكر شكلك وسط الزحمة.",
            storyEn: "Every great product or standout brand started as a simple thought. We take that raw spark and turn it into a scroll-stopping digital interface that communicates your value in two seconds flat.",
            pointsAr: ["بنسمع الفكرة زي ما هي من غير متطلبات معقدة", "بنرتب الرسالة البصرية عشان تخاطب دماغ الزبون", "بنحول التخيل لشكل حي يشتغل قدامك فعلياً"],
            pointsEn: ["We start from your raw idea — no pitch deck needed", "Clear visual hierarchy built around user psychology", "From sketch directly into a live, interactive showcase"]
        },
        {
            id: "tk-fe", visible: true, icon: "fa-solid fa-code",
            ar: "فرونت إند · +2 سنين خبرة", en: "Front-End · 2+ Years Experience",
            badgeAr: "تخصصنا الأساسي", badgeEn: "Core Craft",
            statsAr: ["+2 سنين تعلم وتطبيق", "Front-End فقط", "كود نظيف وسريع"],
            statsEn: ["2+ Years Hands-on", "Front-End Focused", "Clean & Fast Code"],
            storyAr: "إحنا متخصصين في الفرونت إند وواجهات الويب بس — وده سر تركيزنا وجودتنا. بقالنا أكتر من سنتين بنتعلم ونطور وننفذ صفحات ومشاريع حقيقية بـ HTML و CSS و JavaScript حديثة، عشان كل زرار وحركة وشاشة تطلع موزونة بالملي.",
            storyEn: "We focus 100% on Front-End & Web UI — and that focus is our edge. With over 2 years of hands-on learning and real builds using modern HTML, CSS, and JavaScript, every screen is crafted to feel effortless and razor-sharp.",
            pointsAr: ["خبرة عملية تتخطى السنتين في بناء واجهات حديثة", "تركيز كامل على السرعة ونقاء الكود وتجربة المستخدم", "دقة في المسافات، الخطوط، التباين، والتجاوب مع كل شاشة"],
            pointsEn: ["Over 2 years of continuous Front-End building & practice", "Laser focus on clean code, speed, and micro-details", "Pixel-accurate spacing, typography, and smooth responsiveness"]
        },
        {
            id: "tk-ai", visible: true, icon: "fa-solid fa-microchip",
            ar: "أدوات الذكاء الاصطناعي (AI)", en: "AI-Powered Workflow",
            badgeAr: "قوة العصر", badgeEn: "Next-Gen Edge",
            statsAr: ["إنجاز أذكى وأسرع", "ابتكار بصري", "تجربة استعراضية"],
            statsEn: ["Smarter Speed", "Creative Exploration", "Modern Polish"],
            storyAr: "إحنا مش بنشتغل بأسلوب قديم؛ بنستخدم أحدث أدوات الذكاء الاصطناعي (AI) كمسرّع إبداعي في العصف الذهني، توليد اتجاهات بصرية أجرأ، تحسين تجربة المستخدم، ومراجعة تفاصيل الكود — عشان نطلعلك بنتيجة أروش وأدق وفي وقت أسرع بكتير.",
            storyEn: "We embrace modern AI tools as a creative multiplier — speeding up ideation, sharpening visual directions, polishing copy, and refining front-end code so we deliver bolder, smarter interfaces in record time.",
            pointsAr: ["استخدام أدوات AI حديثة لتسريع الأفكار وتنويع الحلول", "مراجعة وتطوير تجربة المستخدم (UX) بذكاء ودقة", "دمج الذوق البشري والإبداعي مع قوة أدوات الذكاء الاصطناعي"],
            pointsEn: ["Modern AI tools accelerate ideation & creative iterations", "Smarter UX checks and sharper interface copy", "Human creative taste combined with cutting-edge AI power"]
        },
        {
            id: "tk-heavy", visible: true, icon: "fa-solid fa-layer-group",
            ar: "مشاريع تقيلة وتجارب حقيقية", en: "Heavy Real-World Builds",
            badgeAr: "شغل على أرض الواقع", badgeEn: "Proven Builds",
            statsAr: ["لوحات تحكم", "منيو تفاعلي", "صفحات استعراضية"],
            statsEn: ["Dashboards", "Interactive Menus", "Showcase Sites"],
            storyAr: "خبرتنا مبنية على مشاريع تقيلة حقيقية مش مجرد تمارين عابرة. صممنا وبنينا واجهة منيو مطاعم سريعة على الموبايل، لوحة تحكم (Dashboard) متكاملة لعرض البيانات الجامعية بوضوح، ومفاهيم متاجر إلكترونية ومواقع شركات بهوية استعراضية كاملة.",
            storyEn: "Our craft comes from heavy, real-world builds — not just textbook demos. From mobile-first restaurant ordering menus to clean university dashboards, e-commerce flows, and showcase studios built to impress.",
            pointsAr: ["منيو مطعم تفاعلي سريع يشتغل في ثواني على الموبايل", "داشبورد جامعية لعرض الإحصائيات والبيانات بأسلوب منظم", "قدرة على بناء واجهات مخصصة بأفكار غير تقليدية"],
            pointsEn: ["Live interactive restaurant menu built for speed on mobile", "Structured university dashboard for effortless data reading", "Custom showcase layouts tailored to each brand's vibe"]
        },
        {
            id: "tk-ui", visible: true, icon: "fa-solid fa-wand-magic-sparkles",
            ar: "UI / UX يوقف التمرير", en: "Scroll-Stopping UI/UX",
            badgeAr: "انطباع أول", badgeEn: "First Impression",
            statsAr: ["قرار في 3 ثواني", "تباين وألوان", "بساطة فخمة"],
            statsEn: ["3-Second Hook", "Color Balance", "Bold Simplicity"],
            storyAr: "الواجهة مش مجرد ديكور — دي أول جملة يقولها مشروعك للزائر. بنختار ألوان تشد العين، خطوط مقروءة ومميزة، ومساحات مريحة تخلي العميل يفضل يتفرج ويستكشف كل تفصيلة من غير ملل.",
            storyEn: "UI isn't decoration — it's the very first sentence your product says. We pair balanced color systems, sharp typography, and breathing room so visitors stay engaged and explore every section.",
            pointsAr: ["هوية ألوان عصرية متناسقة مع روح المشروع", "تسلسل بصري واضح يقود عين الزبون تلقائياً", "تصميم استعراضي يفرّق شغلك عن أي منافس تقليدي"],
            pointsEn: ["Modern color palettes crafted for instant visual recall", "Clear visual hierarchy that guides attention naturally", "Showcase aesthetic that stands out from generic templates"]
        },
        {
            id: "tk-mobile", visible: true, icon: "fa-solid fa-mobile-screen-button",
            ar: "موبايل أولاً", en: "Mobile First",
            badgeAr: "أولوية الشاشة الصغيرة", badgeEn: "Pocket Ready",
            statsAr: ["+80% زوار موبايل", "سريع وخفيف", "متجاوب 100%"],
            statsEn: ["80%+ Mobile Users", "Lightweight", "100% Responsive"],
            storyAr: "معظم الناس بتفتح أي موقع من الموبايل الأول. عشان كده بنرسم ونبني التجربة للموبايل قبل الشاشة الكبيرة — أزرار واضحة، قوائم انسيابية، وشكل يفتح النفس على أي حجم شاشة.",
            storyEn: "Most visitors meet your brand on their phone first. We design and engineer mobile-first so touch targets, typography, and speed shine equally on phones, tablets, and widescreens.",
            pointsAr: ["تجاوب كامل من أصغر شاشة موبايل لحد الشاشات العريضة", "خفة في التحميل بدون أي ثقل أو تقطيع", "تجربة تصفح مريحة بيد واحدة"],
            pointsEn: ["Seamless scaling from compact phones to wide desktops", "Lightweight builds with zero sluggish bloat", "Effortless one-hand mobile browsing flow"]
        },
        {
            id: "tk-motion", visible: true, icon: "fa-solid fa-bolt",
            ar: "أنيميشن وحركة استعراضية", en: "Showcase Motion",
            badgeAr: "تفاعل حي", badgeEn: "Fluid Interactions",
            statsAr: ["60 FPS", "حركة ناعمة", "Micro-Interactions"],
            statsEn: ["60 FPS", "Butter Smooth", "Micro-Interactions"],
            storyAr: "الفرق بين موقع عادي وموقع يبهر العين هو الحركة! بنضيف أنيميشن استعراضية خفيفة ومدروسة — زي ظهور العناصر مع السكرول، إضاءة الماوس، وانتقالات المودال — تحسسك إن الموقع حي وبيتفاعل معاك.",
            storyEn: "Motion separates a good layout from an unforgettable experience. We craft purposeful, silky-smooth scroll reveals, hover glows, and transitions that make every interaction feel alive.",
            pointsAr: ["أنيميشن متزنة تخدم الاستعراض من غير ما تبطّأ الموقع", "تفاعلات ذكية مع حركة الماوس والسكرول", "إحساس بريميوم يخلي الزائر يستمتع بالرحلة"],
            pointsEn: ["Balanced motion tuned to enhance without slowing down", "Responsive cursor glows and scroll-triggered reveals", "Premium interactive feel across every touchpoint"]
        },
        {
            id: "tk-launch", visible: true, icon: "fa-solid fa-rocket",
            ar: "من الفكرة للصفحة لايف", en: "Idea to Live Page",
            badgeAr: "FIKRA · FLOW", badgeEn: "FIKRA · FLOW",
            statsAr: ["تواصل مباشر", "خطوات واضحة", "جاهز للاستعراض"],
            statsEn: ["Direct Chat", "Clear Steps", "Showcase Ready"],
            storyAr: "من أول لحظة بتحكي لنا فيها الفكرة لحد ما تفتح اللينك وتشاركه مع الناس، إحنا معاك خطوة بخطوة. تواصل مباشر، تعديلات مرنة، وشغف حقيقي إن النتيجة تطلع تليق باسمك.",
            storyEn: "From the moment you share your concept to the second you send out the live link, we stay right beside you with direct communication, flexible iterations, and obsession with craft.",
            pointsAr: ["متابعة مباشرة وسريعة مع فريق التطوير نفسه", "مراجعة كل تفصيلة على الموبايل والديسكتوب قبل التسليم", "نتيجة جاهزة تشرفك قدام أي عميل أو متابع"],
            pointsEn: ["Direct, rapid collaboration with the builders themselves", "Checked across mobile and desktop before going live", "A polished final link you're proud to share"]
        }
    ],
    testimonials: [
        { id: "t1", visible: true, rating: 5, arName: "صاحب مشروع مطعم", enName: "Restaurant Founder", arRole: "واجهة منيو وطلبات", enRole: "Menu & Ordering UI", arText: "الفرق في سرعة عرض المنيو على الموبايل كان واضح جداً، والزبون بيفهم الاختيارات في ثواني من غير أي تشتيت.", enText: "The mobile menu speed made a huge difference. Customers understand options in seconds with zero clutter." },
        { id: "t2", visible: true, rating: 5, arName: "طالب / مشروع تخرج", enName: "University Project", arRole: "لوحة تحكم (Dashboard)", enRole: "Static Dashboard UI", arText: "تصميم الداشبورد طلع منظم وبسيط في قراءة البيانات، والتعديلات كانت بتتنفذ بسرعة وتواصل مستمر.", enText: "The dashboard layout came out clean and easy to scan, and every edit was delivered quickly with great communication." },
        { id: "t3", visible: true, rating: 5, arName: "براند ناشئ", enName: "Startup Brand", arRole: "صفحة هبوط إطلاق", enRole: "Launch Landing Page", arText: "بدل ما نضيع وقت في كلام كتير، بعتنا الفكرة واستلمنا اتجاه بصري يخطف العين وجاهز للإطلاق.", enText: "Instead of wasting time on endless slides, we shared the idea and got an eye-catching, launch-ready visual direction." }
    ],
    faqs: [
        { id: "q1", visible: true, arQ: "الأسعار بتتحدد إزاي؟", enQ: "How is pricing determined?", arA: "مفيش سعر ثابت مفروض عليك. بنسمع فكرتك وحجم الصفحات المطلوبة الأول وبعدها بنتفق في البرايفيت على أنسب عرض لشغلك.", enA: "There is no rigid fixed price. We hear your idea and required pages first, then agree privately on what best fits your scope." },
        { id: "q2", visible: true, arQ: "الموقع بياخد وقت قد إيه؟", enQ: "How long does a project take?", arA: "صفحات الهبوط السريعة بتاخد حوالي أسبوع إلى أسبوعين، والمواقع المتكاملة أو لوحات التحكم بتتحدد مدتها حسب التفاصيل.", enA: "Quick landing pages typically take 1–2 weeks. Full websites and dashboards are scheduled clearly based on scope." },
        { id: "q3", visible: true, arQ: "هل التصميم بيشتغل كويس على الموبايل؟", enQ: "Is every website mobile-friendly?", arA: "أكيد! إحنا بنصمم بنهج Mobile-First، يعني الشاشة بتتظبط على الموبايل الأول وبعدها بتكبر بانسيابية على التابلت والكمبيوتر.", enA: "100%! We follow a mobile-first approach, designing for phones first and scaling seamlessly up to tablets and desktops." },
        { id: "q4", visible: true, arQ: "لو عايز أعدل حاجة بعد التسليم؟", enQ: "What if I need edits after handover?", arA: "في متابعة مباشرة بعد الإطلاق، ولو حبيت تعديلات مستمرة أو تطوير شهري نقدر نشتغل بنظام الشراكة بسهولة.", enA: "We provide direct post-launch follow-up, and for ongoing updates we offer a flexible partnership model." }
    ],
    team: [
        { id: "tm1", arName: "Dev: يوسف احمد", enName: "Dev: Youssef Ahmed", wa: "201558438428" },
        { id: "tm2", arName: "Dev: محمد عبدالهادي", enName: "Dev: Mohamed Abdelhady", wa: "201117219229" },
        { id: "tm3", arName: "Dev: محمد طارق", enName: "Dev: Mohamed Tarek", wa: "201095824447" },
        { id: "tm4", arName: "Dev: إبراهيم محمد", enName: "Dev: Ibrahim Mohamed", wa: "201121726048" }
    ],
    social: {
        fb: "https://www.facebook.com/people/Fikra/61595451843989/?rdid=wr7QZMSoleLr4Z9N&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JqrNAkBsV%2F",
        ig: "https://www.instagram.com/fikra_digital1?srtk=MXhtYWhoeGRkYTNtYw==",
        wa: "https://wa.me/201022792130?text=مرحبا، اريد الاستفسار عن انشاء موقع"
    }
};

window.escHtml = function (str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
};

/* Initialize default siteData immediately if Firebase module hasn't populated it yet */
if (!window.siteData) {
    window.siteData = {
        projectUrls: {},
        tickerItemsArray: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS.ticker)),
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
        testimonials: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS.testimonials)),
        faqs: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS.faqs)),
        teamMembers: JSON.parse(JSON.stringify(window.FIKRA_DEFAULTS.team)),
        socialLinks: { ...window.FIKRA_DEFAULTS.social },
        activityLog: []
    };
}

/* Merged getters shared with Admin CMS */
window.getAllMergedProjects = function () {
    const origs = window.FIKRA_DEFAULTS.projects.map((def) => {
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

window.getAllMergedFeatures = function () {
    const origs = window.FIKRA_DEFAULTS.features.map((def) => {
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
};

window.getAllMergedServices = function () {
    const origs = window.FIKRA_DEFAULTS.services.map((def) => {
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
};

window.getAllMergedPackages = function () {
    const origs = window.FIKRA_DEFAULTS.packages.map((def) => {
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
};

function getVisibleTickerItems() {
    const raw = (window.siteData.tickerItemsArray && window.siteData.tickerItemsArray.length)
        ? window.siteData.tickerItemsArray
        : window.FIKRA_DEFAULTS.ticker;
    return raw.filter((t) => t.visible !== false).map((item, idx) => {
        // Enrich legacy items that lack story fields with a matching rich showcase story
        const fallback = window.FIKRA_DEFAULTS.ticker.find((d) => d.id === item.id || d.ar === item.ar)
            || window.FIKRA_DEFAULTS.ticker[idx % window.FIKRA_DEFAULTS.ticker.length];
        return {
            ...fallback,
            ...item,
            icon: item.icon || fallback.icon || "fa-solid fa-wand-magic-sparkles",
            storyAr: item.storyAr || fallback.storyAr,
            storyEn: item.storyEn || fallback.storyEn,
            badgeAr: item.badgeAr || fallback.badgeAr,
            badgeEn: item.badgeEn || fallback.badgeEn,
            statsAr: item.statsAr || fallback.statsAr,
            statsEn: item.statsEn || fallback.statsEn,
            pointsAr: item.pointsAr || fallback.pointsAr,
            pointsEn: item.pointsEn || fallback.pointsEn
        };
    });
}

/* Seamless Zero-Gap Infinite Ticker + Clickable Stories */
let activeStoryIndex = 0;

window.renderTicker = function () {
    const groupA = document.getElementById("tickerGroupA");
    const groupB = document.getElementById("tickerGroupB");
    if (!groupA || !groupB) return;
    const lang = window.currentLang || "ar";
    const items = getVisibleTickerItems();
    if (!items.length) return;

    // Duplicate inside each group if small so each half easily exceeds widescreen width
    const repeated = items.length < 6 ? [...items, ...items] : items;
    const buildHTML = () =>
        repeated
            .map((t, i) => {
                const origIdx = i % items.length;
                const label = window.escHtml(lang === "ar" ? t.ar : (t.en || t.ar));
                return `<button type="button" class="ticker-item" onclick="openTickerStory(${origIdx})">
                    <i class="${window.escHtml(t.icon)} tk-icon"></i>
                    <span>${label}</span>
                    <i class="fa-solid fa-arrow-up-left tk-go"></i>
                </button>`;
            })
            .join("");

    groupA.innerHTML = buildHTML();
    groupB.innerHTML = buildHTML();
};

window.openTickerStory = function (index) {
    const items = getVisibleTickerItems();
    if (!items.length) return;
    activeStoryIndex = ((index % items.length) + items.length) % items.length;
    const item = items[activeStoryIndex];
    const lang = window.currentLang || "ar";

    document.getElementById("storyIcon").className = item.icon || "fa-solid fa-lightbulb";
    document.getElementById("storyBadge").textContent = lang === "ar" ? (item.badgeAr || "FIKRA") : (item.badgeEn || "FIKRA");
    document.getElementById("storyTitle").textContent = lang === "ar" ? item.ar : (item.en || item.ar);
    document.getElementById("storyDesc").textContent = lang === "ar" ? (item.storyAr || "") : (item.storyEn || item.storyAr || "");

    const stats = lang === "ar" ? (item.statsAr || []) : (item.statsEn || item.statsAr || []);
    document.getElementById("storyStats").innerHTML = stats
        .filter(Boolean)
        .map((s) => `<span class="story-stat-chip">${window.escHtml(s)}</span>`)
        .join("");

    const pts = lang === "ar" ? (item.pointsAr || []) : (item.pointsEn || item.pointsAr || []);
    document.getElementById("storyPoints").innerHTML = pts
        .filter(Boolean)
        .map((p) => `<div class="story-point-row"><i class="fa-solid fa-circle-check"></i><span>${window.escHtml(p)}</span></div>`)
        .join("");

    document.getElementById("storyCounter").textContent = `${activeStoryIndex + 1} / ${items.length}`;
    document.getElementById("tickerStoryModal").classList.add("open");
};

window.stepTickerStory = function (delta) {
    window.openTickerStory(activeStoryIndex + delta);
};

window.closeTickerStory = function () {
    document.getElementById("tickerStoryModal")?.classList.remove("open");
};

window.startIdeaFromStory = function () {
    const title = document.getElementById("storyTitle")?.textContent || "";
    window.closeTickerStory();
    const idea = document.getElementById("userIdea");
    if (idea) {
        idea.value =
            window.currentLang === "ar"
                ? `عجبني أسلوبكم في "${title}" وعايز أبدأ بفكرة موقع...`
                : `Loved your approach to "${title}"! I'd like to start a project...`;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => idea?.focus(), 600);
};

/* Portfolio Mini Browser Mockups */
function buildPortfolioMockup(proj) {
    const esc = window.escHtml;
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

window.renderPortfolioSection = function () {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;
    const esc = window.escHtml;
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

    const openLiveLabel = window.translations?.[lang]?.["card-open-live"] || (lang === "ar" ? "فتح المشروع" : "Open Live");
    const previewText = window.translations?.[lang]?.["preview-label"] || (lang === "ar" ? "معاينة التفاصيل" : "View Details");

    grid.innerHTML = projects
        .map((proj, idx) => {
            const title = lang === "ar" ? proj.arTitle : (proj.enTitle || proj.arTitle);
            const sub = lang === "ar" ? (proj.arSub || proj.arDesc) : (proj.enSub || proj.enDesc || proj.arSub);
            const tagsHTML = (proj.tags || []).slice(0, 2).map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("");
            const hasRealUrl = proj.url && proj.url.trim() && proj.url !== "#" && !proj.url.includes("example.com");
            const liveBtn = hasRealUrl
                ? `<a href="${esc(proj.url)}" target="_blank" rel="noopener" class="card-live-link" onclick="event.stopPropagation();">
                        <span>${openLiveLabel}</span>
                        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.7rem;"></i>
                   </a>`
                : `<span class="mini-tag" style="opacity:0.7;">${lang === "ar" ? "عرض تفاعلي" : "Concept"}</span>`;

            return `
            <article class="portfolio-card reveal ${proj.featured ? "featured-span" : ""}" style="--delay:${idx * 60}ms" onclick="window.openProjectById('${esc(proj.id)}')">
                <div class="portfolio-media">
                    <span class="card-cat-badge">${catLabels[proj.category] || catLabels.other}</span>
                    ${proj.featured ? `<span class="card-featured-badge"><i class="fa-solid fa-star"></i> ${lang === "ar" ? "مميز" : "Featured"}</span>` : ""}
                    ${buildPortfolioMockup(proj)}
                    <div class="portfolio-overlay">
                        <span class="preview-pill"><i class="fa-regular fa-eye"></i> ${previewText}</span>
                    </div>
                </div>
                <div class="portfolio-info">
                    <h3><span>${esc(title)}</span><i class="fa-solid fa-arrow-up-left arrow-go"></i></h3>
                    <p>${esc(sub)}</p>
                    <div class="card-footer-row">
                        <div class="portfolio-tags">${tagsHTML}</div>
                        ${liveBtn}
                    </div>
                </div>
                <button type="button" class="inline-edit-chip" onclick="event.stopPropagation(); window.openProjectEditor && window.openProjectEditor('${esc(proj.id)}')">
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

window.openPackageById = function (id) {
    const pkg = window.getAllMergedPackages().find((p) => String(p.id) === String(id));
    if (pkg && window.openPackageModal) {
        window.openPackageModal({
            arTitle: pkg.ar.title, enTitle: pkg.en.title,
            arDesc: pkg.ar.desc, enDesc: pkg.en.desc,
            arFeatures: pkg.ar.features, enFeatures: pkg.en.features,
            price: pkg.price, available: pkg.available
        });
    }
};

window.renderAllData = function () {
    const esc = window.escHtml;
    const lang = window.currentLang || "ar";

    // Theme & visibility
    document.body.setAttribute("data-theme", window.siteData.themePreset || "violet");
    const vis = window.siteData.sectionVisibility || {};
    const toggleEl = (id, show) => { const el = document.getElementById(id); if (el) el.style.display = show === false ? "none" : ""; };
    toggleEl("section-ticker", vis.ticker);
    toggleEl("process", vis.process);
    toggleEl("testimonials", vis.testimonials);
    toggleEl("faq", vis.faq);
    toggleEl("floatingWaBtn", vis.floatwa);
    document.body.classList.toggle("no-aurora", vis.aurora === false);
    document.body.classList.toggle("no-spotlight", vis.spotlight === false);

    // Stats
    const stats = window.siteData.heroStats || { s1: "15+", s2: "24h", s3: "100%" };
    const s1 = document.getElementById("stat1Val"); if (s1) s1.textContent = stats.s1 || "15+";
    const s2 = document.getElementById("stat2Val"); if (s2) s2.textContent = stats.s2 || "24h";
    const s3 = document.getElementById("stat3Val"); if (s3) s3.textContent = stats.s3 || "100%";

    // Announcement & maintenance
    const cfg = window.siteData.siteConfig || {};
    const bar = document.getElementById("announcementBar");
    if (bar) {
        if (cfg.announceEnabled && cfg.announceText) {
            document.getElementById("announcementText").textContent = cfg.announceText;
            const lnk = document.getElementById("announcementLink");
            if (cfg.announceLink) { lnk.href = cfg.announceLink; lnk.style.display = "inline"; }
            else lnk.style.display = "none";
            bar.style.display = "flex";
        } else bar.style.display = "none";
    }
    const maint = document.getElementById("maintenanceBanner");
    if (maint) maint.style.display = cfg.maintenance ? "flex" : "none";
    const availEl = document.getElementById("availabilityText");
    if (availEl && (cfg.availAr || cfg.availEn)) {
        availEl.textContent = lang === "ar" ? (cfg.availAr || availEl.textContent) : (cfg.availEn || availEl.textContent);
    }

    // Ticker & Portfolio
    window.renderTicker();
    window.renderPortfolioSection();

    // Features
    const fGrid = document.getElementById("featuresGrid");
    if (fGrid) {
        fGrid.innerHTML = window.getAllMergedFeatures().filter((f) => f.visible !== false).map((f, idx) => `
            <div class="feature-card reveal" style="--delay:${idx * 60}ms">
                <div class="feature-icon-box"><i class="${esc(f.icon)} feature-icon"></i></div>
                <h3>${esc(lang === "ar" ? f.ar.title : f.en.title)}</h3>
                <p>${esc(lang === "ar" ? f.ar.desc : f.en.desc)}</p>
                <button type="button" class="inline-edit-chip" onclick="window.openFeatureEditor && window.openFeatureEditor('${esc(f.id)}')">
                    <i class="fa-solid fa-pen"></i> تعديل
                </button>
            </div>`).join("");
    }

    // Services
    const sGrid = document.getElementById("servicesGrid");
    if (sGrid) {
        sGrid.innerHTML = window.getAllMergedServices().filter((s) => s.visible !== false).map((s, idx) => `
            <div class="service-card reveal" style="--delay:${idx * 60}ms">
                <div class="num">${esc(s.num)}</div>
                <h3>${esc(lang === "ar" ? s.ar.title : s.en.title)}</h3>
                <p>${esc(lang === "ar" ? s.ar.desc : s.en.desc)}</p>
                <button type="button" class="inline-edit-chip" onclick="window.openServiceEditor && window.openServiceEditor('${esc(s.id)}')">
                    <i class="fa-solid fa-pen"></i> تعديل
                </button>
            </div>`).join("");
    }

    // Pricing
    const pGrid = document.getElementById("pricingGrid");
    if (pGrid) {
        pGrid.innerHTML = window.getAllMergedPackages().filter((p) => p.visible !== false).map((pkg, idx) => {
            const title = lang === "ar" ? pkg.ar.title : pkg.en.title;
            const sub = lang === "ar" ? pkg.ar.sub : pkg.en.sub;
            const feats = lang === "ar" ? pkg.ar.features : (pkg.en.features?.length ? pkg.en.features : pkg.ar.features);
            const featsHTML = (feats || []).filter(Boolean).map((f) => `<li>${esc(f)}</li>`).join("");
            let badgeHTML = "";
            if (pkg.available === false) badgeHTML = `<div class="badge badge-danger">${lang === "ar" ? "غير متاح حالياً" : "Unavailable"}</div>`;
            else if (!pkg.isOrig) badgeHTML = `<div class="badge badge-new">${lang === "ar" ? "عرض جديد" : "New Offer"}</div>`;
            else if (pkg.highlight) badgeHTML = `<div class="badge">${lang === "ar" ? "الأكثر طلباً" : "Most Popular"}</div>`;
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
                <button type="button" class="inline-edit-chip" onclick="window.openPackageEditor && window.openPackageEditor('${esc(pkg.id)}')">
                    <i class="fa-solid fa-pen"></i> تعديل
                </button>
            </div>`;
        }).join("");
    }

    // Testimonials
    const tGrid = document.getElementById("testimonialsGrid");
    if (tGrid) {
        const tItems = (window.siteData.testimonials || window.FIKRA_DEFAULTS.testimonials).filter((t) => t.visible !== false);
        tGrid.innerHTML = tItems.map((t, idx) => {
            const name = lang === "ar" ? t.arName : (t.enName || t.arName);
            const role = lang === "ar" ? t.arRole : (t.enRole || t.arRole);
            const text = lang === "ar" ? t.arText : (t.enText || t.arText);
            const stars = Array.from({ length: t.rating || 5 }, () => `<i class="fa-solid fa-star"></i>`).join("");
            return `
            <div class="testimonial-card reveal" style="--delay:${idx * 60}ms">
                <div>
                    <div class="testimonial-stars">${stars}</div>
                    <p class="testimonial-text">«${esc(text)}»</p>
                </div>
                <div class="testimonial-author">
                    <div class="author-avatar">${esc((name || "F").trim().charAt(0))}</div>
                    <div class="author-info"><h4>${esc(name)}</h4><span>${esc(role)}</span></div>
                </div>
            </div>`;
        }).join("");
    }

    // FAQ
    const qList = document.getElementById("faqList");
    if (qList) {
        const qItems = (window.siteData.faqs || window.FIKRA_DEFAULTS.faqs).filter((q) => q.visible !== false);
        qList.innerHTML = qItems.map((q, idx) => `
            <div class="faq-item reveal ${idx === 0 ? "open" : ""}">
                <button type="button" class="faq-q" onclick="window.toggleFaq(this)">
                    <span>${esc(lang === "ar" ? q.arQ : (q.enQ || q.arQ))}</span>
                    <i class="fa-solid fa-plus"></i>
                </button>
                <div class="faq-a">${esc(lang === "ar" ? q.arA : (q.enA || q.arA))}</div>
            </div>`).join("");
    }

    // Team & Social (inline SVGs guaranteed visible!)
    const teamBox = document.getElementById("teamContactsContainer");
    if (teamBox) {
        const members = window.siteData.teamMembers || window.FIKRA_DEFAULTS.team;
        teamBox.innerHTML = members.map((m) => `
            <div class="team-member">
                <span>${esc(lang === "ar" ? m.arName : (m.enName || m.arName))}:</span>
                <a href="https://wa.me/${esc((m.wa || "").replace(/\D/g, ""))}?text=مرحبا، اريد الاستفسار عن انشاء موقع" target="_blank">
                    ${lang === "ar" ? "تواصل الآن" : "Contact"}
                </a>
            </div>`).join("");
    }
    const soc = window.siteData.socialLinks || window.FIKRA_DEFAULTS.social;
    const socBox = document.getElementById("socialIconsContainer");
    if (socBox) {
        socBox.innerHTML = `
            ${soc.fb ? `<a href="${esc(soc.fb)}" target="_blank" aria-label="Facebook">${window.FIKRA_BRAND_SVGS.fb}</a>` : ""}
            ${soc.ig ? `<a href="${esc(soc.ig)}" target="_blank" aria-label="Instagram">${window.FIKRA_BRAND_SVGS.ig}</a>` : ""}
            ${soc.wa ? `<a href="${esc(soc.wa)}" target="_blank" aria-label="WhatsApp">${window.FIKRA_BRAND_SVGS.wa}</a>` : ""}`;
    }
    const mainWa = (cfg.mainWhatsapp || "201022792130").replace(/\D/g, "");
    const fabWa = document.getElementById("floatingWaBtn");
    if (fabWa) fabWa.href = `https://wa.me/${mainWa}?text=مرحبا، اريد الاستفسار عن انشاء موقع`;

    window.observeReveals && window.observeReveals();
    if (typeof window.updateSidebarCounts === "function") window.updateSidebarCounts();
};
