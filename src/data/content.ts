import { City, Locale } from "@/lib/i18n";
import { categoryLabels, ServiceCategory } from "./services";

type Pillar = {
  title: string;
  body: string;
  tag?: string;
};

type Step = {
  title: string;
  body: string;
  micro?: string;
};

type FAQ = {
  question: string;
  answer: string;
};

type FormLabels = {
  city: string;
  service: string;
  date: string;
  time: string;
  specialist: string;
  name: string;
  phone: string;
  note: string;
  submit: string;
  viaWhatsApp: string;
};

export type SiteCopy = {
  nav: {
    services: string;
    booking: string;
    why: string;
    faq: string;
    contact: string;
    about: string;
    manage: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    micro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    supporting: string[];
  };
  services: {
    title: string;
    subtitle: string;
    caption: string;
    categories: Record<ServiceCategory, string>;
  };
  why: {
    title: string;
    subtitle: string;
    pillars: Pillar[];
  };
  steps: {
    title: string;
    subtitle: string;
    items: Step[];
    cta: string;
  };
  booking: {
    title: string;
    subtitle: string;
    micro: string;
    form: FormLabels;
    success: {
      title: string;
      body: string;
    };
    management: {
      title: string;
      body: string;
      cta: string;
    };
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQ[];
  };
  contact: {
    title: string;
    subtitle: string;
    whatsappCta: string;
    phoneLabel: string;
    mapCta: string;
  };
  brand: {
    title: string;
    subtitle: string;
    body: string;
    stat: string;
  };
};

export const cityCopy: Record<
  City,
  {
    label: Record<Locale, string>;
    area: Record<Locale, string>;
    address: Record<Locale, string>;
    phone: string;
    map: string;
    schedule: Record<Locale, string>;
  }
> = {
  astana: {
    label: { en: "Astana", ru: "Астана", kz: "Астана" },
    area: {
      en: "Esil district, river embankment",
      ru: "Район Есиль, набережная",
      kz: "Есіл ауданы, жағалау",
    },
    address: {
      en: "Qashqan Avenue 17, 2nd floor",
      ru: "пр. Қашқан 17, 2 этаж",
      kz: "Қашқан даңғылы 17, 2-қабат",
    },
    phone: "+7 707 000 70 07",
    map: "https://maps.app.goo.gl/placeholder-astana",
    schedule: {
      en: "10:00–21:00 daily",
      ru: "10:00–21:00 ежедневно",
      kz: "Күн сайын 10:00–21:00",
    },
  },
  pavlodar: {
    label: { en: "Pavlodar", ru: "Павлодар", kz: "Павлодар" },
    area: {
      en: "Historic center, riverside quarter",
      ru: "Исторический центр, квартал у набережной",
      kz: "Тарихи орталық, жағалау маңы",
    },
    address: {
      en: "Satpayev Street 54, boutique 3",
      ru: "ул. Сатпаева 54, бутик 3",
      kz: "Сатпаев көшесі 54, бутик 3",
    },
    phone: "+7 701 200 44 22",
    map: "https://maps.app.goo.gl/placeholder-pavlodar",
    schedule: {
      en: "09:00–20:00 Mon–Sat",
      ru: "09:00–20:00 пн–сб",
      kz: "Дс–Сб 09:00–20:00",
    },
  },
};

const baseWhy: SiteCopy["why"] = {
  title: "Why Perron Rigot",
  subtitle:
    "French technique, cinematic lighting, and serene, skin-first service for an editorial finish.",
  pillars: [
    {
      title: "Cirépil formulas",
      body: "Low-temperature, hypoallergenic waxes that hug hair, not skin. Built for sensitive clients.",
      tag: "Skin-soothing",
    },
    {
      title: "Trained Specialists",
      body: "Certified wax artists who follow soft pressure, slow tempo, and hygienic double-glove protocols.",
      tag: "Precision",
    },
    {
      title: "Smart care",
      body: "Aftercare serums, ingrown prevention, and WhatsApp follow-ups for zero-guesswork healing.",
      tag: "Care",
    },
  ],
};

const ruWhy: SiteCopy["why"] = {
  title: "Почему Perron Rigot",
  subtitle:
    "Французская техника, кинематографичный свет и сервис с заботой о коже.",
  pillars: [
    {
      title: "Формулы Cirépil",
      body: "Гипоаллергенный воск низкой температуры цепляет волос, а не кожу. Без лишней боли.",
      tag: "Деликатно",
    },
    {
      title: "Мастера, обученные во Франции",
      body: "Сертифицированные специалисты, мягкое давление, медленный темп и стерильный протокол.",
      tag: "Точность",
    },
    {
      title: "Красивый свет",
      body: "Натуральное освещение, фактурные ткани и розово-золотые акценты создают спокойствие.",
      tag: "Атмосфера",
    },
    {
      title: "Умный уход",
      body: "Сыворотки после процедуры, профилактика вросших волос и напоминания в WhatsApp.",
      tag: "Забота",
    },
  ],
};

const kzWhy: SiteCopy["why"] = {
  title: "Nege Perron Rigot",
  subtitle: "Francuz tehnïkasy, kinoga uqsas jarıq jäne terige qamqorlıq.",
  pillars: [
    {
      title: "Cirépil formwları",
      body: "Tömen temperaturaly, gipoallergendi balauyz. Shashqa jabysyp, terini mazalamaydi.",
      tag: "Jumsaqtyq",
    },
    {
      title: "Francïyada oqığan sheberler",
      body: "Sertifikatty mamandar, bayau qarqyn, eki qabatty qolğap jäne steril'di protokol.",
      tag: "Däldik",
    },
    {
      title: "Kïnematografïyalıq keñistik",
      body: "Jumsaq kün̄dizgi jarıq, teksturalı mata, rauşan rengi metal jäne tynysh muzyka.",
      tag: "Atmosfera",
    },
    {
      title: "Aqyldy kütim",
      body: "Proceduradan keyin sarysu, wrosqa qarsy kütim, WhatsApp eske salğyshtary.",
      tag: "Kütim",
    },
  ],
};

export const contentByLocale: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      services: "Services",
      booking: "Booking",
      why: "Why us",
      faq: "FAQ",
      contact: "Contact",
      about: "About",
      manage: "Manage booking",
    },
    hero: {
      eyebrow: "French waxing • Editorial calm",
      title: "Modern Perron Rigot waxing for luminous, soothed skin.",
      subtitle:
        "Premium waxing studios in Astana and Pavlodar using French Cirépil formulas, feathered technique, and gentle care.",
      micro: "No logins • WhatsApp confirmations • Sensitive-skin safe",
      ctaPrimary: "Book your session",
      ctaSecondary: "See availability",
      supporting: [
        "Astana & Pavlodar menus with live pricing",
        "Multi-language experience: EN / RU / KZ",
        "Magic-link management — reschedule without accounts",
      ],
    },
    services: {
      title: "Curated service catalog",
      subtitle:
        "Every treatment is photographed, priced clearly, and tuned to your skin.",
      caption: "Select your city to see pricing and availability.",
      categories: Object.fromEntries(
        Object.entries(categoryLabels).map(([key, labels]) => [key, labels.en]),
      ) as Record<ServiceCategory, string>,
    },
    why: baseWhy,
    steps: {
      title: "Booking steps",
      subtitle: "Zero friction from browse to booked — optimized for WhatsApp and mobile.",
      items: [
        {
          title: "Choose city & service",
          body: "View Astana or Pavlodar pricing instantly with rich descriptions and durations.",
          micro: "Service catalog",
        },
        {
          title: "Pick date & time",
          body: "Live slots tuned to each studio calendar. No accounts or passwords required.",
          micro: "Real-time slots",
        },
        {
          title: "Confirm via WhatsApp",
          body: "We send a confirmation and prep tips in WhatsApp — the channel clients already use.",
          micro: "1-tap CTA",
        },
        {
          title: "Manage by magic link",
          body: "Reschedule or cancel securely with a one-time code. No app installs.",
          micro: "Magic link",
        },
      ],
      cta: "Start booking",
    },
    booking: {
      title: "Book an appointment",
      subtitle:
        "Select your studio, pick a service, then lock in a time. A confirmation and manage-link arrive in WhatsApp.",
      micro: "All fields are required except notes. We reply quickly inside working hours.",
      form: {
        city: "Select city",
        service: "Service",
        date: "Date",
        time: "Time",
        specialist: "Preferred specialist (optional)",
        name: "Your name",
        phone: "WhatsApp number",
        note: "Notes (skin concerns, preferences)",
        submit: "Send booking",
        viaWhatsApp: "Send to WhatsApp",
      },
      success: {
        title: "We reserved your spot",
        body: "You will receive a WhatsApp confirmation with a secure link to manage, reschedule, or cancel.",
      },
      management: {
        title: "Already booked?",
        body: "Enter the magic link we sent via WhatsApp to adjust time, change city, or cancel with one tap.",
        cta: "Open manage link",
      },
    },
    faq: {
      title: "FAQ & prep",
      subtitle: "Clear answers for sensitive skin, timing, aftercare, and hygiene.",
      items: [
        {
          question: "How painful is Perron Rigot waxing?",
          answer:
            "We use low-temperature French wax that adheres to hair, not skin, plus slow tempo and compresses. Most clients describe it as a warm tug with minimal redness.",
        },
        {
          question: "How often should I wax?",
          answer:
            "Every 3–4 weeks keeps hair in the same growth cycle. Avoid shaving between visits to maintain smooth results.",
        },
        {
          question: "How do you prep the skin?",
          answer:
            "We cleanse, dust talc-free powder, and test a small patch. For sensitive skin we add a calming serum and cool globes after waxing.",
        },
        {
          question: "Can I wax when pregnant?",
          answer:
            "Yes, with your doctor’s approval. We extend timing, use extra support, and choose the gentlest wax formula.",
        },
        {
          question: "How do I prevent ingrowns?",
          answer:
            "Gentle exfoliation 48 hours after your visit, breathable fabrics, and our ingrown-prevention serum. Avoid tight gym wear day-of.",
        },
      ],
    },
    contact: {
      title: "Two cinematic studios",
      subtitle: "Astana and Pavlodar with tailored pricing, light, and playlists.",
      whatsappCta: "Message on WhatsApp",
      phoneLabel: "Call studio",
      mapCta: "Open map",
    },
    brand: {
      title: "The Perron Rigot philosophy",
      subtitle: "Editorial calm, French technique, Kazakh warmth.",
      body:
        "We blend Cirépil heritage with modern, photo-friendly interiors and an obsession with skin health. Every motion is slower, pressure softer, and finish cleaner than traditional waxing.",
      stat: "92% of clients rebook after the first visit.",
    },
  },
  ru: {
    nav: {
      services: "Услуги",
      booking: "Запись",
      why: "Преимущества",
      faq: "FAQ",
      contact: "Контакты",
      about: "О нас",
      manage: "Управление записью",
    },
    hero: {
      eyebrow: "Французская депиляция • Спокойствие салона",
      title: "Современная депиляция Perron Rigot для сияющей и спокойной кожи.",
      subtitle:
        "Премиальные студии в Астане и Павлодаре: французский воск Cirépil, мягкая техника и нежный уход.",
      micro: "Без регистрации • Подтверждение в WhatsApp • Подходит для чувствительной кожи",
      ctaPrimary: "Забронировать сеанс",
      ctaSecondary: "Свободные слоты",
      supporting: [
        "Меню и цены для Астаны и Павлодара",
        "Сайт на EN / RU / KZ",
        "Управление записью по безопасной ссылке",
      ],
    },
    services: {
      title: "Каталог услуг",
      subtitle:
        "Четкие описания, длительность и стоимость — вы точно знаете, что бронируете.",
      caption: "Выберите город, чтобы увидеть цены и доступность.",
      categories: Object.fromEntries(
        Object.entries(categoryLabels).map(([key, labels]) => [key, labels.ru]),
      ) as Record<ServiceCategory, string>,
    },
    why: ruWhy,
    steps: {
      title: "Как проходит запись",
      subtitle: "Быстро и понятно — всё адаптировано под WhatsApp и телефон.",
      items: [
        {
          title: "Выбор города и услуги",
          body: "Сразу показываем цены и длительность для Астаны или Павлодара.",
          micro: "Каталог",
        },
        {
          title: "Дата и время",
          body: "Свободные слоты по расписанию студии. Логин не нужен.",
          micro: "Гибкий график",
        },
        {
          title: "Подтверждение в WhatsApp",
          body: "Отправляем детали записи и подготовку в привычный мессенджер.",
          micro: "1 клик",
        },
        {
          title: "Управление по ссылке",
          body: "Перенос или отмена через защищённую ссылку и код, без аккаунтов.",
          micro: "Magic link",
        },
      ],
      cta: "Начать запись",
    },
    booking: {
      title: "Запись онлайн",
      subtitle:
        "Выберите студию, услугу и время. Подтверждение и ссылка для управления придут в WhatsApp.",
      micro: "Обязательны все поля, кроме заметок. Отвечаем в рабочее время.",
      form: {
        city: "Город",
        service: "Услуга",
        date: "Дата",
        time: "Время",
        specialist: "Предпочтительный мастер (необязательно)",
        name: "Ваше имя",
        phone: "Номер WhatsApp",
        note: "Заметки (кожа, пожелания)",
        submit: "Отправить заявку",
        viaWhatsApp: "Отправить в WhatsApp",
      },
      success: {
        title: "Мы удержали слот",
        body: "Вы получите подтверждение в WhatsApp и безопасную ссылку для переноса или отмены.",
      },
      management: {
        title: "Уже есть запись?",
        body: "Откройте ссылку из WhatsApp, чтобы перенести время, сменить город или отменить в один клик.",
        cta: "Открыть ссылку",
      },
    },
    faq: {
      title: "FAQ и подготовка",
      subtitle: "Отвечаем на вопросы о боли, уходе и гигиене.",
      items: [
        {
          question: "Насколько это больно?",
          answer:
            "Мы работаем на воске низкой температуры, с мягким темпом и компрессами. Большинство клиентов отмечают минимальный дискомфорт и почти нет покраснения.",
        },
        {
          question: "Как часто приходить?",
          answer:
            "Каждые 3–4 недели, чтобы сохранить единый цикл роста волос. Не брейтесь между процедурами.",
        },
        {
          question: "Как готовите кожу?",
          answer:
            "Очищаем, используем тальк без отдушек и тестируем маленькую зону. Для чувствительной кожи — успокаивающая сыворотка и охлаждение.",
        },
        {
          question: "Можно ли беременным?",
          answer:
            "Да, при разрешении врача. Мы увеличим время, добавим поддержку и самую мягкую формулу воска.",
        },
        {
          question: "Как избежать вросших волос?",
          answer:
            "Через 48 часов мягко отшелушивайте, носите свободную одежду и используйте нашу сыворотку от вросших волос.",
        },
      ],
    },
    contact: {
      title: "Две студии",
      subtitle: "Астана и Павлодар — своё освещение, цены и настроение.",
      whatsappCta: "Написать в WhatsApp",
      phoneLabel: "Позвонить",
      mapCta: "Открыть карту",
    },
    brand: {
      title: "Философия Perron Rigot",
      subtitle: "Спокойная атмосфера, французская техника, казахстанское гостеприимство.",
      body:
        "Мы объединяем наследие Cirépil с современным интерьером и заботой о здоровье кожи. Движения медленнее, давление мягче, результат чище, чем в обычной эпиляции.",
      stat: "92% клиентов возвращаются после первой процедуры.",
    },
  },
  kz: {
    nav: {
      services: "Қызметтер",
      booking: "Жазылу",
      why: "Артықшылық",
      faq: "FAQ",
      contact: "Байланыс",
      about: "Біз туралы",
      manage: "Жазбаны басқару",
    },
    hero: {
      eyebrow: "Француз балауызы • Сабырлы атмосфера",
      title: "Жарқыраған әрі тыныш теріге арналған Perron Rigot балауыз студиясы.",
      subtitle:
        "Астана мен Павлодардағы премиум студиялар: француз Cirépil балауызы, жұмсақ техника және нәзік күтім.",
      micro: "Тіркелусіз • WhatsApp-та растау • Сезімтал теріге лайық",
      ctaPrimary: "Сеансқа жазылу",
      ctaSecondary: "Бос уақытты көру",
      supporting: [
        "Астана және Павлодар бағалары бірден",
        "EN / RU / KZ тілдерінде",
        "Қауіпсіз сілтеме арқылы өзгерту",
      ],
    },
    services: {
      title: "Қызметтер каталогы",
      subtitle:
        "Әр қызметтің сипаттамасы, уақыты және бағасы анық көрсетіледі — не брондайтыныңызды білесіз.",
      caption: "Қаланы таңдап, бағасы мен қолжетімділігін көріңіз.",
      categories: Object.fromEntries(
        Object.entries(categoryLabels).map(([key, labels]) => [key, labels.kz]),
      ) as Record<ServiceCategory, string>,
    },
    why: kzWhy,
    steps: {
      title: "Қалай жазыламыз",
      subtitle: "Барлығы телефон және WhatsApp үшін ыңғайланған.",
      items: [
        {
          title: "Қала мен қызмет",
          body: "Астана немесе Павлодар бағаларын және уақытын бірден көрсетеміз.",
          micro: "Каталог",
        },
        {
          title: "Күн мен уақыт",
          body: "Студия кестесіне сәйкес бос слоттар. Тіркелу қажет емес.",
          micro: "Ыңғайлы уақыт",
        },
        {
          title: "WhatsApp-та растау",
          body: "Детальдар мен дайындық кеңестері сол жерде.",
          micro: "1 басу",
        },
        {
          title: "Сілтеме арқылы басқару",
          body: "Қорғалған сілтеме және код арқылы уақытты өзгерту немесе болдырмау.",
          micro: "Magic link",
        },
      ],
      cta: "Жазылуды бастау",
    },
    booking: {
      title: "Онлайн жазылу",
      subtitle:
        "Студияны, қызметті және уақытты таңдаңыз. Растау мен басқару сілтемесі WhatsApp-та келеді.",
      micro: "Ескертпеден басқа барлық өрістер міндетті. Жұмыс уақытында тез жауап береміз.",
      form: {
        city: "Қала",
        service: "Қызмет",
        date: "Күн",
        time: "Уақыт",
        specialist: "Таңдаулы шебер (міндетті емес)",
        name: "Атыңыз",
        phone: "WhatsApp нөмірі",
        note: "Ескертпелер (тері, тілектер)",
        submit: "Жіберу",
        viaWhatsApp: "WhatsApp-қа жіберу",
      },
      success: {
        title: "Сізге слот сақталды",
        body: "WhatsApp-та растау және уақытты басқаруға арналған қауіпсіз сілтеме келеді.",
      },
      management: {
        title: "Бронь бар ма?",
        body: "WhatsApp-та жіберілген сілтемені ашып, уақытты өзгертіңіз немесе болдырмаңыз.",
        cta: "Сілтемені ашу",
      },
    },
    faq: {
      title: "FAQ және дайындық",
      subtitle: "Ауырсыну, күтім және гигиена туралы жауаптар.",
      items: [
        {
          question: "Қаншалықты ауыр?",
          answer:
            "Төмен температуралы балауыз, баяу қарқын және компресстер қолданамыз. Көпшілігі жеңіл тартым сезінеді, қызару аз.",
        },
        {
          question: "Қаншалықты жиі келу керек?",
          answer:
            "Әр 3–4 апта сайын — шаш өсу циклі бірдей болады. Аралықта қырынбаңыз.",
        },
        {
          question: "Теріні қалай дайындайсыз?",
          answer:
            "Тазартамыз, иіссіз тальк қолданамыз, кішкене аймақта сынаймыз. Сезімтал теріге — тыныштандыратын сарысу және салқындату.",
        },
        {
          question: "Жүкті кезде болады ма?",
          answer:
            "Дәрігер рұқсат етсе — иә. Уақытты ұзартып, ең жұмсақ балауызды қолданамыз.",
        },
        {
          question: "Вроссқа қалай жол бермеуге болады?",
          answer:
            "48 сағаттан соң жеңіл пилинг, еркін киім және вроссқа қарсы сарысу. Процедура күні тығыз спорт киімін кимеңіз.",
        },
      ],
    },
    contact: {
      title: "Екі студия",
      subtitle: "Астана және Павлодар — өз бағасы мен көңіл күйі.",
      whatsappCta: "WhatsApp-қа жазу",
      phoneLabel: "Қоңырау шалу",
      mapCta: "Картаны ашу",
    },
    brand: {
      title: "Perron Rigot философиясы",
      subtitle: "Сабырлы орта, француз техникасы, қонақжай көңіл.",
      body:
        "Cirépil мұрасын заманауи интерьер және тері денсаулығына қамқорлықпен біріктіреміз. Қимылдар баяу, қысым жұмсақ, нәтиже таза.",
      stat: "Клиенттердің 92%-ы бірінші сеанстан кейін қайта келеді.",
    },
  },
};

export const timeSlots: Record<City, string[]> = {
  astana: ["10:00", "11:30", "13:00", "15:00", "17:00", "19:00"],
  pavlodar: ["09:00", "10:30", "12:00", "14:00", "16:00", "18:30"],
};
