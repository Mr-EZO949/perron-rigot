import { City, Locale } from "@/lib/i18n";

export type ServiceCategory =
  | "signature"
  | "bikini"
  | "body"
  | "face"
  | "express";

export type Service = {
  id: string;
  category: ServiceCategory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  duration: number;
  price: Record<City, number>;
  availableCities?: City[];
  tags?: string[];
  skinNote?: string;
};

export const categoryLabels: Record<ServiceCategory, Record<Locale, string>> = {
  signature: {
    en: "Signature Perron Rigot",
    ru: "Фирменный Perron Rigot",
    kz: "Perron Rigot қолтаңбасы",
  },
  bikini: {
    en: "Bikini + Intimate",
    ru: "Бикини и интим",
    kz: "Бикини және интим",
  },
  body: {
    en: "Body",
    ru: "Тело",
    kz: "Дене",
  },
  face: {
    en: "Face",
    ru: "Лицо",
    kz: "Бет",
  },
  express: {
    en: "Express",
    ru: "Экспресс",
    kz: "Экспресс",
  },
};

export const services: Service[] = [
  {
    id: "signature-brazilian",
    category: "signature",
    name: {
      en: "French Brazilian Ritual",
      ru: "Французский бразильский ритуал",
      kz: "Француздық бразиль рәсімі",
    },
    description: {
      en: "Perron Rigot hot wax, slow tempo, post-wax ice globes for calm, camera-ready skin.",
      ru: "Горячий воск Perron Rigot, мягкий темп, охлаждающие шары после воска для спокойной кожи.",
      kz: "Perron Rigot ыстық балауызы, баяу қарқын, мұзды домалақтармен тыныштандыру.",
    },
    duration: 40,
    price: { astana: 18000, pavlodar: 16500 },
    tags: ["most-booked"],
    skinNote: "Sensitive-safe, ingrown prevention serum included.",
  },
  {
    id: "signature-full-leg-bikini",
    category: "signature",
    name: {
      en: "Full Leg + Brazilian",
      ru: "Ноги полностью + бразильское",
      kz: "Аяқ толық + бразиль",
    },
    description: {
      en: "Editorial-smooth legs and intimate zone, finished with rose-gold shimmer oil.",
      ru: "Гладкие ноги и интимная зона с финальным маслом с розовым сиянием.",
      kz: "Жібектей аяқтар және интим аймақ, раушан майымен аяқтау.",
    },
    duration: 75,
    price: { astana: 32000, pavlodar: 29500 },
    tags: ["shoot-ready"],
  },
  {
    id: "bikini-classic",
    category: "bikini",
    name: {
      en: "Classic Bikini",
      ru: "Бикини классика",
      kz: "Классикалық бикини",
    },
    description: {
      en: "Clean lines with refined edges, ideal for first-timers and sensitive skin.",
      ru: "Чёткие линии и аккуратные края — идеально для первой процедуры и чувствительной кожи.",
      kz: "Анық сызықтар, сезімтал теріге және алғашқы рәсімге ыңғайлы.",
    },
    duration: 30,
    price: { astana: 14000, pavlodar: 12500 },
    skinNote: "Fragrance-free post care included.",
  },
  {
    id: "bikini-deep",
    category: "bikini",
    name: {
      en: "Deep Bikini",
      ru: "Глубокое бикини",
      kz: "Терең бикини",
    },
    description: {
      en: "Deeper shape with feathered edges using Perron Rigot Cirépil.",
      ru: "Более глубокая форма с мягкими краями на воске Perron Rigot Cirépil.",
      kz: "Perron Rigot Cirépil балауызымен жұмсақ, терең пішін.",
    },
    duration: 35,
    price: { astana: 16000, pavlodar: 14500 },
  },
  {
    id: "body-full-leg",
    category: "body",
    name: {
      en: "Full Leg",
      ru: "Ноги полностью",
      kz: "Аяқ толық",
    },
    description: {
      en: "Glossy, even finish with oil-free post care so jeans slide on immediately.",
      ru: "Ровная гладкость и уход без масел — джинсы можно надеть сразу.",
      kz: "Тегіс әрі таза нәтиже, майсыз күтім — джинсты бірден киюге болады.",
    },
    duration: 45,
    price: { astana: 19000, pavlodar: 17000 },
    tags: ["editorial"],
  },
  {
    id: "body-half-leg",
    category: "body",
    name: {
      en: "Half Leg",
      ru: "Ноги до колена",
      kz: "Аяқ тізеге дейін",
    },
    description: {
      en: "Lower or upper leg focus with refined, studio-polished finish.",
      ru: "Нижняя или верхняя часть ног с безупречной студийной отделкой.",
      kz: "Төменгі немесе жоғарғы аяққа назар, студиялық таза нәтиже.",
    },
    duration: 30,
    price: { astana: 12000, pavlodar: 10500 },
  },
  {
    id: "body-arms",
    category: "body",
    name: {
      en: "Arms",
      ru: "Руки полностью",
      kz: "Қол толық",
    },
    description: {
      en: "Mid-glow finish with light hydration for a photo-soft touch.",
      ru: "Лёгкое сияние и увлажнение — кожа выглядит мягко в кадре.",
      kz: "Жұмсақ жарқыл мен ылғал — кадрда мінсіз.",
    },
    duration: 30,
    price: { astana: 11500, pavlodar: 9900 },
  },
  {
    id: "body-underarm",
    category: "express",
    name: {
      en: "Underarms",
      ru: "Подмышки",
      kz: "Қолтық",
    },
    description: {
      en: "Quick, precise wax with cold compress finish for zero redness.",
      ru: "Быстрая и точная эпиляция с холодным компрессом без покраснения.",
      kz: "Жылдам және дәл балауыз, суық компреспен қызармайды.",
    },
    duration: 12,
    price: { astana: 6500, pavlodar: 5500 },
    tags: ["express"],
  },
  {
    id: "face-brows",
    category: "face",
    name: {
      en: "Brow Design + Tint",
      ru: "Дизайн бровей + тонирование",
      kz: "Қастар архитектурасы + бояу",
    },
    description: {
      en: "Mapping, waxing, and subtle tint to frame the eyes with editorial precision.",
      ru: "Разметка, восковая коррекция и деликатный тон для идеальной формы.",
      kz: "Белгілеу, балауыз, нәзік бояумен сәнді пішін.",
    },
    duration: 35,
    price: { astana: 10500, pavlodar: 9500 },
    tags: ["brow-lab"],
  },
  {
    id: "face-upperlip",
    category: "face",
    name: {
      en: "Upper Lip Detail",
      ru: "Верхняя губа",
      kz: "Үстіңгі ерін",
    },
    description: {
      en: "Micro-precision wax, soothing serum, zero shine finish.",
      ru: "Точная восковая коррекция, успокаивающая сыворотка, матовый финиш.",
      kz: "Дәл балауыз, тыныштандыратын сарысу, күңгірт аяқтау.",
    },
    duration: 10,
    price: { astana: 3500, pavlodar: 3000 },
  },
  {
    id: "face-combo",
    category: "face",
    name: {
      en: "Camera-Ready Face Combo",
      ru: "Комбо для лица",
      kz: "Бет комбо",
    },
    description: {
      en: "Brows + upper lip + sides with cooling gel to keep makeup flawless.",
      ru: "Брови + верхняя губа + виски с охлаждающим гелем для идеального макияжа.",
      kz: "Қастар + ерін үсті + самай, макияжға кедергісіз салқындатқыш гель.",
    },
    duration: 45,
    price: { astana: 14500, pavlodar: 13000 },
  },
  {
    id: "body-back",
    category: "body",
    name: {
      en: "Upper Back",
      ru: "Верхняя спина",
      kz: "Жоғарғы арқа",
    },
    description: {
      en: "Feathered blending for open-back looks with zero visible lines.",
      ru: "Мягкое растушевывание для открытых спин без видимых границ.",
      kz: "Ашық арқа үшін сызықсыз, жұмсақ өңдеу.",
    },
    duration: 25,
    price: { astana: 12500, pavlodar: 11000 },
    availableCities: ["astana"],
  },
];
