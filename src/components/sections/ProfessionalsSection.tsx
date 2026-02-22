"use client";

import Image from "next/image";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Locale = "en" | "ru" | "kz";

type Pro = {
  name: string;
  role: string;
  location: string;
  description: string;
  image: string;
};

const prosByLocale: Record<Locale, Pro[]> = {
  en: [
    {
      name: "Albina",
      role: "Founder",
      location: "Pavlodar Studio",
      description:
        "A precise, calming approach with focus on touch, wax temperature, and immaculate finishing. Each service is tailored to skin sensitivity, growth pattern, and your comfort from start to finish.",
      image: "/albina_pic.png",
    },
    {
      name: "Kamilla",
      role: "Lead Waxing Artist",
      location: "Astana Studio",
      description:
        "Light hand, confident technique, and smooth results with a fast but gentle rhythm. Kamilla is known for clean contour work, consistent timing, and a relaxed studio experience.",
      image: "/kamilla_astana.png",
    },
  ],
  ru: [
    {
      name: "Albina",
      role: "Основатель",
      location: "Студия Павлодар",
      description:
        "Альбина работает мягко и точно: внимательно контролирует температуру воска и доводит каждую зону до аккуратного финиша.",
      image: "/albina_pic.png",
    },
    {
      name: "Kamilla",
      role: "Ведущий мастер",
      location: "Студия Астана",
      description:
        "Лёгкая рука, уверенная техника и гладкий результат в быстром, но деликатном ритме. Камилла особенно сильна в чистой форме контуров, стабильном темпе и спокойной атмосфере.",
      image: "/kamilla_astana.png",
    },
  ],
  kz: [
    {
      name: "Albina",
      role: "Негізін қалаушы",
      location: "Павлодар студиясы",
      description:
        "Балауыз температурасын дәл бақылап, таза финишке бағытталған жұмсақ әрі нақты техника. Әр сеанс терінің сезімталдығына, түк өсу бағытына және жалпы жайлылығыңызға бейімделеді.",
      image: "/albina_pic.png",
    },
    {
      name: "Kamilla",
      role: "Жетекші маман",
      location: "Астана студиясы",
      description:
        "Жеңіл қол, сенімді техника және тез, бірақ нәзік қарқынмен тегіс нәтиже. Камилла контурды таза орындап, тұрақты ырғақ пен тыныш, жайлы атмосфераны сақтайды.",
      image: "/kamilla_astana.png",
    },
  ],
};

export function ProfessionalsSection() {
  const { locale } = useExperience();
  const localizedPros = prosByLocale[locale as Locale] ?? prosByLocale.en;

  const label =
    locale === "kz"
      ? "Өнерпаздарыңызбен танысыңыз"
      : locale === "ru"
        ? "Познакомьтесь с мастерами"
        : "Meet your artists";
  const heading =
    locale === "kz"
      ? "Біздің мамандар"
      : locale === "ru"
        ? "Наши мастера"
        : "Our professionals";
  const subheading = "";

  return (
    <section
      id="professionals"
      className="section-shell relative overflow-hidden bg-[#fff7f3] py-14 sm:py-16 lg:py-20"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(255,192,213,0.08),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(255,220,234,0.08),transparent_28%)]" />

      <div className="relative mx-auto flex max-w-5xl flex-col gap-9 lg:gap-11">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[rgba(58,44,41,0.6)] sm:text-[12px]">
            <span className="h-px w-10 bg-[rgba(233,155,184,0.5)]" />
            {label}
            <span className="h-px w-10 bg-[rgba(233,155,184,0.5)]" />
          </div>
          <h2 className="font-display text-[28px] leading-[1.18] text-[#3A2C29] sm:text-[32px] lg:text-[36px]">
            {heading}
          </h2>
          {subheading ? (
            <p className="max-w-2xl text-[15px] leading-[1.7] text-[rgba(58,44,41,0.7)] sm:text-[16px]">
              {subheading}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-9 lg:gap-11">
          {localizedPros.map((pro, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <div
                key={pro.name}
                className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10"
              >
                <div
                  className={`relative overflow-hidden rounded-[16px] bg-[#f6e7df]/90 shadow-[0_22px_70px_rgba(0,0,0,0.08)] ${imageFirst ? "" : "lg:order-2"}`}
                >
                  <div className="absolute inset-0 scale-[1.04] bg-cover bg-center blur-[10px] brightness-95" style={{ backgroundImage: "url(/image-bg.png)" }} aria-hidden />
                  <div className="absolute inset-0 bg-[#f6e7df]/70" aria-hidden />
                  <div className="relative m-3 overflow-hidden rounded-[14px] backdrop-blur-sm sm:m-4 lg:m-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,0,0,0.08),transparent_65%)] pointer-events-none" aria-hidden />
                    <div className="relative h-[320px] sm:h-[360px] lg:h-[420px]">
                      <Image
                        src={pro.image}
                        alt={pro.name}
                        fill
                        className={pro.name === "Albina" ? "object-contain scale-[0.94]" : "object-cover scale-[1.08]"}
                        style={{ objectPosition: pro.name === "Albina" ? "50% 50%" : "50% 38%" }}
                        sizes="(min-width:1024px) 50vw, 90vw"
                        priority={idx === 0}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`flex flex-col gap-4 rounded-[14px] border border-[rgba(233,155,184,0.12)] bg-white/80 px-5 py-6 shadow-[0_16px_36px_rgba(0,0,0,0.05)] backdrop-blur-sm sm:px-6 sm:py-7 lg:px-7 lg:py-8 ${
                    imageFirst ? "" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[rgba(58,44,41,0.65)] sm:text-[12px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                    {pro.location}
                  </div>
                  <h3 className="font-display text-[22px] leading-tight text-[#3A2C29] sm:text-[24px]">
                    {pro.name}
                  </h3>
                  <div className="text-[12px] uppercase tracking-[0.16em] text-[rgba(58,44,41,0.7)] sm:text-[13px]">
                    {pro.role}
                  </div>
                  <p className="text-[15px] leading-[1.75] text-[rgba(58,44,41,0.8)] sm:text-[16px]">
                    {pro.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
