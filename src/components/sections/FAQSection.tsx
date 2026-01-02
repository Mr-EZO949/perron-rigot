"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type FaqItem = { question: string; answer: string };

export function FAQSection() {
  const { locale } = useExperience();

  const heading =
    locale === "ru" ? "Частые вопросы" : locale === "kz" ? "Жиі қойылатын сұрақтар" : "Common Questions";
  const subheading =
    locale === "ru"
      ? "От первых переживаний до ухода — отвечаем на самые частые вопросы."
      : locale === "kz"
        ? "Алғашқы алаңдаушылықтан бастап күтімге дейін — ең жиі сұрақтарға жауап."
        : "From first-time nerves to aftercare, here’s what clients ask us most.";
  const beforeTitle = locale === "ru" ? "До визита" : locale === "kz" ? "Келмес бұрын" : "Before your visit";
  const afterTitle = locale === "ru" ? "После визита" : locale === "kz" ? "Кейін" : "After your visit";

  const q1 =
    locale === "ru"
      ? "Как подготовить кожу?"
      : locale === "kz"
        ? "Терімді қалай дайындаймын?"
        : "How should I prep my skin?";
  const q2 =
    locale === "ru"
      ? "Какая длина волос нужна?"
      : locale === "kz"
        ? "Шаштың ұзындығы қандай болуы керек?"
        : "How long should the hair be?";
  const q3 = locale === "ru" ? "Это больно?" : locale === "kz" ? "Ауырта ма?" : "Will it hurt?";
  const q4 =
    locale === "ru"
      ? "Как успокоить кожу?"
      : locale === "kz"
        ? "Теріні қалай тыныштандырамын?"
        : "How do I soothe my skin?";
  const q5 =
    locale === "ru"
      ? "Когда пройдет покраснение?"
      : locale === "kz"
        ? "Қызару қашан басылады?"
        : "When will redness fade?";
  const q6 =
    locale === "ru"
      ? "Как часто приходить?"
      : locale === "kz"
        ? "Қаншалықты жиі келу керек?"
        : "How often should I book?";

  const ctaLabel =
    locale === "ru"
      ? "Остались вопросы?"
      : locale === "kz"
        ? "Сұрақтарыңыз қалды ма?"
        : "Still wondering about something?";
  const ctaSub =
    locale === "ru"
      ? "Напишите нам в WhatsApp — с удовольствием ответим лично."
      : locale === "kz"
        ? "WhatsApp арқылы жазыңыз — қуана жауап береміз."
        : "Send us a message on WhatsApp — we’re happy to answer personally.";
  const ctaBtn = locale === "ru" ? "Записаться" : locale === "kz" ? "Жазылу" : "Book your session";

  const groups = useMemo(
    () => [
      {
        title: beforeTitle,
        items: [
          {
            question: q1,
            answer:
              "Arrive with clean, dry skin and avoid oils or heavy lotions. Light exfoliation 24 hours prior helps wax grip hair, not skin.",
          },
          {
            question: q2,
            answer:
              "About a grain of rice (3–5 mm) is ideal. Too short and the wax can slip; too long and it may feel less comfortable.",
          },
          {
            question: q3,
            answer:
              "You’ll feel quick warmth and a brief pull. We use premium Cirépil wax, precise temperature control, and a steady hand to keep it soft and tolerable.",
          },
        ],
      },
      {
        title: afterTitle,
        items: [
          {
            question: q4,
            answer:
              "Keep it cool and clean for the first 24 hours. Skip saunas, hot showers, and tight fabrics; a gentle, fragrance-free balm is perfect.",
          },
          {
            question: q5,
            answer:
              "Mild pinkness is normal and should soften within a few hours. Sensitive areas can take up to a day—hydration helps.",
          },
          {
            question: q6,
            answer:
              "Every 3–4 weeks keeps regrowth soft and even. Regular visits also make each session feel quicker and more comfortable.",
          },
        ],
      },
    ],
    [afterTitle, beforeTitle, q1, q2, q3, q4, q5, q6],
  );

  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      className="section-shell relative overflow-hidden bg-[linear-gradient(180deg,#fffaf7_0%,#fff7f3_60%,#fff5f1_100%)] py-14 sm:py-16 lg:py-20"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_10%,rgba(255,192,213,0.08),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(255,210,225,0.06),transparent_28%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-8">
        <div className="text-center text-[12px] font-semibold uppercase tracking-[0.26em] text-[rgba(58,44,41,0.6)] sm:text-[13px]">
          Curious how it all works?
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-display text-[28px] leading-[1.18] text-[#3A2C29] sm:text-[32px] lg:text-[36px]">
            {heading}
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.7] text-[rgba(58,44,41,0.7)] sm:text-[16px]">
            {subheading}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {groups.map((group) => (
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

        <div className="mt-4 flex flex-col items-center gap-2 text-center text-[14px] text-[rgba(58,44,41,0.75)] sm:text-[15px]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[rgba(58,44,41,0.6)] sm:text-[13px]">
            {ctaLabel}
          </div>
          <p className="text-[14px] text-[rgba(58,44,41,0.72)] sm:text-[15px]">
            {ctaSub}
          </p>
          <button className="mt-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ffe9f0] to-[#f8d9e4] px-5 py-2.5 text-[14px] font-semibold text-[#3A2C29] shadow-[0_12px_26px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5">
            {ctaBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
