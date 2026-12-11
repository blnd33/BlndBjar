import type { Lang } from "./config";

/** Interface text for the home page's solar system slides. Facts and content come from src/data. */
const en = {
  slides: ["Home", "About", "Skills", "Journey", "Coda Tech", "Projects", "Featured", "Clients", "Contact"],
  /** The body each slide orbits, in slide order (the Sun is home). */
  bodies: ["The Sun", "Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"],
  where: ["", "closest to the core", "the brightest in the sky", "where I work", "the red planet", "the biggest one", "the jewel", "far and wide", "the edge of the system"],
  sunHint: "that's me, at the centre",
  home: {
    eyebrow: "Full stack developer · Kurdistan",
    roles: ["IT Specialist at KRG DIT", "Founder of Coda Tech"],
    lede: "Every planet holds a part of my story. Pick one to fly there.",
    latest: "Latest launches",
    viewWork: "View my work",
    contact: "Contact me",
  },
  about: { eyebrow: "About me", title: ["Building the web,", "end to end."], available: "Available", placesAria: "Where I studied and work" },
  skills: { eyebrow: "Skills", title: ["The tools I", "build with."] },
  journey: { eyebrow: "Journey", title: ["The places that", "shaped me."], now: "Now" },
  agency: { eyebrow: "My agency", title: "Founder of" },
  projects: { eyebrow: "Selected work", title: ["Projects I've", "launched."], prev: "Previous projects", next: "More projects", view: "View" },
  featured: { eyebrow: "Featured", open: "Open case study" },
  clients: { eyebrow: "Clients", title: ["Businesses that", "trust my work."], text: "From padel venues and perfume shops to a security company and a furniture store, all across Kurdistan." },
  contact: {
    eyebrow: "Contact",
    title: ["Let's build something", "great."],
    text: "Have a project, a job or an idea? I usually reply within a day.",
    email: "Send an email",
    whatsapp: "WhatsApp",
    labels: { email: "Email", phone: "Phone", github: "GitHub", linkedin: "LinkedIn" },
  },
  modal: { close: "Close", full: "Full case study", visit: "Visit", shot: (n: number) => `Screenshot ${n}` },
  loader: { title: "Aligning the planets", credit: "Planet and star maps: Solar System Scope, CC BY 4.0" },
  hint: "Scroll, use the arrow keys or pick a planet",
  hintTouch: "Swipe up for the next slide",
  menu: { open: "Open menu", close: "Close menu", label: "Slides" },
  goTo: (name: string) => `Go to ${name}`,
};

export type SpaceText = typeof en;

const ar: SpaceText = {
  slides: ["الرئيسية", "نبذة عني", "المهارات", "مسيرتي", "كودا تك", "المشاريع", "مشروع مميز", "العملاء", "تواصل"],
  bodies: ["الشمس", "عطارد", "الزهرة", "الأرض", "المريخ", "المشتري", "زحل", "أورانوس", "نبتون"],
  where: ["", "الأقرب إلى المركز", "ألمع ما في السماء", "حيث أعمل", "الكوكب الأحمر", "أكبرها حجماً", "جوهرة المجموعة", "بعيداً وفي كل مكان", "حافة المجموعة الشمسية"],
  sunHint: "هذا أنا، في المركز",
  home: {
    eyebrow: "مطوّر Full Stack · كردستان",
    roles: ["أخصائي تكنولوجيا المعلومات في KRG DIT", "مؤسس كودا تك"],
    lede: "كل كوكب يحمل جزءاً من قصتي. اختر واحداً لتنتقل إليه.",
    latest: "أحدث الإطلاقات",
    viewWork: "شاهد أعمالي",
    contact: "تواصل معي",
  },
  about: { eyebrow: "نبذة عني", title: ["أبني الويب،", "من البداية إلى النهاية."], available: "متاح للعمل", placesAria: "أين درست وأين أعمل" },
  skills: { eyebrow: "المهارات", title: ["الأدوات التي", "أبني بها."] },
  journey: { eyebrow: "مسيرتي", title: ["الأماكن التي", "صنعتني."], now: "الآن" },
  agency: { eyebrow: "شركتي", title: "مؤسس" },
  projects: { eyebrow: "أعمال مختارة", title: ["مشاريع", "أطلقتها."], prev: "المشاريع السابقة", next: "مشاريع أخرى", view: "عرض" },
  featured: { eyebrow: "مشروع مميز", open: "افتح دراسة الحالة" },
  clients: { eyebrow: "العملاء", title: ["شركات", "تثق بعملي."], text: "من ملاعب البادل ومحلات العطور إلى شركة أمنية ومتجر أثاث، في أنحاء كردستان." },
  contact: {
    eyebrow: "تواصل",
    title: ["لنبنِ معاً شيئاً", "رائعاً."],
    text: "لديك مشروع أو وظيفة أو فكرة؟ عادةً أرد خلال يوم واحد.",
    email: "أرسل بريداً",
    whatsapp: "واتساب",
    labels: { email: "البريد", phone: "الهاتف", github: "GitHub", linkedin: "LinkedIn" },
  },
  modal: { close: "إغلاق", full: "دراسة الحالة كاملة", visit: "زيارة", shot: (n: number) => `لقطة الشاشة ${n}` },
  loader: { title: "نرتّب الكواكب", credit: "خرائط الكواكب والنجوم: Solar System Scope، CC BY 4.0" },
  hint: "مرّر، أو استخدم الأسهم، أو اختر كوكباً",
  hintTouch: "اسحب للأعلى للشريحة التالية",
  menu: { open: "فتح القائمة", close: "إغلاق القائمة", label: "الشرائح" },
  goTo: (name: string) => `انتقل إلى ${name}`,
};

export const spaceText: Record<Lang, SpaceText> = { en, ar };
