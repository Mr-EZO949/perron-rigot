"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Locale = "en" | "ru" | "kz";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQGroup = {
  title: string;
  items: FAQItem[];
};

type FAQCopy = {
  eyebrow: string;
  heading: string;
  subheading: string;
  groups: FAQGroup[];
};

const faqCopyByLocale: Record<Locale, FAQCopy> = {
  en: {
    eyebrow: "Curious how it all works?",
    heading: "Common Questions",
    subheading: "From first-time nerves to aftercare, here’s what clients ask us most.",
    groups: [
      {
        title: "Before your visit",
        items: [
          {
            question: "How should I prep my skin?",
            answer:
              "Arrive with clean, dry skin and avoid oils or heavy lotions. Light exfoliation 24 hours before helps.",
          },
          {
            question: "How long should the hair be?",
            answer: "Around 3–5 mm is ideal. Too short can slip; too long may feel less comfortable.",
          },
          {
            question: "Will it hurt?",
            answer:
              "You may feel brief warmth and a quick pull. Premium wax and steady technique keep it gentle.",
          },
        ],
      },
      {
        title: "After your visit",
        items: [
          {
            question: "How do I soothe my skin?",
            answer:
              "For 24 hours avoid heat, friction, and tight clothing. Use a gentle, fragrance-free moisturizer.",
          },
          {
            question: "When will redness fade?",
            answer: "Mild redness usually fades within hours. Sensitive zones may take up to one day.",
          },
          {
            question: "How often should I book?",
            answer: "Every 3–4 weeks helps keep regrowth softer and each session more comfortable.",
          },
        ],
      },
    ],
  },
  ru: {
    eyebrow: "Хотите понять, как всё проходит?",
    heading: "Частые вопросы",
    subheading: "От подготовки до ухода после процедуры — коротко о самом важном.",
    groups: [
      {
        title: "До визита",
        items: [
          {
            question: "Как подготовить кожу?",
            answer:
              "Приходите с чистой и сухой кожей, без масел и плотных кремов. Лёгкий пилинг за сутки поможет.",
          },
          {
            question: "Какая длина волос нужна?",
            answer: "Оптимально 3–5 мм. Слишком короткие волосы хуже захватываются, слишком длинные менее комфортны.",
          },
          {
            question: "Это больно?",
            answer:
              "Ощущается короткое тепло и быстрый рывок. Премиальный воск и деликатная техника делают процедуру мягче.",
          },
        ],
      },
      {
        title: "После визита",
        items: [
          {
            question: "Как успокоить кожу?",
            answer:
              "В первые 24 часа избегайте жара, трения и тесной одежды. Используйте мягкий крем без отдушек.",
          },
          {
            question: "Когда пройдет покраснение?",
            answer: "Лёгкое покраснение обычно проходит за несколько часов, чувствительные зоны — до суток.",
          },
          {
            question: "Как часто приходить?",
            answer: "Раз в 3–4 недели: так волосы отрастают мягче, а каждая процедура проходит комфортнее.",
          },
        ],
      },
    ],
  },
  kz: {
    eyebrow: "Қалай өтетінін білгіңіз келе ме?",
    heading: "Жиі қойылатын сұрақтар",
    subheading: "Дайындықтан кейінгі күтімге дейін — ең маңыздысы қысқаша.",
    groups: [
      {
        title: "Келмес бұрын",
        items: [
          {
            question: "Терімді қалай дайындаймын?",
            answer:
              "Теріңіз таза әрі құрғақ болсын, майлы өнім жақпаңыз. 24 сағат бұрын жеңіл скраб жасауға болады.",
          },
          {
            question: "Түк ұзындығы қандай болуы керек?",
            answer: "Ең ыңғайлысы 3–5 мм. Өте қысқа түк нашар ұсталады, ал ұзын түк жайсыздық тудыруы мүмкін.",
          },
          {
            question: "Ауырта ма?",
            answer:
              "Қысқа уақыт жылы сезім мен жеңіл тартылу болуы мүмкін. Премиум балауыз және жұмсақ техника әсерді азайтады.",
          },
        ],
      },
      {
        title: "Кейін",
        items: [
          {
            question: "Теріні қалай тыныштандырамын?",
            answer:
              "Алғашқы 24 сағатта ыстықтан, үйкелістен және тар киімнен аулақ болыңыз. Жұмсақ, иіссіз крем қолданыңыз.",
          },
          {
            question: "Қызару қашан басылады?",
            answer: "Жеңіл қызару көбіне бірнеше сағатта басылады, сезімтал аймақтарда бір тәулікке дейін созылуы мүмкін.",
          },
          {
            question: "Қаншалықты жиі келу керек?",
            answer: "3–4 апта сайын келу ұсынылады: түк жұмсағырақ өседі, процедура да жеңілірек өтеді.",
          },
        ],
      },
    ],
  },
};

export function FAQSection() {
  const { locale } = useExperience();
  const currentCopy = useMemo(() => faqCopyByLocale[locale as Locale] ?? faqCopyByLocale.en, [locale]);

  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      className="section-shell relative overflow-hidden bg-[linear-gradient(180deg,#fffaf7_0%,#fff7f3_60%,#fff5f1_100%)] pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_10%,rgba(255,192,213,0.08),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(255,210,225,0.06),transparent_28%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-display text-[28px] leading-[1.18] text-[#3A2C29] sm:text-[32px] lg:text-[36px]">
            {currentCopy.heading}
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.7] text-[rgba(58,44,41,0.7)] sm:text-[16px]">
            {currentCopy.subheading}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {currentCopy.groups.map((group) => (
            <div
              key={group.title}
              className="rounded-[18px] border border-[rgba(233,155,184,0.16)] bg-white/85 shadow-[0_16px_40px_rgba(0,0,0,0.06)] backdrop-blur-sm"
            >
              <div className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[rgba(58,44,41,0.6)] sm:px-6 sm:py-5 sm:text-[13px]">
                {group.title}
              </div>
              <div className="divide-y divide-[rgba(233,155,184,0.2)]">
                {group.items.map((item, idx) => {
                  const id = `${group.title}-${idx}`;
                  const isOpen = openId === id;
                  return (
                    <div key={id} className="bg-white/75">
                      <button
                        onClick={() => setOpenId(isOpen ? null : id)}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="font-display text-[16px] text-[#3A2C29] sm:text-[17px]">
                          {item.question}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(233,155,184,0.35)] bg-white/70 text-[rgba(58,44,41,0.8)] shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="border-l-2 border-[rgba(233,155,184,0.35)] bg-[rgba(255,250,248,0.8)] px-5 pb-4 text-[14px] leading-[1.7] text-[rgba(58,44,41,0.75)] sm:px-6 sm:pb-5 sm:text-[15px]">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
