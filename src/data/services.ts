import { City, Locale } from "@/lib/i18n";

export type ServiceCategory =
  | "legs"
  | "arms"
  | "body"
  | "face"
  | "male";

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
  legs: {
    en: "Legs",
    ru: "Ноги",
    kz: "Аяқ",
  },
  arms: {
    en: "Arms & Underarms",
    ru: "Руки и подмышки",
    kz: "Қол және қолтық",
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
  male: {
    en: "Male Services",
    ru: "Мужские услуги",
    kz: "Ерлерге арналған",
  },
};

export const services: Service[] = [
  {
    id: "signature-combo",
    category: "legs",
    name: {
      en: "Perfect Silhouette",
      ru: "Идеальный силуэт",
      kz: "Мінсіз силуэт",
    },
    description: {
      en: "Bikini · underarms · legs to the knee",
      ru: "Бикини · подмышки · ноги до колен",
      kz: "Бикини · қолтық · тізеге дейінгі аяқ",
    },
    duration: 30,
    price: { astana: 15000, pavlodar: 10000 },
    tags: ["signature-combo"],
  },
  {
    id: "legs-to-knee",
    category: "legs",
    name: {
      en: "Legs to the knee",
      ru: "Ноги до колена",
      kz: "Тізеге дейін",
    },
    description: {
      en: "Lower leg waxing with a smooth finish.",
      ru: "Эпиляция нижней части ног с гладким финишем.",
      kz: "Аяқтың төменгі бөлігіне тегіс финишпен эпиляция.",
    },
    duration: 25,
    price: { astana: 5000, pavlodar: 4000 },
  },
  {
    id: "legs-above-knee",
    category: "legs",
    name: {
      en: "Above the knee",
      ru: "Ноги выше колена",
      kz: "Тізеден жоғары",
    },
    description: {
      en: "Upper leg waxing for an even result.",
      ru: "Эпиляция верхней части ног для ровного результата.",
      kz: "Жоғарғы аяқ аймағына біркелкі нәтиже беретін эпиляция.",
    },
    duration: 25,
    price: { astana: 7000, pavlodar: 5000 },
  },
  {
    id: "legs-deep-bikini",
    category: "legs",
    name: {
      en: "Deep bikini",
      ru: "Глубокое бикини",
      kz: "Терең бикини",
    },
    description: {
      en: "Deep bikini waxing with a clean contour.",
      ru: "Глубокая эпиляция бикини с аккуратным контуром.",
      kz: "Таза контурмен терең бикини эпиляциясы.",
    },
    duration: 30,
    price: { astana: 8000, pavlodar: 7000 },
  },
  {
    id: "arms-to-elbow",
    category: "arms",
    name: {
      en: "Arms to elbow",
      ru: "Руки до локтя",
      kz: "Шынтаққа дейін",
    },
    description: {
      en: "Partial arm waxing up to the elbow.",
      ru: "Частичная эпиляция рук до локтя.",
      kz: "Шынтаққа дейінгі қол эпиляциясы.",
    },
    duration: 20,
    price: { astana: 5000, pavlodar: 4000 },
  },
  {
    id: "arms-full",
    category: "arms",
    name: {
      en: "Full arms",
      ru: "Руки полностью",
      kz: "Қол толық",
    },
    description: {
      en: "Complete arm waxing for a smooth finish.",
      ru: "Полная эпиляция рук для гладкого результата.",
      kz: "Толық қол эпиляциясы.",
    },
    duration: 30,
    price: { astana: 8000, pavlodar: 7000 },
  },
  {
    id: "arms-underarms",
    category: "arms",
    name: {
      en: "Underarms",
      ru: "Подмышки",
      kz: "Қолтық",
    },
    description: {
      en: "Fast underarm waxing with gentle technique.",
      ru: "Быстрая и деликатная эпиляция подмышек.",
      kz: "Қолтық аймағына жылдам әрі нәзік эпиляция.",
    },
    duration: 15,
    price: { astana: 3000, pavlodar: 3000 },
  },
  {
    id: "body-stomach",
    category: "body",
    name: {
      en: "Full stomach",
      ru: "Живот полностью",
      kz: "Іш толық",
    },
    description: {
      en: "Full stomach-area waxing.",
      ru: "Полная эпиляция зоны живота.",
      kz: "Іш аймағына толық эпиляция.",
    },
    duration: 20,
    price: { astana: 7000, pavlodar: 5000 },
  },
  {
    id: "body-back",
    category: "body",
    name: {
      en: "Back",
      ru: "Спина",
      kz: "Арқа",
    },
    description: {
      en: "Back waxing with an even finish.",
      ru: "Эпиляция спины с ровным финишем.",
      kz: "Арқа аймағына біркелкі эпиляция.",
    },
    duration: 30,
    price: { astana: 8000, pavlodar: 6000 },
  },
  {
    id: "body-lower-back",
    category: "body",
    name: {
      en: "Lower back",
      ru: "Поясница",
      kz: "Бел",
    },
    description: {
      en: "Targeted lower-back waxing.",
      ru: "Точечная эпиляция поясницы.",
      kz: "Бел аймағына бағытталған эпиляция.",
    },
    duration: 15,
    price: { astana: 3000, pavlodar: 3000 },
  },
  {
    id: "face-full",
    category: "face",
    name: {
      en: "Full face",
      ru: "Лицо полностью",
      kz: "Бет толық",
    },
    description: {
      en: "Full-face waxing for a polished and even finish.",
      ru: "Полная эпиляция лица для ровного и аккуратного результата.",
      kz: "Тегіс әрі ұқыпты нәтиже үшін бетке толық эпиляция.",
    },
    duration: 30,
    price: { astana: 7000, pavlodar: 7000 },
    availableCities: ["pavlodar"],
  },
  {
    id: "face-upper-lip",
    category: "face",
    name: {
      en: "Upper lip",
      ru: "Усики",
      kz: "Жоғарғы ерін",
    },
    description: {
      en: "Precise upper-lip waxing.",
      ru: "Точная эпиляция верхней губы.",
      kz: "Жоғарғы ерінге дәл эпиляция.",
    },
    duration: 10,
    price: { astana: 2000, pavlodar: 2000 },
  },
  {
    id: "face-chin",
    category: "face",
    name: {
      en: "Chin",
      ru: "Подбородок",
      kz: "Иек",
    },
    description: {
      en: "Chin-area waxing.",
      ru: "Эпиляция зоны подбородка.",
      kz: "Иек аймағына эпиляция.",
    },
    duration: 10,
    price: { astana: 2000, pavlodar: 2000 },
  },
  {
    id: "face-nose",
    category: "face",
    name: {
      en: "Nose",
      ru: "Нос",
      kz: "Мұрын",
    },
    description: {
      en: "Nose-area waxing with careful detail.",
      ru: "Эпиляция зоны носа с аккуратной детализацией.",
      kz: "Мұрын аймағына ұқыпты эпиляция.",
    },
    duration: 10,
    price: { astana: 2000, pavlodar: 2000 },
  },
  {
    id: "body-buttocks",
    category: "body",
    name: {
      en: "Buttocks",
      ru: "Ягодицы",
      kz: "Бөксе",
    },
    description: {
      en: "Buttocks-area waxing for a smooth finish.",
      ru: "Эпиляция зоны ягодиц для гладкого результата.",
      kz: "Бөксе аймағына тегіс нәтиже беретін эпиляция.",
    },
    duration: 20,
    price: { astana: 5000, pavlodar: 4000 },
  },
  {
    id: "body-neck",
    category: "body",
    name: {
      en: "Neck",
      ru: "Шея",
      kz: "Мойын",
    },
    description: {
      en: "Neck-area waxing with careful detailing.",
      ru: "Эпиляция шеи с аккуратной детализацией.",
      kz: "Мойын аймағына ұқыпты эпиляция.",
    },
    duration: 15,
    price: { astana: 2500, pavlodar: 2000 },
  },
  {
    id: "face-forehead",
    category: "face",
    name: {
      en: "Forehead",
      ru: "Лоб",
      kz: "Маңдай",
    },
    description: {
      en: "Forehead waxing for a clean and even line.",
      ru: "Эпиляция лба для чистой и ровной линии.",
      kz: "Маңдай аймағына таза және біркелкі сызық үшін эпиляция.",
    },
    duration: 10,
    price: { astana: 2000, pavlodar: 2000 },
  },
  {
    id: "face-sideburns",
    category: "face",
    name: {
      en: "Sideburns",
      ru: "Баки",
      kz: "Самай шашы",
    },
    description: {
      en: "Sideburn-area waxing with precise contouring.",
      ru: "Эпиляция баков с точным контуром.",
      kz: "Самай шашы аймағына дәл контурмен эпиляция.",
    },
    duration: 10,
    price: { astana: 2000, pavlodar: 2000 },
  },
  {
    id: "male-bikini",
    category: "male",
    name: {
      en: "Bikini",
      ru: "Бикини",
      kz: "Бикини",
    },
    description: {
      en: "Men's bikini-area waxing.",
      ru: "Мужская эпиляция зоны бикини.",
      kz: "Ерлерге арналған бикини аймағының эпиляциясы.",
    },
    duration: 30,
    price: { astana: 12000, pavlodar: 12000 },
    availableCities: ["pavlodar"],
  },
  {
    id: "male-underarms",
    category: "male",
    name: {
      en: "Underarms",
      ru: "Подмышки",
      kz: "Қолтық",
    },
    description: {
      en: "Men's underarm waxing.",
      ru: "Мужская эпиляция подмышек.",
      kz: "Ерлерге арналған қолтық эпиляциясы.",
    },
    duration: 15,
    price: { astana: 3000, pavlodar: 3000 },
    availableCities: ["pavlodar"],
  },
  {
    id: "male-upper-lip",
    category: "male",
    name: {
      en: "Upper lip",
      ru: "Усики",
      kz: "Жоғарғы ерін",
    },
    description: {
      en: "Men's upper-lip waxing.",
      ru: "Мужская эпиляция верхней губы.",
      kz: "Ерлерге арналған жоғарғы ерін эпиляциясы.",
    },
    duration: 10,
    price: { astana: 3000, pavlodar: 3000 },
    availableCities: ["pavlodar"],
  },
  {
    id: "male-full-face",
    category: "male",
    name: {
      en: "Full face",
      ru: "Лицо",
      kz: "Бет",
    },
    description: {
      en: "Men's full-face waxing.",
      ru: "Мужская эпиляция лица полностью.",
      kz: "Ерлерге арналған бетке толық эпиляция.",
    },
    duration: 30,
    price: { astana: 7000, pavlodar: 7000 },
    availableCities: ["pavlodar"],
  },
];
