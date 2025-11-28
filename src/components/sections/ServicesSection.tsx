"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Droplets, Feather, Smile } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Category = {
  key: string;
  title: string;
  description: string;
  image: string;
  services: { name: string; price: string }[];
  icon: React.ElementType;
};

const priceList = [
  "Deep bikini — 7,000₸",
  "Legs up to knees — 4,000₸",
  "Above knees — 5,000₸",
  "Arms to elbow — 4,000₸",
  "Full arms — 7,000₸",
  "Underarms — 2,000₸",
  "Full stomach — 5,000₸",
  "Back — 6,000₸",
  "Lower back — 3,000₸",
  "Buttocks — 3,000₸",
  "Neck — 2,500₸",
  "Forehead — 2,000₸",
  "Cheeks — 2,000₸",
  "Chin — 2,000₸",
  "Upper lip — 1,000₸",
  "Nose — 2,000₸",
];

export function ServicesSection() {
  const { locale } = useExperience();
  const [active, setActive] = useState("legs");
  const [showModal, setShowModal] = useState(false);

  const categories: Category[] = useMemo(
    () => [
      {
        key: "legs",
        title: locale === "ru" ? "Воск для ног" : locale === "kz" ? "Ayaq балауызы" : "Leg Waxing",
        description:
          locale === "ru"
            ? "Гладкие линии, лёгкий блеск и аккуратный финиш без липкости."
            : locale === "kz"
              ? "Таза сызықтар, жұмсақ жарқыл және жабысқақсыз таза аяқтау."
              : "Even lines, soft sheen, and a clean, non-sticky finish.",
        image: "/beautiful-young-girl-beauty-salon.jpg",
        services: [
          { name: locale === "ru" ? "До колена" : "Legs, below the knee", price: "4,000₸" },
          { name: locale === "ru" ? "Выше колена" : "Above the knee", price: "5,000₸" },
          { name: locale === "ru" ? "Глубокое бикини" : "Deep bikini", price: "7,000₸" },
        ],
        icon: Sparkles,
      },
      {
        key: "arms",
        title:
          locale === "ru"
            ? "Руки и подмышки"
            : locale === "kz"
              ? "Qol jäne qoltyq"
              : "Arm & Underarm Waxing",
        description:
          locale === "ru"
            ? "Ровная кожа и мягкий сатиновый финиш — комфортно даже для чувствительной кожи."
            : locale === "kz"
              ? "Тегіс тері, жұмсақ атлас жарқылы — сезімтал теріге де жайлы."
              : "Smooth skin with a satin finish, gentle enough for sensitive underarms.",
        image: "/cleaning_before_procedure2.jpeg",
        services: [
          { name: locale === "ru" ? "До локтя" : "Arms to elbow", price: "4,000₸" },
          { name: locale === "ru" ? "Руки полностью" : "Full arms", price: "7,000₸" },
          { name: locale === "ru" ? "Подмышки" : "Underarms", price: "2,000₸" },
        ],
        icon: Droplets,
      },
      {
        key: "body",
        title:
          locale === "ru" ? "Коррекция тела" : locale === "kz" ? "Dene балауызы" : "Body Waxing",
        description:
          locale === "ru"
            ? "Спина, живот и линия талии с мягким финишем и ровной текстурой."
            : locale === "kz"
              ? "Арқа, іш және бел сызығы — жұмсақ әрі тегіс текстура."
              : "Back, stomach, and waistline with a smooth, even texture.",
        image: "/waxing.png",
        services: [
          { name: locale === "ru" ? "Живот" : "Stomach", price: "5,000₸" },
          { name: locale === "ru" ? "Спина" : "Back", price: "6,000₸" },
          { name: locale === "ru" ? "Поясница" : "Lower back", price: "3,000₸" },
        ],
        icon: Feather,
      },
      {
        key: "face",
        title: locale === "ru" ? "Зона лица" : locale === "kz" ? "Bet aymağı" : "Face Waxing",
        description:
          locale === "ru"
            ? "Аккуратная коррекция: верхняя губа, подбородок, нос и шея."
            : locale === "kz"
              ? "Дәл түзету: ерін үсті, иек, мұрын және мойын."
              : "Precise detailing for lip, chin, nose, and neck with a matte finish.",
        image: "/wax_closeup3.png",
        services: [
          { name: locale === "ru" ? "Верхняя губа" : "Upper lip", price: "1,000₸" },
          { name: locale === "ru" ? "Подбородок" : "Chin", price: "2,000₸" },
          { name: locale === "ru" ? "Нос" : "Nose", price: "2,000₸" },
        ],
        icon: Smile,
      },
    ],
    [locale],
  );

  const activeCategory = categories.find((cat) => cat.key === active) ?? categories[0];

  return (
    <section
      id="services"
      className="section-shell relative overflow-hidden bg-gradient-to-b from-[#faf5f3] via-[#fdf8f6] to-[#f8eeea] py-12 sm:py-16 lg:py-22"
    >
      <div className="absolute inset-x-0 top-10 h-[70%] rounded-[40px] bg-white/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-6 sm:gap-8 lg:grid-cols-[0.5fr_1.5fr] lg:gap-12">
        <div className="space-y-4">
          <div className="space-y-2 text-center lg:text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[rgba(29,15,24,0.6)] sm:text-[11px]">
              Curated service catalog
            </p>
            <h2 className="font-display text-[26px] leading-[1.24] text-[rgba(29,15,24,0.92)] sm:text-[30px] lg:text-[34px]">
              Every treatment is priced clearly and tuned to your skin.
            </h2>
            <p className="text-[14px] leading-relaxed text-[rgba(29,15,24,0.7)] sm:text-[15px]">
              Select a category to see the photo, key services, and pricing.
            </p>
          </div>
          <div className="hidden text-xs font-semibold uppercase tracking-[0.26em] text-[rgba(29,15,24,0.55)] sm:block">
            Service category
          </div>
          <div className="flex flex-col gap-2 sm:gap-3">
            {categories.map((cat) => {
              const isActive = cat.key === active;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActive(cat.key)}
                  className={`flex items-center gap-3 text-left transition ${
                    isActive
                      ? "text-[rgba(29,15,24,0.95)]"
                      : "text-[rgba(29,15,24,0.6)] hover:text-[rgba(29,15,24,0.8)]"
                  }`}
                >
                  <span
                    className={`h-7 rounded-full px-3 text-[12px] font-semibold transition ${
                      isActive
                        ? "bg-rose/60 text-ink"
                        : "bg-white/70 text-[rgba(29,15,24,0.7)] hover:bg-rose/20"
                    }`}
                  >
                    {cat.key === active ? "↗" : "•"}
                  </span>
                  <span className="font-display text-[20px] leading-[1.28] sm:text-[22px]">
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex flex-col gap-4">
          <div className="relative h-[220px] overflow-hidden rounded-[28px] shadow-[0_14px_50px_rgba(0,0,0,0.12)] sm:h-[300px] lg:h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.key}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image
                  src={activeCategory.image}
                  alt={activeCategory.title}
                  fill
                  className="object-cover"
                  style={{ objectPosition: "50% 55%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose/10 to-[rgba(0,0,0,0.18)]" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative -mt-8 rounded-[20px] border border-white/60 bg-[rgba(255,255,255,0.9)] p-5 shadow-[0_16px_50px_rgba(0,0,0,0.1)] backdrop-blur-[10px] sm:-mt-10 sm:p-7">
            <div className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-[rgba(29,15,24,0.6)]">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              {activeCategory.title}
            </div>
            <p className="text-[14px] leading-relaxed text-[rgba(29,15,24,0.8)] sm:text-[15px]">
              {activeCategory.description}
            </p>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[rgba(29,15,24,0.85)]">
              {activeCategory.services.map((svc) => (
                <div
                  key={svc.name}
                  className="flex items-center justify-between border-b border-rose/15 pb-2 last:border-none last:pb-0"
                >
                  <span>{svc.name}</span>
                  <span className="text-[rgba(29,15,24,0.7)]">{svc.price}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(29,15,24,0.8)] underline decoration-rose/60 decoration-2 underline-offset-6 transition hover:text-[rgba(29,15,24,0.95)]"
              >
                View full list
                <span className="text-[rgba(29,15,24,0.6)]">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-6xl justify-center pt-6">
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(29,15,24,0.7)] underline decoration-2 decoration-[rgba(233,155,184,0.5)] underline-offset-6 transition hover:text-[rgba(29,15,24,0.9)]"
        >
          View full price list
          <span className="text-[rgba(29,15,24,0.6)]">→</span>
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(0,0,0,0.25)] backdrop-blur-sm">
          <div className="max-h-[80vh] w-[90vw] max-w-2xl overflow-hidden rounded-3xl bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xl text-ink">Full price list</h4>
              <button
                onClick={() => setShowModal(false)}
                className="text-sm font-semibold text-soft-ink underline decoration-rose/50 underline-offset-4"
              >
                Close
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-ink">
              {priceList.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-rose/15 py-2 last:border-none"
                >
                  <span>{item.split("—")[0].trim()}</span>
                  <span className="text-soft-ink">{item.split("—")[1].trim()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
